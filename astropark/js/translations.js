// Bilingual Dictionary & Real-Photo Data for AstroPark (EN default LTR, FA second RTL)

const TRANSLATIONS = {
  en: {
    brandName: "AstroPark",
    navRides: "Rides",
    navZones: "Zones",
    navGallery: "Gallery",
    navTickets: "Tickets",
    navFaq: "FAQ",
    navBook: "Book Now",
    heroBadge: "OPEN TODAY • 10:00 AM – 11:30 PM",
    heroTitle: "Beyond Gravity. Into Pure Wonder.",
    heroSubtitle: "Experience 45+ world-class thrill rides, neon-lit boardwalks, immersive 4D worlds, and nightly cosmic fireworks.",
    heroBtnPrimary: "Get Digital Pass",
    heroBtnSecondary: "Explore Rides",
    statWaitLabel: "Avg. Wait Time",
    statWaitVal: "12 min",
    statRidesLabel: "Active Attractions",
    statRidesVal: "44 / 45",
    statWeatherLabel: "Park Weather",
    statWeatherVal: "23°C Clear",
    statShowLabel: "Next Fireworks",
    statShowVal: "9:30 PM",
    ridesEyebrow: "ATTRACTIONS",
    ridesTitle: "Signature Rides & Experiences",
    filterAll: "All",
    filterThrill: "Thrill",
    filterFamily: "Family",
    filterWater: "Water",
    filterArcade: "Arcade",
    zonesEyebrow: "INTERACTIVE MAP",
    zonesTitle: "4 Immersive Park Zones",
    galleryEyebrow: "MOMENTS",
    galleryTitle: "Captured in Neon Light",
    ticketsEyebrow: "INSTANT BOOKING",
    ticketsTitle: "Build Your Digital Pass",
    selectTier: "1. Choose Pass Tier",
    selectGuests: "2. Guests & Visit Date",
    adultLabel: "Adults (12+)",
    childLabel: "Kids (3–11)",
    guestNameLabel: "Full Name",
    visitDateLabel: "Visit Date",
    totalLabel: "Estimated Total",
    generatePassBtn: "Generate QR Pass",
    passGuest: "GUEST",
    passDate: "DATE",
    passGuests: "ADMISSION",
    passTotal: "TOTAL",
    passNote: "Scan at Express Gate A–D for instant entry.",
    reviewsEyebrow: "GUEST REVIEWS",
    reviewsTitle: "Loved by Thrill Seekers",
    faqEyebrow: "SUPPORT",
    faqTitle: "Frequently Asked Questions",
    footerDesc: "The premier neon amusement destination blending high-speed thrills, family wonder, and cosmic night shows.",
    footerHours: "Daily: 10:00 AM – 11:30 PM",
    footerCopy: "© 2026 AstroPark Entertainment. All rights reserved.",
    footerDemo: "Fictional park, built as a design demo.",
    adultUnit: "Adult",
    childUnit: "Kid",
    adultsUnit: "Adults",
    kidsUnit: "Kids",
    waitPrefix: "Wait:",
    minHeight: "Min. Height:",
    speed: "Top Speed:"
  },
  fa: {
    brandName: "آستروپارک",
    navRides: "بازی‌ها",
    navZones: "مناطق پارک",
    navGallery: "گالری",
    navTickets: "بلیط",
    navFaq: "سوالات متداول",
    navBook: "رزرو بلیط",
    heroBadge: "امروز باز است • ۱۰:۰۰ صبح تا ۲۳:۳۰ شب",
    heroTitle: "فراتر از جاذبه. در قلب هیجان.",
    heroSubtitle: "تجربه بیش از ۴۵ بازی هیجان‌انگیز در سطح جهانی، اسکله نئونی، دنیاهای چهاربعدی و آتش‌بازی کیهانی هر شب.",
    heroBtnPrimary: "دریافت بلیط دیجیتال",
    heroBtnSecondary: "مشاهده بازی‌ها",
    statWaitLabel: "میانگین صف انتظار",
    statWaitVal: "۱۲ دقیقه",
    statRidesLabel: "بازی‌های فعال",
    statRidesVal: "۴۴ از ۴۵",
    statWeatherLabel: "آب‌وهوای پارک",
    statWeatherVal: "۲۳° صاف",
    statShowLabel: "آتش‌بازی بعدی",
    statShowVal: "۲۱:۳۰",
    ridesEyebrow: "جاذبه‌ها و سرگرمی‌ها",
    ridesTitle: "بازی‌ها و تجربه‌های شاخص",
    filterAll: "همه",
    filterThrill: "هیجانی",
    filterFamily: "خانوادگی",
    filterWater: "آبی",
    filterArcade: "آرکید",
    zonesEyebrow: "نقشه تعاملی",
    zonesTitle: "۴ منطقه موضوعی منحصربه‌فرد",
    galleryEyebrow: "لحظه‌های ماندگار",
    galleryTitle: "درخشش شب‌های نئونی",
    ticketsEyebrow: "رزرو آنلاین آنی",
    ticketsTitle: "ساخت کارت ورود دیجیتال",
    selectTier: "۱. انتخاب نوع بلیط",
    selectGuests: "۲. تعداد نفرات و تاریخ بازدید",
    adultLabel: "بزرگسال (+۱۲ سال)",
    childLabel: "کودک (۳ تا ۱۱ سال)",
    guestNameLabel: "نام و نام خانوادگی",
    visitDateLabel: "تاریخ بازدید",
    totalLabel: "مبلغ کل قابل پرداخت",
    generatePassBtn: "صدور بلیط QR",
    passGuest: "نام مهمان",
    passDate: "تاریخ",
    passGuests: "تعداد نفرات",
    passTotal: "مبلغ کل",
    passNote: "برای ورود سریع در گیت‌های A تا D اسکن کنید.",
    reviewsEyebrow: "نظرات بازدیدکنندگان",
    reviewsTitle: "تجربه واقعی عاشقان هیجان",
    faqEyebrow: "پشتیبانی",
    faqTitle: "سوالات متداول",
    footerDesc: "مدرن‌ترین شهربازی نئونی با ترکیبی از بازی‌های پرسرعت، سرگرمی‌های خانوادگی و نمایش‌های شبانه.",
    footerHours: "همه‌روزه: ۱۰:۰۰ صبح تا ۲۳:۳۰ شب",
    footerCopy: "© ۲۰۲۶ شهربازی آستروپارک. تمامی حقوق محفوظ است.",
    footerDemo: "شهربازی خیالی؛ یک نمونه‌ی نمایشی است.",
    adultUnit: "بزرگسال",
    childUnit: "کودک",
    adultsUnit: "بزرگسال",
    kidsUnit: "کودک",
    waitPrefix: "صف:",
    minHeight: "حداقل قد:",
    speed: "حداکثر سرعت:"
  }
};

