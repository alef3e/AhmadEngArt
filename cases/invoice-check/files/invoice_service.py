"""
Invoice validation service: checks an extracted Persian invoice and sends it to the ERP.

The service receives fields that an OCR step has already read. It verifies the seller's
national ID, applies the review rules and posts approved invoices to the ERP webhook.

Settings (environment): INVOICE_API_KEY, ERP_WEBHOOK_URL, ERP_WEBHOOK_TOKEN (optional)
Run: uvicorn invoice_service:app
"""

import asyncio
import logging
import os
import re
import secrets
from datetime import datetime, timezone
from decimal import ROUND_HALF_UP, Decimal
from enum import Enum
from typing import List, Optional

import httpx
from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field, field_validator

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(name)s | %(message)s")
logger = logging.getLogger("invoice_service")

MIN_CONFIDENCE = 0.88
APPROVAL_LIMIT_IRR = 5_000_000_000  # 500 million toman
ERP_ATTEMPTS = 3
RETRY_DELAY_SECONDS = 1.0

app = FastAPI(title="Invoice Validation Service", version="3.2.0")


def national_id_is_valid(digits: str) -> bool:
    """Check digit of an 11-digit Iranian legal-entity national ID."""
    if not re.fullmatch(r"[0-9]{11}", digits) or len(set(digits)) == 1:
        return False
    weights = (29, 27, 23, 19, 17) * 2
    offset = int(digits[9]) + 2
    total = sum((int(d) + offset) * w for d, w in zip(digits, weights))
    return total % 11 % 10 == int(digits[10])


class DocumentType(str, Enum):
    OFFICIAL_INVOICE = "official_tax_invoice"
    PROFORMA = "proforma_invoice"
    WAYBILL = "waybill"


class InvoiceLineItem(BaseModel):
    sku_code: Optional[str] = None
    description: str = Field(..., min_length=2)
    quantity: Decimal = Field(..., gt=0)
    unit_price_irr: int = Field(..., ge=0)
    discount_irr: int = Field(0, ge=0)
    vat_rate: Decimal = Field(Decimal("0.10"), ge=0, le=Decimal("0.20"))

    @property
    def total_irr(self) -> int:
        taxable = max(Decimal(0), self.quantity * self.unit_price_irr - self.discount_irr)
        return int((taxable * (1 + self.vat_rate)).quantize(Decimal(1), rounding=ROUND_HALF_UP))


class ExtractedInvoice(BaseModel):
    invoice_number: str = Field(..., min_length=1)
    issue_date_jalali: str = Field(..., pattern=r"^14[0-9]{2}/(0[1-9]|1[0-2])/(0[1-9]|[12][0-9]|3[01])$")
    vendor_name: str
    vendor_national_id: str
    doc_type: DocumentType = DocumentType.OFFICIAL_INVOICE
    items: List[InvoiceLineItem] = Field(..., min_length=1)
    ocr_confidence: float = Field(..., ge=0.0, le=1.0)

    @field_validator("vendor_national_id")
    @classmethod
    def check_national_id(cls, value: str) -> str:
        # \d also matches Persian digits, and int() turns them into Latin ones
        digits = "".join(str(int(c)) for c in re.findall(r"\d", value))
        if len(digits) != 11:
            raise ValueError("شناسه ملی اشخاص حقوقی باید دقیقاً ۱۱ رقم باشد.")
        if not national_id_is_valid(digits):
            raise ValueError("رقم کنترل شناسه ملی نامعتبر است.")
        return digits


class PipelineResponse(BaseModel):
    status: str
    invoice_number: str
    grand_total_irr: int
    requires_human_review: bool
    review_reason: Optional[str] = None
    processed_at: datetime


def require_api_key(x_api_key: str = Header("", alias="X-API-Key")) -> None:
    expected = os.environ.get("INVOICE_API_KEY", "")
    if not expected:
        raise HTTPException(status_code=503, detail="INVOICE_API_KEY is not configured.")
    if not secrets.compare_digest(x_api_key.encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="Invalid or missing API key.")


async def send_to_erp(payload: dict) -> bool:
    """Post the invoice to the ERP. The invoice number and seller ID let the ERP drop duplicates."""
    url = os.environ.get("ERP_WEBHOOK_URL", "")
    if not url:
        logger.error("ERP_WEBHOOK_URL is not configured")
        return False
    headers = {"Idempotency-Key": f"{payload['vendor_id']}-{payload['invoice_number']}".encode()}
    if token := os.environ.get("ERP_WEBHOOK_TOKEN"):
        headers["Authorization"] = f"Bearer {token}".encode()
    async with httpx.AsyncClient(timeout=10) as client:
        for attempt in range(1, ERP_ATTEMPTS + 1):
            try:
                response = await client.post(url, json=payload, headers=headers)
                response.raise_for_status()
                return True
            except httpx.HTTPError as error:
                logger.warning("ERP attempt %s/%s failed: %s", attempt, ERP_ATTEMPTS, error)
                if attempt < ERP_ATTEMPTS:
                    await asyncio.sleep(RETRY_DELAY_SECONDS * 2 ** (attempt - 1))
    return False


def review_reason(invoice: ExtractedInvoice, total_irr: int) -> Optional[str]:
    if invoice.ocr_confidence < MIN_CONFIDENCE:
        return "دقت خواندن سند کمتر از ۸۸٪ است."
    if total_irr >= APPROVAL_LIMIT_IRR:
        return "مبلغ به سقف تأیید خودکار، ۵۰۰ میلیون تومان، رسیده است."
    return None


@app.get("/health")
async def health() -> dict:
    return {"status": "healthy"}


@app.post(
    "/api/v1/invoices/validate-and-sync",
    response_model=PipelineResponse,
    dependencies=[Depends(require_api_key)],
)
async def validate_and_sync(invoice: ExtractedInvoice) -> PipelineResponse:
    total = sum(item.total_irr for item in invoice.items)
    reason = review_reason(invoice, total)
    status = "QUEUED_FOR_ACCOUNTANT_REVIEW"
    if reason is None:
        sent = await send_to_erp({
            "invoice_number": invoice.invoice_number,
            "vendor_id": invoice.vendor_national_id,
            "grand_total_irr": total,
        })
        if sent:
            status = "SYNCED_TO_ERP"
        else:
            reason = "ثبت در ERP انجام نشد؛ سند برای پیگیری نگه داشته شد."
    return PipelineResponse(
        status=status,
        invoice_number=invoice.invoice_number,
        grand_total_irr=total,
        requires_human_review=reason is not None,
        review_reason=reason,
        processed_at=datetime.now(timezone.utc),
    )
