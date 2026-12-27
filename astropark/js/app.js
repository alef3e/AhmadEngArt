// AstroPark Interactive Application Logic

const state = {
  lang: "en",
  theme: "dark",
  filter: "all",
  activeZone: "cosmic",
  selectedTier: "vip",
  adults: 2,
  kids: 1,
  lightboxIndex: 0
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function formatCurrency(usd, toman) {
  if (state.lang === "fa") {
    return toman.toLocaleString("fa-IR") + " تومان";
  }
  return "$" + usd.toLocaleString("en-US");
}

function generateQrSvg(seedText) {
  // Deterministic crisp 11x11 SVG QR-style matrix
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const size = 11;
  let rects = "";
  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let filled = false;
      if (isFinder(r, c)) {
        const lr = r < 3 ? r : r - (size - 3);
        const lc = c < 3 ? c : c - (size - 3);
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
        filled = ((hash >>> 16) & 1) === 1;
      }
      if (filled) {
        rects += `<rect x="${c * 10}" y="${r * 10}" width="10" height="10" fill="#0f172a" />`;
      }
    }
  }
  return `<svg viewBox="0 0 ${size * 10} ${size * 10}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

function applyTranslations() {
  const dict = TRANSLATIONS[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
  $("#langToggle").textContent = state.lang === "en" ? "فارسی" : "EN";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const nameInput = $("#guestName");
  if (!nameInput.value.trim()) {
    nameInput.placeholder = state.lang === "fa" ? "مثلاً: آرش رضایی" : "Alex Mercer";
  }

  renderRides();
  renderZones();
  renderGallery();
  renderTiers();
  renderReviews();
  renderFaq();
  updateBooking();
}

function renderRides() {
  const dict = TRANSLATIONS[state.lang];
  const grid = $("#ridesGrid");
  const filtered = state.filter === "all"
    ? RIDES_DATA
    : RIDES_DATA.filter((r) => r.category === state.filter);

  grid.innerHTML = filtered.map((r) => `
    <article class="ride-card" data-ride="${r.id}">
      <div class="ride-media">
        <img src="${r.img}" alt="${state.lang === "fa" ? r.titleFa : r.titleEn}" loading="lazy" onerror="this.style.opacity=0" />
        <span class="ride-badge">${state.lang === "fa" ? r.badgeFa : r.badgeEn}</span>
        <span class="ride-wait">${dict.waitPrefix} ${state.lang === "fa" ? r.waitFa : r.waitEn}</span>
      </div>
      <div class="ride-body">
        <h3 class="ride-title">${state.lang === "fa" ? r.titleFa : r.titleEn}</h3>
        <p class="ride-desc">${state.lang === "fa" ? r.descFa : r.descEn}</p>
        <div class="ride-meta">
          <span>${dict.minHeight} <strong>${state.lang === "fa" ? r.heightFa : r.heightEn}</strong></span>
          <span>${dict.speed} <strong>${state.lang === "fa" ? r.speedFa : r.speedEn}</strong></span>
        </div>
      </div>
    </article>
  `).join("");

  $$(".ride-card").forEach((card) => {
    card.addEventListener("click", () => openRideModal(card.dataset.ride));
  });
}

function openRideModal(rideId) {
  const dict = TRANSLATIONS[state.lang];
  const r = RIDES_DATA.find((item) => item.id === rideId);
  if (!r) return;

  $("#rideModalBody").innerHTML = `
    <img class="modal-hero-img" src="${r.img}" alt="${state.lang === "fa" ? r.titleFa : r.titleEn}" />
    <div class="modal-content">
      <span class="eyebrow">${state.lang === "fa" ? r.badgeFa : r.badgeEn}</span>
      <h3 class="section-title" style="font-size:1.5rem; margin-bottom:0.6rem;">
        ${state.lang === "fa" ? r.titleFa : r.titleEn}
      </h3>
      <p style="color:var(--text-muted); margin-bottom:1.2rem;">
        ${state.lang === "fa" ? r.descFa : r.descEn}
      </p>
      <div class="ride-meta">
        <span>${dict.waitPrefix} <strong>${state.lang === "fa" ? r.waitFa : r.waitEn}</strong></span>
        <span>${dict.minHeight} <strong>${state.lang === "fa" ? r.heightFa : r.heightEn}</strong></span>
        <span>${dict.speed} <strong>${state.lang === "fa" ? r.speedFa : r.speedEn}</strong></span>
      </div>
    </div>
  `;
  $("#rideModal").classList.add("open");
}

function renderZones() {
  const tabs = $("#zonesTabs");
  const preview = $("#zonePreview");
  const current = ZONES_DATA.find((z) => z.id === state.activeZone) || ZONES_DATA[0];

  tabs.innerHTML = ZONES_DATA.map((z) => `
    <button type="button" class="zone-tab ${z.id === current.id ? "active" : ""}" data-zone="${z.id}">
      <div class="zone-tab-title">${state.lang === "fa" ? z.titleFa : z.titleEn}</div>
      <div class="zone-tab-sub">${state.lang === "fa" ? z.subFa : z.subEn}</div>
    </button>
  `).join("");

  const tags = state.lang === "fa" ? current.tagsFa : current.tagsEn;
  preview.innerHTML = `
    <img src="${current.img}" alt="${state.lang === "fa" ? current.titleFa : current.titleEn}" />
    <div class="zone-preview-overlay">
      <h3 style="font-family:var(--font-display); font-size:1.75rem; margin-bottom:0.45rem;">
        ${state.lang === "fa" ? current.titleFa : current.titleEn}
      </h3>
      <p style="max-width:560px; color:rgba(255,255,255,0.88);">
        ${state.lang === "fa" ? current.descFa : current.descEn}
      </p>
      <div class="zone-tags">
        ${tags.map((t) => `<span class="zone-tag">${t}</span>`).join("")}
      </div>
    </div>
  `;

  $$(".zone-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeZone = btn.dataset.zone;
      renderZones();
    });
  });
}

function renderGallery() {
  const grid = $("#galleryGrid");
  grid.innerHTML = GALLERY_DATA.map((item, idx) => `
    <div class="gallery-item" data-idx="${idx}">
      <img src="${item.img}" alt="${state.lang === "fa" ? item.capFa : item.capEn}" loading="lazy" />
      <div class="gallery-caption">${state.lang === "fa" ? item.capFa : item.capEn}</div>
    </div>
  `).join("");

  $$(".gallery-item").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.idx)));
  });
}

function openLightbox(idx) {
  state.lightboxIndex = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
  const item = GALLERY_DATA[state.lightboxIndex];
  $("#lbImage").src = item.img;
  $("#lbCaption").textContent = state.lang === "fa" ? item.capFa : item.capEn;
  $("#lightboxModal").classList.add("open");
}

function renderTiers() {
  const grid = $("#tierGrid");
  grid.innerHTML = TIERS_DATA.map((t) => `
    <button type="button" class="tier-card ${t.id === state.selectedTier ? "active" : ""}" data-tier="${t.id}">
      <div class="tier-name">${state.lang === "fa" ? t.nameFa : t.nameEn}</div>
      <div class="tier-price">${formatCurrency(t.adultUsd, t.adultToman)}</div>
      <div class="tier-perk">${state.lang === "fa" ? t.perkFa : t.perkEn}</div>
    </button>
  `).join("");

  $$(".tier-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTier = btn.dataset.tier;
      renderTiers();
      updateBooking();
    });
  });
}

function updateBooking() {
  const dict = TRANSLATIONS[state.lang];
  const tier = TIERS_DATA.find((t) => t.id === state.selectedTier) || TIERS_DATA[1];

  $("#adultPriceHint").textContent = formatCurrency(tier.adultUsd, tier.adultToman);
  $("#childPriceHint").textContent = formatCurrency(tier.childUsd, tier.childToman);
  $("#adultCount").textContent = state.adults;
  $("#childCount").textContent = state.kids;

  const totalUsd = state.adults * tier.adultUsd + state.kids * tier.childUsd;
  const totalToman = state.adults * tier.adultToman + state.kids * tier.childToman;
  const totalFormatted = formatCurrency(totalUsd, totalToman);

  $("#totalPrice").textContent = totalFormatted;
  $("#passTotalVal").textContent = totalFormatted;
  $("#passTierBadge").textContent = (state.lang === "fa" ? tier.nameFa : tier.nameEn).toUpperCase();

  const guestName = $("#guestName").value.trim() || (state.lang === "fa" ? "آرش رضایی" : "Alex Mercer");
  const visitDate = $("#visitDate").value || new Date().toISOString().split("T")[0];

  $("#passGuestVal").textContent = guestName;
  $("#passDateVal").textContent = visitDate;
  $("#passGuestsVal").textContent = state.lang === "fa"
    ? `${state.adults.toLocaleString("fa-IR")} ${dict.adultsUnit}، ${state.kids.toLocaleString("fa-IR")} ${dict.kidsUnit}`
    : `${state.adults} ${state.adults === 1 ? dict.adultUnit : dict.adultsUnit}, ${state.kids} ${state.kids === 1 ? dict.childUnit : dict.kidsUnit}`;

  const seed = `${tier.id}-${guestName}-${visitDate}-${state.adults}-${state.kids}`;
  $("#qrContainer").innerHTML = generateQrSvg(seed);
}

function renderReviews() {
  $("#reviewsGrid").innerHTML = REVIEWS_DATA.map((rev) => `
    <article class="review-card">
      <div class="review-head">
        <img class="review-avatar" src="${rev.avatar}" alt="${state.lang === "fa" ? rev.nameFa : rev.nameEn}" loading="lazy" />
        <div>
          <strong>${state.lang === "fa" ? rev.nameFa : rev.nameEn}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">${state.lang === "fa" ? rev.roleFa : rev.roleEn}</div>
          <div class="review-stars">★★★★★</div>
        </div>
      </div>
      <p class="review-text">${state.lang === "fa" ? rev.textFa : rev.textEn}</p>
    </article>
  `).join("");
}

function renderFaq() {
  $("#faqList").innerHTML = FAQ_DATA.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-q">
        <span>${state.lang === "fa" ? item.qFa : item.qEn}</span>
        <span>+</span>
      </button>
      <div class="faq-a">
        <p>${state.lang === "fa" ? item.aFa : item.aEn}</p>
      </div>
    </div>
  `).join("");

  $$(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

function initEvents() {
  // Default visit date = tomorrow
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  $("#visitDate").value = tomorrow;

  $("#langToggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "fa" : "en";
    applyTranslations();
  });

  $("#themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    $("#themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
  });

  $("#menuToggle").addEventListener("click", () => {
    $("#navLinks").classList.toggle("open");
  });

  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      renderRides();
    });
  });

  $$(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      const delta = Number(btn.dataset.delta);
      if (target === "adult") state.adults = Math.max(1, state.adults + delta);
      if (target === "child") state.kids = Math.max(0, state.kids + delta);
      updateBooking();
    });
  });

  $("#guestName").addEventListener("input", updateBooking);
  $("#visitDate").addEventListener("change", updateBooking);

  $("#generatePassBtn").addEventListener("click", () => {
    const code = "AP-2026-" + Math.floor(1000 + Math.random() * 9000);
    $("#passCode").textContent = code;
    updateBooking();
    $("#boardingPass").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Close modals
  $$("[data-close]").forEach((el) => {
    el.addEventListener("click", () => {
      $("#" + el.dataset.close).classList.remove("open");
    });
  });

  $("#lbPrev").addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  $("#lbNext").addEventListener("click", () => openLightbox(state.lightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("#rideModal").classList.remove("open");
      $("#lightboxModal").classList.remove("open");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initEvents();
  applyTranslations();
});