const RIDES_DATA = [
  {
    id: "hypernova",
    category: "thrill",
    img: "img/coaster.webp",
    waitEn: "18 min",
    waitFa: "۱۸ دقیقه",
    heightEn: "140 cm",
    heightFa: "۱۴۰ سانتی‌متر",
    speedEn: "128 km/h",
    speedFa: "۱۲۸ کیلومتر/ساعت",
    badgeEn: "Extreme Thrill",
    badgeFa: "هیجان شدید",
    titleEn: "Hypernova Launch Coaster",
    titleFa: "ترن هوایی هایپرنووا",
    descEn: "Magnetic launch from 0 to 128 km/h in 2.4 seconds with three zero-gravity inversions.",
    descFa: "پرتاب مغناطیسی از صفر تا ۱۲۸ کیلومتر بر ساعت در ۲.۴ ثانیه با سه چرخش بی‌وزنی."
  },
  {
    id: "starlight",
    category: "family",
    img: "img/sky-wheel.webp",
    waitEn: "8 min",
    waitFa: "۸ دقیقه",
    heightEn: "All heights",
    heightFa: "بدون محدودیت",
    speedEn: "Panoramic",
    speedFa: "پانورامیک",
    badgeEn: "Iconic View",
    badgeFa: "نمای ۳۶۰ درجه",
    titleEn: "Starlight Sky Wheel",
    titleFa: "چرخ‌وفلک استارلایت",
    descEn: "95-meter climate-controlled glass cabins offering breathtaking 360° city and neon park views.",
    descFa: "کابین‌های شیشه‌ای ۹۵ متری با تهویه مطبوع و چشم‌انداز بی‌نظیر از کل شهر و پارک."
  },
  {
    id: "gravity",
    category: "thrill",
    img: "img/drop-tower.webp",
    waitEn: "14 min",
    waitFa: "۱۴ دقیقه",
    heightEn: "135 cm",
    heightFa: "۱۳۵ سانتی‌متر",
    speedEn: "110 km/h",
    speedFa: "۱۱۰ کیلومتر/ساعت",
    badgeEn: "Free Fall",
    badgeFa: "سقوط آزاد",
    titleEn: "Orbital Drop Tower",
    titleFa: "برج سقوط آزاد مداری",
    descEn: "Ascend 80 meters into the night sky before a heart-stopping magnetic free-fall drop.",
    descFa: "صعود ۸۰ متری به آسمان شب و سپس تجربه یک سقوط آزاد مغناطیسی نفس‌گیر."
  },
  {
    id: "arcade",
    category: "arcade",
    img: "img/arcade.webp",
    waitEn: "No wait",
    waitFa: "بدون صف",
    heightEn: "All ages",
    heightFa: "همه سنین",
    speedEn: "VR / 4D",
    speedFa: "واقعیت مجازی",
    badgeEn: "Cyber Zone",
    badgeFa: "منطقه سایبری",
    titleEn: "Neon Arcade & VR Arena",
    titleFa: "آرکید نئونی و سالن VR",
    descEn: "120+ retro-futuristic arcade cabinets, multiplayer VR arenas, and holographic racing pods.",
    descFa: "بیش از ۱۲۰ دستگاه آرکید، سالن‌های بازی چندنفره واقعیت مجازی و شبیه‌ساز مسابقه."
  },
  {
    id: "nebula",
    category: "water",
    img: "img/rapids.webp",
    waitEn: "10 min",
    waitFa: "۱۰ دقیقه",
    heightEn: "110 cm",
    heightFa: "۱۱۰ سانتی‌متر",
    speedEn: "65 km/h",
    speedFa: "۶۵ کیلومتر/ساعت",
    badgeEn: "Water Splash",
    badgeFa: "بازی آبی",
    titleEn: "Nebula Rapids Splash",
    titleFa: "سرسره آبی سحابی",
    descEn: "Illuminated river canyon ride ending in a giant illuminated waterfall splashdown.",
    descFa: "مسیر رودخانه‌ای نورپردازی‌شده که با یک فرود آبی هیجان‌انگیز به پایان می‌رسد."
  },
  {
    id: "carousel",
    category: "family",
    img: "img/carousel.webp",
    waitEn: "5 min",
    waitFa: "۵ دقیقه",
    heightEn: "All ages",
    heightFa: "همه سنین",
    speedEn: "Gentle",
    speedFa: "آرام و خانوادگی",
    badgeEn: "Family Classic",
    badgeFa: "کلاسیک خانوادگی",
    titleEn: "Quantum Grand Carousel",
    titleFa: "چرخ‌وفلک اسب‌سواری کوانتوم",
    descEn: "A handcrafted double-decker carousel glowing with 15,000 synchronized LED lights.",
    descFa: "چرخ‌وفلک دوطبقه دست‌ساز با ۱۵ هزار چراغ LED هماهنگ با موسیقی."
  }
];

const ZONES_DATA = [
  {
    id: "cosmic",
    img: "img/zone-cosmic.webp",
    titleEn: "Cosmic Thrills",
    titleFa: "منطقه هیجان کیهانی",
    subEn: "High-speed coasters & drop towers",
    subFa: "ترن‌های پرسرعت و برج‌های سقوط آزاد",
    descEn: "Home to our most intense roller coasters, vertical launches, and adrenaline-pumping gravity rides.",
    descFa: "قلب آدرنالین پارک با سریع‌ترین ترن‌های هوایی، پرتاب‌های عمودی و بازی‌های بی‌وزنی.",
    tagsEn: ["Hypernova Coaster", "Orbital Drop", "G-Force Spinner"],
    tagsFa: ["ترن هایپرنووا", "برج سقوط مداری", "چرخاننده جی‌فورس"]
  },
  {
    id: "neon",
    img: "img/zone-neon.webp",
    titleEn: "Neon Pier",
    titleFa: "اسکله نئونی",
    subEn: "Boardwalk lights, VR arcade & live DJs",
    subFa: "نورپردازی نئونی، سالن آرکید و موسیقی زنده",
    descEn: "Stroll along glowing waterfront alleys filled with futuristic arcade games, street performers, and night concerts.",
    descFa: "قدم‌زدن در مسیرهای درخشان ساحلی با بازی‌های آرکید مدرن، نمایش‌های خیابانی و کنسرت‌های شبانه.",
    tagsEn: ["VR Arena", "Neon Bowling", "Live Stage"],
    tagsFa: ["سالن واقعیت مجازی", "بولینگ نئونی", "استیج زنده"]
  },
  {
    id: "fantasy",
    img: "img/swing-ride.webp",
    titleEn: "Fantasy Kingdom",
    titleFa: "سرزمین فانتزی",
    subEn: "Family adventures & kids wonderland",
    subFa: "ماجراجویی‌های خانوادگی و دنیای کودکان",
    descEn: "A magical realm designed for families and young explorers with gentle rides, interactive puppet shows, and splash pads.",
    descFa: "دنیایی جادویی مخصوص خانواده‌ها و کودکان با بازی‌های ایمن، نمایش‌های تعاملی و زمین بازی آبی.",
    tagsEn: ["Grand Carousel", "Mini Express", "Magic Theater"],
    tagsFa: ["چرخ‌وفلک کوانتوم", "قطار کوچک", "تئاتر جادویی"]
  },
  {
    id: "dining",
    img: "img/zone-dining.webp",
    titleEn: "Sky Dining Plaza",
    titleFa: "پلازای رستوران‌های آسمان",
    subEn: "Gourmet street food & rooftop lounges",
    subFa: "غذاهای خیابانی، کافه‌ها و رستوران‌های روباز",
    descEn: "Refuel with artisan burgers, glowing cotton candy, specialty mocktails, and panoramic firework-view terraces.",
    descFa: "انواع برگرهای دست‌ساز، نوشیدنی‌های خاص، پشمک‌های رنگی و تراس‌های اختصاصی برای تماشای آتش‌بازی.",
    tagsEn: ["Starlight Café", "Astro Burgers", "Firework Terrace"],
    tagsFa: ["کافه استارلایت", "آسترو برگر", "تراس آتش‌بازی"]
  }
];

const GALLERY_DATA = [
  {
    img: "img/fireworks.webp",
    capEn: "Nightly Cosmic Fireworks Finale",
    capFa: "آتش‌بازی شبانه کیهانی"
  },
  {
    img: "img/wheel-night.webp",
    capEn: "Starlight Wheel at Midnight",
    capFa: "چرخ‌وفلک استارلایت در نیمه‌شب"
  },
  {
    img: "img/light-show.webp",
    capEn: "Neon Pier Live Light Show",
    capFa: "نمایش نور زنده در اسکله نئونی"
  },
  {
    img: "img/arcade.webp",
    capEn: "Cyber Arcade Championship",
    capFa: "مسابقات سالن آرکید سایبری"
  },
  {
    img: "img/mocktails.webp",
    capEn: "Signature Glow Mocktails",
    capFa: "نوشیدنی‌های ویژه آستروپارک"
  },
  {
    img: "img/concert.webp",
    capEn: "Main Stage Laser Concert",
    capFa: "کنسرت لیزری استیج اصلی"
  }
];

const TIERS_DATA = [
  {
    id: "explorer",
    nameEn: "Explorer Pass",
    nameFa: "بلیط اکسپلورر",
    perkEn: "All 45 rides • Standard queues",
    perkFa: "دسترسی به ۴۵ بازی • صف عادی",
    adultUsd: 49,
    childUsd: 32,
    adultToman: 650000,
    childToman: 420000
  },
  {
    id: "vip",
    nameEn: "Cosmic VIP",
    nameFa: "بلیط VIP کیهانی",
    perkEn: "Fast-Track lanes + $15 Food Credit",
    perkFa: "ورود بدون صف + اعتبار غذا",
    adultUsd: 89,
    childUsd: 59,
    adultToman: 1250000,
    childToman: 850000
  },
  {
    id: "allaccess",
    nameEn: "All-Access Gold",
    nameFa: "بلیط طلایی همه‌کاره",
    perkEn: "Unlimited VIP + VR Arena + Photos",
    perkFa: "VIP نامحدود + سالن VR + عکاسی",
    adultUsd: 129,
    childUsd: 85,
    adultToman: 1850000,
    childToman: 1200000
  }
];

const REVIEWS_DATA = [
  {
    nameEn: "Sophia Bennett",
    nameFa: "سوفیا بنت",
    roleEn: "Visited with Family",
    roleFa: "بازدید خانوادگی",
    avatar: "img/guest-1.webp",
    textEn: "The Hypernova coaster is unreal, and the QR pass got us straight through the gates in seconds!",
    textFa: "ترن هوایی هایپرنووا فوق‌العاده بود و بلیط QR باعث شد بدون معطلی وارد پارک بشیم!"
  },
  {
    nameEn: "Daniel Karimi",
    nameFa: "دانیال کریمی",
    roleEn: "Thrill Enthusiast",
    roleFa: "علاقه‌مند به بازی‌های هیجانی",
    avatar: "img/guest-2.webp",
    textEn: "Nighttime lighting at Neon Pier looks like a sci-fi movie. Best amusement park atmosphere I've seen.",
    textFa: "نورپردازی شبانه اسکله نئونی دقیقاً شبیه فیلم‌های علمی‌تخیلیه. بهترین فضای شهربازی که تا حالا دیدم."
  },
  {
    nameEn: "Elena Rostova",
    nameFa: "النا روستوا",
    roleEn: "Weekend Guest",
    roleFa: "مهمان آخر هفته",
    avatar: "img/guest-3.webp",
    textEn: "Clean, super organized, and the fireworks from the Starlight Wheel were unforgettable.",
    textFa: "بسیار تمیز و منظم بود و تماشای آتش‌بازی از بالای چرخ‌وفلک استارلایت فراموش‌نشدنی بود."
  }
];

const FAQ_DATA = [
  {
    qEn: "How does the Digital QR Pass work?",
    qFa: "بلیط دیجیتال QR چطور کار می‌کند؟",
    aEn: "After generating your pass, simply show the QR code on your phone at Express Gates A–D. No printing required.",
    aFa: "پس از صدور بلیط، کافی است کد QR را روی گوشی خود در گیت‌های ورودی A تا D نشان دهید. نیازی به چاپ نیست."
  },
  {
    qEn: "Are there height restrictions for children?",
    qFa: "آیا محدودیت قد برای کودکان وجود دارد؟",
    aEn: "Kids under 110 cm can enjoy all of Fantasy Kingdom, the Starlight Wheel, and the Neon Arcade safely.",
    aFa: "کودکان با قد کمتر از ۱۱۰ سانتی‌متر می‌توانند از تمام بازی‌های سرزمین فانتزی، چرخ‌وفلک استارلایت و سالن آرکید استفاده کنند."
  },
  {
    qEn: "Can I reschedule my visit date?",
    qFa: "آیا امکان تغییر تاریخ بلیط وجود دارد؟",
    aEn: "Yes! All digital passes include free date changes up to 24 hours before your scheduled visit.",
    aFa: "بله، تمام بلیط‌های دیجیتال تا ۲۴ ساعت قبل از تاریخ بازدید، امکان تغییر تاریخ رایگان دارند."
  }
];
