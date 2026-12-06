"use strict";

const STORAGE_KEYS = {
  bookings: "sahulat_bookings",
  reviews: "sahulat_reviews",
  favorites: "sahulat_favorites",
  lang: "sahulat_lang",
  theme: "sahulat_theme",
};

const VALID_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];
const PAGE_SIZE = 12;
const DEFAULT_SLOTS = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

const TRANSLATIONS = {
  en: {
    skipToContent: "Skip to main content",
    tagline: "one app for everyday services",
    brandName: "Sahulat",
    brandHome: "Sahulat home",
    navServices: "Services",
    navProviders: "Providers",
    navBookings: "My Bookings",
    navPolicies: "Policies",
    heroBadge: "Karachi Service Marketplace · FemHack 2026",
    heroTitle: "Everyday home services, booked with clarity.",
    heroSubtitle:
      "Explore vetted electricians, plumbers, AC technicians, home healthcare, bill support, and tutors across 12 Karachi neighbourhoods with upfront PKR ranges.",
    searchLabel: "Search services, providers, or area",
    searchPlaceholder: "Search plumber, AC repair, DHA, Gulshan...",
    searchBtn: "Find Providers",
    popularLabel: "Popular:",
    quickElectrician: "Electrician",
    quickPlumber: "Plumber",
    quickAcRepair: "AC Repair",
    quickDeepCleaning: "Deep Cleaning",
    ledgerTitle: "Catalog at a glance",
    ledgerPayments: "Listed payment options:",
    statProviders: "Listed Specialists",
    statAreas: "Karachi Neighbourhoods",
    statPricing: "Everyday Services (PKR)",
    statReviews: "Supplied Public Reviews",
    categoriesTitle: "Everyday Service Categories",
    categoriesSubtitle: "Choose a category to explore trusted professionals near you.",
    serviceCatalogTitle: "Browse all services",
    serviceCatalogSubtitle: "Explore the 17 services in the supplied catalogue.",
    serviceCatalogNote: "Listed prices are estimates; the provider confirms the final quote before work starts.",
    anonymousReviewer: "Sahulat customer",
    catHome: "Home Services",
    catHomeDesc: "AC repair, electrician, plumber, deep cleaning, carpenter & pest control.",
    catHealth: "Health",
    catHealthDesc: "GP consultation, lab test at home, physiotherapy & dental check-up.",
    catBills: "Bills & Top-ups",
    catBillsDesc: "Electricity bill, gas bill, internet bill & mobile top-up.",
    catEducation: "Education",
    catEducationDesc: "Home tutor (Math), Quran tutor & coding classes.",
    providersTitle: "Available Service Providers",
    resetFilters: "Reset Filters",
    filterAll: "All",
    allServices: "All Services",
    allAreas: "All Areas",
    sortRating: "Top Rated",
    sortExperience: "Most Experienced",
    sortPrice: "Lowest Price",
    sortNewest: "Newest Joined",
    verifiedOnly: "Verified only",
    savedOnly: "Saved",
    emptyProvidersTitle: "No matching providers found",
    emptyProvidersDesc: "Try clearing your search keyword or selecting a different area, service, or category.",
    bookingsTitle: "My Bookings",
    bookingsSubtitle: "Demo bookings stay on this page only and clear when you refresh.",
    searchBookingsLabel: "Search bookings",
    searchBookingsPlaceholder: "Search ref, provider, area...",
    statusAll: "All",
    statusPending: "Pending",
    statusConfirmed: "Confirmed",
    statusCompleted: "Completed",
    statusCancelled: "Cancelled",
    emptyBookingsTitle: "No bookings yet",
    emptyBookingsDesc: "Select any verified provider above and click Book Now to schedule a visit.",
    emptyBookingsFilteredDesc: "No bookings match your current status filter or search query.",
    browseProvidersBtn: "Browse Providers",
    policiesTitle: "Sahulat Help Centre & Policies",
    policiesSubtitle: "Task-provided demo rules. This frontend cannot process payments or contact support.",
    policyPricingTitle: "Pricing & Payments",
    policyPricingDesc: "The displayed PKR amount is a range. The provider confirms the final quote before work starts; charging above it is not allowed and may be reported. Listed methods are Raast, JazzCash, Easypaisa, card, Sahulat Wallet, and cash on service. A failed payment after deduction should reverse within 24 hours; otherwise support escalates it. This demo does not take payments.",
    policyCancelTitle: "Cancellations & Rescheduling",
    policyCancelDesc: "Cancel or reschedule free up to 2 hours before the slot. After that, the fee is PKR 200 for Home Services and none for Health or Education. No late-fee rule is supplied for Bills & Top-ups; contact support for guidance. This demo does not cancel or change a real booking.",
    policyRefundTitle: "Refunds & Safety",
    policyRefundDesc: "A full refund applies if the provider does not arrive within 60 minutes of the booked slot. Incomplete work may qualify for up to 50% after support reviews it within 48 hours. Completed and rated bookings are not refundable after 7 days. Refunds go to the original method: 3–5 working days for Raast or wallets, 7 days for cards.",
    policySupportTitle: "Safety & Support",
    policySupportDesc: "The supplied policy says Verified providers passed ID checks and a female provider may be requested for home visits where available. AI support is listed as 24/7; human support is 9am–9pm. Urgent safety issues are escalated immediately. This frontend demo cannot contact support or escalate cases.",
    footerCopy: "Household services made simple, transparent, and accessible across Pakistan.",
    footerMeta: "Synthetic data demo · No backend required",
    bookingEyebrow: "Schedule Appointment",
    demoBookingNotice: "Saved locally on this device (localStorage). No backend or payment is sent.",
    demoSuccessNotice: "Saved in your browser's localStorage under My Bookings.",
    fillSampleCustomer: "Fill Sample Customer",
    anonymousReviewer: "Sahulat Customer",
    completedJobsWord: "completed jobs",
    bookingTitle: "Book Service Provider",
    rescheduleTitle: "Reschedule Booking",
    labelName: "Full Name",
    labelPhone: "Phone Number",
    labelArea: "Area / Neighbourhood",
    labelDate: "Preferred Date",
    labelSlot: "Time Slot",
    labelUrgency: "Visit Type",
    urgencyStandard: "Standard Visit (No extra fee)",
    urgencyUrgent: "Priority Express (+PKR 300)",
    labelPayment: "Payment Method",
    labelNotes: "Service Notes",
    estimatedTotalLabel: "Estimated Service Range:",
    cancelBtn: "Cancel",
    confirmBookingBtn: "Create Demo Booking",
    saveChangesBtn: "Save Changes",
    bookingSuccessTitle: "Demo Booking Preview Created",
    bookingUpdatedTitle: "Demo Booking Preview Updated",
    copyRefBtn: "Copy Reference",
    keepBrowsingBtn: "Keep Browsing",
    viewMyBookingsBtn: "View My Bookings",
    reviewEyebrow: "Service Feedback",
    reviewTitle: "Rate Your Experience",
    reviewCommentLabel: "Your Review",
    submitReviewBtn: "Submit Review",
    verifiedBadge: "Verified",
    viewProfile: "View Profile",
    bookNow: "Book Now",
    experienceLabel: "Experience",
    yearsSuffix: "years",
    priceLabel: "Price Range",
    ratingLabel: "Rating",
    joinedLabel: "Joined",
    providerIdLabel: "Provider ID",
    areasServedLabel: "Areas Served",
    availabilityLabel: "Sample Availability (Dec 6–12, 2026)",
    noScheduleData: "No availability is listed for this date.",
    recentReviewsLabel: "Customer Reviews",
    selectAreaOption: "Select an area",
    selectSlotOption: "Choose a time slot",
    confirmAction: "Confirm",
    completeAction: "Mark Completed",
    rescheduleAction: "Reschedule",
    rebookAction: "Book Again",
    rateAction: "Rate Service",
    ratedBadge: "Rated",
    cancelAction: "Cancel",
    deleteAction: "Remove",
    copyAction: "Copy Ref",
    saveFavLabel: "Save provider to favorites",
    removeFavLabel: "Remove provider from favorites",
    toastFavAdded: "Saved to favorites",
    toastFavRemoved: "Removed from favorites",
    toastRefCopied: (ref) => `Copied booking reference ${ref}`,
    toastStatusUpdated: (ref, status) => `${ref} marked ${status}`,
    toastBookingDeleted: "Booking removed",
    toastReviewSaved: "Demo review added for this page only.",
    showingCount: (shown, matched, total) =>
      `Showing ${shown} of ${matched} matching providers (${total} total in Sahulat catalog)`,
    loadMoreLabel: (remaining) => `Load More Providers (${remaining} remaining)`,
    slotsFromSchedule: (count, date) => `${count} listed slot(s) on ${date}`,
    noAvailabilityListed: "No availability is listed for this date",
    errNameRequired: "Please enter your full name (at least 2 characters).",
    errNameFormat: "Name should contain letters and spaces only.",
    errPhoneRequired: "Please enter your phone number.",
    errPhoneFormat: "Enter a valid Pakistani number (e.g. 0300-1234567).",
    errAreaRequired: "Please select your neighbourhood.",
    errDateRequired: "Please choose a preferred visit date.",
    errDatePast: "Date cannot be in the past.",
    errSlotRequired: "Please choose a preferred time slot.",
    errNotesRequired: "Please describe the service needed (at least 5 characters).",
    errReviewRequired: "Please write a short review (at least 4 characters).",
    errSummary: "Please fix the highlighted fields before submitting.",
  },
  ur: {
    skipToContent: "مرکزی مواد پر جائیں",
    tagline: "روزمرہ خدمات کے لیے ایک ایپ",
    brandName: "سہولت",
    brandHome: "سہولت کا مرکزی صفحہ",
    navServices: "خدمات",
    navProviders: "ماہرین",
    navBookings: "میری بکنگز",
    navPolicies: "پالیسیاں",
    heroBadge: "کراچی سروس مارکیٹ پلیس · FemHack 2026",
    heroTitle: "روزمرہ گھریلو خدمات، واضح نرخوں اور اعتماد کے ساتھ۔",
    heroSubtitle:
      "کراچی بھر میں تصدیق شدہ الیکٹریشن، پلمبر، اے سی ٹیکنیشن، ہیلتھ کیئر اور ٹیوٹرز شفاف پی کے آر نرخوں کے ساتھ حاصل کریں۔",
    searchLabel: "خدمت، ماہر یا علاقہ تلاش کریں",
    searchPlaceholder: "پلمبر، اے سی مرمت، ڈی ایچ اے، گلشن تلاش کریں...",
    searchBtn: "ماہرین تلاش کریں",
    popularLabel: "مقبول:",
    quickElectrician: "الیکٹریشن",
    quickPlumber: "پلمبر",
    quickAcRepair: "اے سی مرمت",
    quickDeepCleaning: "گہری صفائی",
    serviceNames: {
      "AC Repair": "اے سی مرمت",
      Electrician: "الیکٹریشن",
      Plumber: "پلمبر",
      "Deep Cleaning": "گہری صفائی",
      Carpenter: "کارپینٹر",
      "Pest Control": "پیسٹ کنٹرول",
      "GP Consultation": "ڈاکٹر سے مشورہ",
      "Lab Test at Home": "گھر پر لیب ٹیسٹ",
      "Physiotherapy Session": "فزیوتھراپی سیشن",
      "Dental Check-up": "دانتوں کا معائنہ",
      "Electricity Bill": "بجلی کا بل",
      "Mobile Top-up": "موبائل ٹاپ اپ",
      "Internet Bill": "انٹرنیٹ بل",
      "Gas Bill": "گیس کا بل",
      "Home Tutor (Math)": "ریاضی کے ہوم ٹیوٹر",
      "Quran Tutor": "قرآن ٹیوٹر",
      "Coding Class": "کوڈنگ کلاس",
    },
    serviceCategories: {
      "Home Services": "گھریلو خدمات",
      Health: "صحت",
      "Bills & Top-ups": "بلز اور ٹاپ اپس",
      Education: "تعلیم",
    },
    ledgerTitle: "فہرست کا خلاصہ",
    ledgerPayments: "درج ادائیگی کے طریقے:",
    statProviders: "فہرست شدہ ماہرین",
    statAreas: "کراچی کے علاقے",
    statPricing: "روزمرہ خدمات (PKR)",
    statReviews: "فراہم کردہ عوامی جائزے",
    categoriesTitle: "روزمرہ خدمات کی اقسام",
    categoriesSubtitle: "اپنے قریب قابلِ اعتماد ماہرین دیکھنے کے لیے زمرہ منتخب کریں۔",
    serviceCatalogTitle: "تمام خدمات دیکھیں",
    serviceCatalogSubtitle: "فراہم کردہ فہرست میں شامل 17 خدمات دیکھیں۔",
    serviceCatalogNote: "درج قیمتیں اندازاً ہیں؛ کام شروع ہونے سے پہلے ماہر حتمی قیمت بتائے گا۔",
    anonymousReviewer: "سہولت صارف",
    catHome: "گھریلو خدمات",
    catHomeDesc: "اے سی مرمت، الیکٹریشن، پلمبر، صفائی، کارپینٹر اور پیسٹ کنٹرول۔",
    catHealth: "صحت",
    catHealthDesc: "ڈاکٹر وزٹ، گھر پر لیب ٹیسٹ، فزیوتھراپی اور ڈینٹل چیک اپ۔",
    catBills: "بلز اور ٹاپ اپس",
    catBillsDesc: "بجلی، گیس، انٹرنیٹ بل اور موبائل ٹاپ اپ۔",
    catEducation: "تعلیم",
    catEducationDesc: "میتھ ہوم ٹیوٹر، قرآن ٹیوٹر اور کوڈنگ کلاسز۔",
    providersTitle: "دستیاب سروس ماہرین",
    resetFilters: "فلٹرز صاف کریں",
    filterAll: "تمام",
    allServices: "تمام خدمات",
    allAreas: "تمام علاقے",
    sortRating: "بہترین ریٹنگ",
    sortExperience: "زیادہ تجربہ",
    sortPrice: "کم ترین کرایہ",
    sortNewest: "نئے ماہرین",
    verifiedOnly: "صرف تصدیق شدہ",
    savedOnly: "محفوظ شدہ",
    emptyProvidersTitle: "کوئی ماہر نہیں ملا",
    emptyProvidersDesc: "تلاش کا لفظ تبدیل کریں یا کوئی دوسرا علاقہ، سروس یا زمرہ منتخب کریں۔",
    bookingsTitle: "میری بکنگز",
    bookingsSubtitle: "ڈیمو بکنگز صرف اسی صفحے پر رہتی ہیں اور ریفریش پر ختم ہو جاتی ہیں۔",
    searchBookingsLabel: "بکنگز تلاش کریں",
    searchBookingsPlaceholder: "ریفرنس، ماہر یا علاقہ تلاش کریں...",
    statusAll: "تمام",
    statusPending: "زیر التواء",
    statusConfirmed: "تصدیق شدہ",
    statusCompleted: "مکمل",
    statusCancelled: "منسوخ",
    emptyBookingsTitle: "ابھی تک کوئی بکنگ نہیں",
    emptyBookingsDesc: "اوپر کسی بھی ماہر کا انتخاب کریں اور وزٹ شیڈول کرنے کے لیے ابھی بک کریں پر کلک کریں۔",
    emptyBookingsFilteredDesc: "موجودہ فلٹر یا تلاش کے مطابق کوئی بکنگ نہیں ملی۔",
    browseProvidersBtn: "ماہرین دیکھیں",
    policiesTitle: "سہولت ہیلپ سینٹر اور پالیسیاں",
    policiesSubtitle: "یہ ہیکاتھون پالیسی ڈیٹا پر مبنی ڈیمو ہے۔ فرنٹ اینڈ ادائیگی یا سپورٹ رابطہ نہیں کر سکتا۔",
    policyPricingTitle: "نرخ اور ادائیگی",
    policyPricingDesc: "دکھائی گئی PKR قیمت ایک حد ہے۔ کام سے پہلے ماہر حتمی قیمت بتاتا ہے؛ اس سے زیادہ رقم لینا منع ہے اور اس کی شکایت کی جا سکتی ہے۔ درج طریقے راست، جاز کیش، ایزی پیسہ، کارڈ، سہولت والٹ اور سروس کے وقت نقد ہیں۔ رقم کٹنے کے بعد ناکام ادائیگی 24 گھنٹوں میں واپس ہونی چاہیے؛ ورنہ سپورٹ اسے آگے بھیجتی ہے۔ یہ ڈیمو ادائیگی نہیں لیتا۔",
    policyCancelTitle: "منسوخی اور تبدیلی",
    policyCancelDesc: "وقت سے 2 گھنٹے پہلے تک منسوخی یا تبدیلی مفت ہے۔ اس کے بعد گھریلو خدمات کے لیے 200 روپے فیس ہے؛ صحت اور تعلیم کے لیے نہیں۔ بلز اور ٹاپ اپس کی تاخیر سے منسوخی کا اصول فراہم نہیں کیا گیا؛ رہنمائی کے لیے سپورٹ سے رابطہ کریں۔ یہ ڈیمو حقیقی بکنگ تبدیل یا منسوخ نہیں کرتا۔",
    policyRefundTitle: "رقم کی واپسی اور حفاظت",
    policyRefundDesc: "مقررہ وقت کے 60 منٹ میں ماہر نہ پہنچے تو مکمل رقم واپس ہوتی ہے۔ نامکمل کام پر 48 گھنٹوں کے اندر سپورٹ جائزہ لے کر 50 فیصد تک جزوی واپسی منظور کر سکتی ہے۔ مکمل اور ریٹنگ والی بکنگ 7 دن بعد قابلِ واپسی نہیں۔ رقم اصل طریقے پر واپس ہوتی ہے: راست یا والٹ 3–5 کاروباری دن، کارڈ 7 دن۔",
    policySupportTitle: "حفاظت اور سپورٹ",
    policySupportDesc: "فراہم کردہ پالیسی کے مطابق تصدیق شدہ ماہرین کی شناخت چیک کی گئی ہے؛ گھر کے دورے کے لیے دستیابی پر خاتون ماہر کی درخواست ہو سکتی ہے۔ AI مدد 24/7 اور انسانی سپورٹ صبح 9 سے رات 9 بجے تک درج ہے۔ فوری حفاظتی مسئلے فوراً آگے بھیجے جاتے ہیں۔ یہ فرنٹ اینڈ ڈیمو سپورٹ سے رابطہ یا معاملہ آگے نہیں بھیج سکتا۔",
    footerCopy: "پاکستان بھر میں گھریلو خدمات آسان، شفاف اور قابلِ رسائی۔",
    footerMeta: "مصنوعی ڈیٹا ڈیمو · بیک اینڈ کی ضرورت نہیں",
    bookingEyebrow: "وقت مقرر کریں",
    demoBookingNotice: "تفصیلات آپ کے براؤزر (localStorage) میں محفوظ ہوں گی۔ کوئی حقیقی ادائیگی نہیں بھیجی جاتی۔",
    demoSuccessNotice: "میری بکنگز میں آپ کے براؤزر میں محفوظ کر لیا گیا ہے۔",
    fillSampleCustomer: "نمونہ صارف بھریں",
    completedJobsWord: "مکمل کام",
    bookingTitle: "سروس ماہر بک کریں",
    rescheduleTitle: "بکنگ کا وقت تبدیل کریں",
    labelName: "پورا نام",
    labelPhone: "فون نمبر",
    labelArea: "علاقہ",
    labelDate: "پسندیدہ تاریخ",
    labelSlot: "وقت کا دورانیہ",
    labelUrgency: "وزٹ کی قسم",
    urgencyStandard: "عام وزٹ (اضافی فیس نہیں)",
    urgencyUrgent: "فوری ایکسپریس (+300 روپے)",
    labelPayment: "ادائیگی کا طریقہ",
    labelNotes: "تفصیلات",
    estimatedTotalLabel: "متوقع سروس کرایہ:",
    cancelBtn: "منسوخ کریں",
    confirmBookingBtn: "ڈیمو بکنگ بنائیں",
    saveChangesBtn: "تبدیلیاں محفوظ کریں",
    bookingSuccessTitle: "ڈیمو بکنگ کا پیش منظر بن گیا",
    bookingUpdatedTitle: "ڈیمو بکنگ کا پیش منظر تبدیل ہو گیا",
    copyRefBtn: "ریفرنس کاپی کریں",
    keepBrowsingBtn: "مزید دیکھیں",
    viewMyBookingsBtn: "میری بکنگز دیکھیں",
    reviewEyebrow: "سروس رائے",
    reviewTitle: "اپنے تجربے کی درجہ بندی کریں",
    reviewCommentLabel: "آپ کی رائے",
    submitReviewBtn: "رائے جمع کریں",
    verifiedBadge: "تصدیق شدہ",
    viewProfile: "پروفائل دیکھیں",
    bookNow: "ابھی بک کریں",
    experienceLabel: "تجربہ",
    yearsSuffix: "سال",
    priceLabel: "متوقع کرایہ",
    ratingLabel: "ریٹنگ",
    joinedLabel: "شمولیت",
    providerIdLabel: "آئی ڈی",
    areasServedLabel: "سروس کے علاقے",
    availabilityLabel: "نمونہ دستیابی (6 تا 12 دسمبر 2026)",
    noScheduleData: "اس فراہم کردہ تاریخ کے لیے کوئی وقت درج نہیں ہے۔",
    recentReviewsLabel: "صارفین کی آراء",
    selectAreaOption: "علاقہ منتخب کریں",
    selectSlotOption: "وقت منتخب کریں",
    confirmAction: "تصدیق کریں",
    completeAction: "مکمل کریں",
    rescheduleAction: "وقت بدلیں",
    rebookAction: "دوبارہ بک کریں",
    rateAction: "ریٹنگ دیں",
    ratedBadge: "ریٹنگ دی گئی",
    cancelAction: "منسوخ کریں",
    deleteAction: "حذف کریں",
    copyAction: "ریفرنس کاپی",
    saveFavLabel: "پسندیدہ میں محفوظ کریں",
    removeFavLabel: "پسندیدہ سے ہٹائیں",
    toastFavAdded: "پسندیدہ میں محفوظ کر دیا گیا",
    toastFavRemoved: "پسندیدہ سے ہٹا دیا گیا",
    toastRefCopied: (ref) => `بکنگ ریفرنس ${ref} کاپی ہو گیا`,
    toastStatusUpdated: (ref, status) => `${ref} کا اسٹیٹس ${status} ہو گیا`,
    toastBookingDeleted: "بکنگ حذف کر دی گئی",
    toastReviewSaved: "ڈیمو رائے صرف اسی صفحے کے لیے شامل ہوئی۔",
    showingCount: (shown, matched, total) =>
      `کل ${total} میں سے ${matched} مطابق ماہرین (${shown} دکھائے جا رہے ہیں)`,
    loadMoreLabel: (remaining) => `مزید ماہرین دیکھیں (${remaining} باقی)`,
    slotsFromSchedule: (count, date) => `${date} کے لیے ${count} درج شدہ اوقات`,
    noAvailabilityListed: "اس تاریخ کے لیے دستیابی درج نہیں ہے۔",
    errNameRequired: "براہِ کرم اپنا پورا نام درج کریں (کم از کم 2 حروف)۔",
    errNameFormat: "نام میں صرف حروف اور خالی جگہ استعمال کریں۔",
    errPhoneRequired: "براہِ کرم اپنا فون نمبر درج کریں۔",
    errPhoneFormat: "درست پاکستانی نمبر درج کریں (مثلاً 0300-1234567)۔",
    errAreaRequired: "براہِ کرم اپنا علاقہ منتخب کریں۔",
    errDateRequired: "براہِ کرم تاریخ منتخب کریں۔",
    errDatePast: "گزشتہ تاریخ منتخب نہیں کی جا سکتی۔",
    errSlotRequired: "براہِ کرم وقت کا دورانیہ منتخب کریں۔",
    errNotesRequired: "براہِ کرم کام کی مختصر تفصیل لکھیں (کم از کم 5 حروف)۔",
    errReviewRequired: "براہِ کرم کم از کم 4 حروف کی مختصر رائے لکھیں۔",
    errSummary: "براہِ کرم جمع کرانے سے پہلے نمایاں کردہ غلطیاں درست کریں۔",
  },
};

const state = {
  providers: [],
  services: [],
  catalogReviews: [],
  availabilityMap: new Map(), // provider_id -> Map(date -> string[])
  visibleLimit: PAGE_SIZE,
  filters: {
    category: "All",
    service: "All",
    area: "All",
    search: "",
    verifiedOnly: false,
    favoritesOnly: false,
    sortBy: "rating",
  },
  bookingStatusFilter: "All",
  bookingSearch: "",
  bookings: [],
  favorites: [],
  reviews: [],
  lang: "en",
  theme: "light",
  selectedProvider: null,
  editingBookingId: null,
  reviewBookingId: null,
  selectedStars: 5,
  lastSubmittedRef: "",
  lastFocusedElement: null,
  activeModal: null,
  highlightedBookingId: null,
};

const dom = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheDom();
  loadPreferences();
  loadPersistedData();
  bindEvents();
  setMinBookingDate();
  renderBookings();
  loadDataPack();
});

function cacheDom() {
  dom.html = document.documentElement;
  dom.landmarks = [
    document.querySelector(".site-header"),
    document.getElementById("main-content"),
    document.querySelector(".site-footer"),
  ];
  dom.mainNav = document.getElementById("main-nav");
  dom.mobileMenuBtn = document.getElementById("mobile-menu-btn");
  dom.langToggle = document.getElementById("lang-toggle");
  dom.langLabel = document.getElementById("lang-label");
  dom.themeToggle = document.getElementById("theme-toggle");
  dom.navBookingsCount = document.getElementById("nav-bookings-count");

  dom.statProvidersValue = document.getElementById("stat-providers-value");
  dom.statAreasValue = document.getElementById("stat-areas-value");
  dom.statServicesValue = document.getElementById("stat-services-value");
  dom.statReviewsValue = document.getElementById("stat-reviews-value");

  dom.heroSearchForm = document.getElementById("hero-search-form");
  dom.heroSearchInput = document.getElementById("hero-search-input");
  dom.quickTags = document.querySelectorAll(".quick-tag");
  dom.categoryCards = document.querySelectorAll(".category-card");
  dom.serviceCatalogGrid = document.getElementById("service-catalog-grid");

  dom.providersCount = document.getElementById("providers-count");
  dom.providersGrid = document.getElementById("providers-grid");
  dom.providersEmpty = document.getElementById("providers-empty");
  dom.loadMoreWrap = document.getElementById("load-more-wrap");
  dom.loadMoreBtn = document.getElementById("load-more-btn");
  dom.resetFiltersBtn = document.getElementById("reset-filters-btn");
  dom.emptyResetBtn = document.getElementById("empty-reset-btn");
  dom.filterPills = document.querySelectorAll("[data-filter-category]");
  dom.serviceFilter = document.getElementById("service-filter");
  dom.areaFilter = document.getElementById("area-filter");
  dom.sortFilter = document.getElementById("sort-filter");
  dom.verifiedFilter = document.getElementById("verified-filter");
  dom.favoritesFilter = document.getElementById("favorites-filter");
  dom.favoritesCount = document.getElementById("favorites-count");

  dom.bookingsToolbar = document.getElementById("bookings-toolbar");
  dom.bookingSearchInput = document.getElementById("booking-search-input");
  dom.bookingStatusFilters = document.querySelectorAll("[data-status]");
  dom.bookingsList = document.getElementById("bookings-list");
  dom.bookingsEmpty = document.getElementById("bookings-empty");
  dom.bookingsEmptyDesc = document.getElementById("bookings-empty-desc");

  dom.profileModal = document.getElementById("profile-modal");
  dom.profileCategory = document.getElementById("profile-category");
  dom.profileModalTitle = document.getElementById("profile-modal-title");
  dom.profileModalBody = document.getElementById("profile-modal-body");

  dom.bookingModal = document.getElementById("booking-modal");
  dom.bookingModalTitle = document.getElementById("booking-modal-title");
  dom.bookingProviderBanner = document.getElementById("booking-provider-banner");
  dom.bookingForm = document.getElementById("booking-form");
  dom.bookingName = document.getElementById("booking-name");
  dom.bookingPhone = document.getElementById("booking-phone");
  dom.bookingArea = document.getElementById("booking-area");
  dom.bookingDate = document.getElementById("booking-date");
  dom.bookingSlot = document.getElementById("booking-slot");
  dom.slotAvailabilityHint = document.getElementById("slot-availability-hint");
  dom.bookingNotes = document.getElementById("booking-notes");
  dom.notesCounter = document.getElementById("notes-counter");
  dom.bookingEstimateValue = document.getElementById("booking-estimate-value");
  dom.bookingSubmitBtn = document.getElementById("booking-submit-btn");
  dom.formSummaryError = document.getElementById("form-summary-error");
  dom.bookingSuccess = document.getElementById("booking-success");
  dom.bookingSuccessTitle = document.getElementById("booking-success-title");
  dom.bookingSuccessSummary = document.getElementById("booking-success-summary");
  dom.copyRefBtn = document.getElementById("copy-ref-btn");
  dom.viewBookingsAfterSubmit = document.getElementById("view-bookings-after-submit");

  dom.reviewModal = document.getElementById("review-modal");
  dom.reviewProviderLine = document.getElementById("review-provider-line");
  dom.reviewForm = document.getElementById("review-form");
  dom.starPicker = document.getElementById("star-rating-picker");
  dom.reviewComment = document.getElementById("review-comment");
  dom.errorReviewComment = document.getElementById("error-review-comment");

  dom.toastContainer = document.getElementById("toast-container");
  dom.srAnnouncer = document.getElementById("sr-announcer");
}

/* ==========================================================================
   Preferences & Storage Helpers
   ========================================================================== */
function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadPersistedData() {
  state.bookings = safeReadJSON(STORAGE_KEYS.bookings, []);
  state.favorites = safeReadJSON(STORAGE_KEYS.favorites, []);
  state.reviews = safeReadJSON(STORAGE_KEYS.reviews, []);
  updateFavoritesCount();
}

function saveBookingsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(state.bookings));
  } catch {
    // Ignore storage quota errors
  }
}

function loadPreferences() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const savedLang = localStorage.getItem(STORAGE_KEYS.lang);

  if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
  if (savedLang === "ur" || savedLang === "en") state.lang = savedLang;

  applyTheme();
  applyLanguage();
}

function applyTheme() {
  dom.html.setAttribute("data-theme", state.theme);
  dom.themeToggle.setAttribute("aria-pressed", String(state.theme === "dark"));
}

function applyLanguage() {
  const dict = TRANSLATIONS[state.lang];
  dom.html.setAttribute("lang", state.lang);
  dom.html.setAttribute("dir", state.lang === "ur" ? "rtl" : "ltr");
  dom.langLabel.textContent = state.lang === "en" ? "اردو" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (typeof dict[key] === "string") el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (typeof dict[key] === "string") el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (typeof dict[key] === "string") el.setAttribute("placeholder", dict[key]);
  });

  if (dom.areaFilter.options.length > 0) dom.areaFilter.options[0].textContent = dict.allAreas;
  if (dom.serviceFilter.options.length > 0) dom.serviceFilter.options[0].textContent = dict.allServices;

  renderServiceCatalog();
  populateServiceFilter();
  renderProviders();
  renderBookings();
}

/* ==========================================================================
   Official Sahulat Data Pack Loaders (providers.json + availability CSV)
   ========================================================================== */
function normalizeProvider(raw) {
  const areasRaw = Array.isArray(raw.areas)
    ? raw.areas
    : String(raw.areas_served || "")
        .split(";")
        .map((a) => a.trim())
        .filter(Boolean);

  return {
    id: raw.provider_id || raw.id,
    name: raw.provider_name || raw.name,
    serviceId: raw.service_id || "",
    category: raw.category,
    service: raw.service_name || raw.service,
    areas: areasRaw,
    rating: Number(raw.rating_avg ?? raw.rating ?? 4.0),
    experienceYears: Number(raw.years_experience ?? raw.experienceYears ?? 1),
    verified: Boolean(raw.verified),
    joinedDate: raw.joined_date || "",
    priceMin: Number(raw.min_price_pkr ?? raw.priceMin ?? 0),
    priceMax: Number(raw.max_price_pkr ?? raw.priceMax ?? 0),
    completedBookings: Number(raw.completed_bookings || 0),
    reviewsCount: Number(raw.reviews_count || 0),
  };
}

async function loadDataPack() {
  // Load from providers.json over HTTP, or directly from data.js in front-end JS (works over file:// too)
  let rawProviders = Array.isArray(window.SAHULAT_PROVIDERS) ? window.SAHULAT_PROVIDERS : [];
  const enrichedById = new Map(rawProviders.map((p) => [p.provider_id, p]));

  if (window.location.protocol !== "file:") {
    try {
      const response = await fetch("./providers.json");
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          rawProviders = data.map((p) => {
            const extra = enrichedById.get(p.provider_id);
            return extra ? { ...extra, ...p } : p;
          });
        }
      }
    } catch {
      // Keep front-end JS dataset loaded from data.js
    }
  }

  state.providers = rawProviders.map(normalizeProvider);
  state.services = Array.isArray(window.SAHULAT_SERVICES) ? window.SAHULAT_SERVICES : [];
  state.catalogReviews = Array.isArray(window.SAHULAT_PUBLIC_REVIEWS) ? window.SAHULAT_PUBLIC_REVIEWS : [];
  renderServiceCatalog();
  loadAvailabilityFromJS();
  updateCatalogMetrics();
  populateAreaFilter();
  populateServiceFilter();
  renderProviders();
}

function loadAvailabilityFromJS() {
  const source = window.SAHULAT_AVAILABILITY;
  if (!source || typeof source !== "object") return;

  const map = new Map();
  Object.entries(source).forEach(([providerId, datesObj]) => {
    const dateMap = new Map();
    Object.entries(datesObj).forEach(([date, slots]) => {
      if (Array.isArray(slots)) dateMap.set(date, slots);
    });
    map.set(providerId, dateMap);
  });
  state.availabilityMap = map;
}

function renderServiceCatalog() {
  if (!dom.serviceCatalogGrid) return;
  const dict = TRANSLATIONS[state.lang];
  const services = state.services;
  dom.serviceCatalogGrid.innerHTML = services
    .map((service) => {
      const displayName = dict.serviceNames?.[service.serviceName] || service.serviceName;
      const displayCategory = dict.serviceCategories?.[service.category] || service.category;
      return `
        <button type="button" class="service-catalog-card" data-catalog-service="${escapeHtml(service.serviceName)}" data-category="${escapeHtml(service.category)}" aria-label="${escapeHtml(displayName)}, PKR ${formatNumber(service.minPricePkr)} to ${formatNumber(service.maxPricePkr)}">
          <div class="service-catalog-head">
            <span class="service-catalog-category">${escapeHtml(displayCategory)}</span>
            <span class="service-catalog-arrow" aria-hidden="true">→</span>
          </div>
          <span class="service-catalog-name">${escapeHtml(displayName)}</span>
          <span class="service-catalog-price">PKR ${formatNumber(service.minPricePkr)} – ${formatNumber(service.maxPricePkr)}</span>
        </button>
      `;
    })
    .join("");
}

function updateCatalogMetrics() {
  const areas = new Set();
  const services = new Set();
  const categoryCounts = new Map();

  state.providers.forEach((p) => {
    p.areas.forEach((a) => areas.add(a));
    services.add(p.service);
    categoryCounts.set(p.category, (categoryCounts.get(p.category) || 0) + 1);
  });

  dom.statProvidersValue.textContent = formatNumber(state.providers.length);
  dom.statAreasValue.textContent = formatNumber(areas.size);
  dom.statServicesValue.textContent = formatNumber(state.services.length || services.size);
  if (dom.statReviewsValue) {
    const totalReviews = window.SAHULAT_DATA_SUMMARY?.sourceRows?.reviews || state.catalogReviews.length;
    dom.statReviewsValue.textContent = formatNumber(totalReviews);
  }

  document.querySelectorAll("[data-cat-count]").forEach((el) => {
    const cat = el.getAttribute("data-cat-count");
    el.textContent = String(categoryCounts.get(cat) || 0);
  });
}

function populateAreaFilter() {
  const dict = TRANSLATIONS[state.lang];
  const uniqueAreas = new Set();
  state.providers.forEach((p) => p.areas.forEach((a) => uniqueAreas.add(a)));

  const sortedAreas = Array.from(uniqueAreas).sort((a, b) => a.localeCompare(b));
  dom.areaFilter.innerHTML = `<option value="All">${escapeHtml(dict.allAreas)}</option>`;
  sortedAreas.forEach((area) => {
    const opt = document.createElement("option");
    opt.value = area;
    opt.textContent = area;
    dom.areaFilter.appendChild(opt);
  });
}

function populateServiceFilter() {
  const dict = TRANSLATIONS[state.lang];
  const services = new Set();
  state.providers.forEach((p) => {
    if (state.filters.category === "All" || p.category === state.filters.category) {
      services.add(p.service);
    }
  });

  state.services.forEach((service) => services.add(service.serviceName));
  const sorted = Array.from(services).sort((a, b) => a.localeCompare(b));
  const previous = state.filters.service;
  dom.serviceFilter.innerHTML = `<option value="All">${escapeHtml(dict.allServices)}</option>`;
  sorted.forEach((service) => {
    const opt = document.createElement("option");
    opt.value = service;
    opt.textContent = dict.serviceNames?.[service] || service;
    dom.serviceFilter.appendChild(opt);
  });

  if (sorted.includes(previous)) {
    dom.serviceFilter.value = previous;
  } else {
    state.filters.service = "All";
    dom.serviceFilter.value = "All";
  }
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function bindEvents() {
  dom.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = dom.mainNav.classList.toggle("is-open");
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  dom.mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", (e) => {
    if (
      dom.mainNav.classList.contains("is-open") &&
      !dom.mainNav.contains(e.target) &&
      !dom.mobileMenuBtn.contains(e.target)
    ) {
      closeMobileNav();
    }
  });

  dom.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "ur" : "en";
    localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    applyLanguage();
    announce(state.lang === "ur" ? "Language switched to Urdu" : "Language switched to English");
  });

  dom.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    applyTheme();
  });

  dom.heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.filters.search = dom.heroSearchInput.value.trim();
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
    document.getElementById("providers").scrollIntoView({ behavior: "smooth" });
  });

  dom.heroSearchInput.addEventListener("input", () => {
    state.filters.search = dom.heroSearchInput.value.trim();
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.quickTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      const term = tag.getAttribute("data-search") || "";
      dom.heroSearchInput.value = term;
      state.filters.search = term;
      state.filters.category = "All";
      state.visibleLimit = PAGE_SIZE;
      syncCategoryUI("All");
      populateServiceFilter();
      renderProviders();
      document.getElementById("providers").scrollIntoView({ behavior: "smooth" });
    });
  });

  if (dom.serviceCatalogGrid) {
    dom.serviceCatalogGrid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-catalog-service]");
      if (!card) return;
      state.filters.category = card.getAttribute("data-category") || "All";
      state.filters.service = card.getAttribute("data-catalog-service") || "All";
      state.visibleLimit = PAGE_SIZE;
      syncCategoryUI(state.filters.category);
      populateServiceFilter();
      dom.serviceFilter.value = state.filters.service;
      renderProviders();
      document.getElementById("providers").scrollIntoView({ behavior: "smooth" });
    });
  }

  dom.categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.getAttribute("data-category") || "All";
      state.filters.category = category;
      state.visibleLimit = PAGE_SIZE;
      syncCategoryUI(category);
      populateServiceFilter();
      renderProviders();
      document.getElementById("providers").scrollIntoView({ behavior: "smooth" });
    });
  });

  dom.filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const category = pill.getAttribute("data-filter-category") || "All";
      state.filters.category = category;
      state.visibleLimit = PAGE_SIZE;
      syncCategoryUI(category);
      populateServiceFilter();
      renderProviders();
    });
  });

  dom.serviceFilter.addEventListener("change", () => {
    state.filters.service = dom.serviceFilter.value;
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.areaFilter.addEventListener("change", () => {
    state.filters.area = dom.areaFilter.value;
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.sortFilter.addEventListener("change", () => {
    state.filters.sortBy = dom.sortFilter.value;
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.verifiedFilter.addEventListener("change", () => {
    state.filters.verifiedOnly = dom.verifiedFilter.checked;
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.favoritesFilter.addEventListener("change", () => {
    state.filters.favoritesOnly = dom.favoritesFilter.checked;
    state.visibleLimit = PAGE_SIZE;
    renderProviders();
  });

  dom.loadMoreBtn.addEventListener("click", () => {
    state.visibleLimit += PAGE_SIZE;
    renderProviders();
  });

  dom.resetFiltersBtn.addEventListener("click", resetFilters);
  dom.emptyResetBtn.addEventListener("click", resetFilters);

  dom.providersGrid.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    const providerId = actionBtn.getAttribute("data-provider-id");
    const provider = state.providers.find((p) => p.id === providerId);
    if (!provider) return;

    const action = actionBtn.getAttribute("data-action");
    if (action === "view-profile") {
      openProfileModal(provider, actionBtn);
    } else if (action === "book-now") {
      openBookingModal(provider, actionBtn);
    } else if (action === "toggle-fav") {
      toggleFavorite(provider.id);
    }
  });

  dom.bookingStatusFilters.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.bookingStatusFilter = chip.getAttribute("data-status") || "All";
      dom.bookingStatusFilters.forEach((c) => c.classList.toggle("is-active", c === chip));
      renderBookings();
    });
  });

  dom.bookingSearchInput.addEventListener("input", () => {
    state.bookingSearch = dom.bookingSearchInput.value.trim().toLowerCase();
    renderBookings();
  });

  dom.bookingsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-booking-action]");
    if (!btn) return;
    const bookingId = btn.getAttribute("data-booking-id");
    const action = btn.getAttribute("data-booking-action");
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const dict = TRANSLATIONS[state.lang];

    if (action === "delete") {
      state.bookings = state.bookings.filter((b) => b.id !== bookingId);
      saveBookingsToStorage();
      renderBookings();
      showToast(dict.toastBookingDeleted);
    } else if (action === "reschedule") {
      const provider = state.providers.find((p) => p.id === booking.providerId);
      if (provider) openBookingModal(provider, btn, { editBooking: booking });
    } else if (action === "rebook") {
      const provider = state.providers.find((p) => p.id === booking.providerId);
      if (provider) openBookingModal(provider, btn, { prefillBooking: booking });
    } else if (action === "rate") {
      openReviewModal(booking, btn);
    } else if (action === "copy") {
      copyTextToClipboard(booking.id, dict.toastRefCopied(booking.id));
    } else if (VALID_STATUSES.includes(action)) {
      state.bookings = state.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: action } : b
      );
      saveBookingsToStorage();
      renderBookings();
      const statusLabel = dict[`status${action}`] || action;
      showToast(dict.toastStatusUpdated(booking.id, statusLabel));
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(document.getElementById(btn.getAttribute("data-close-modal")));
    });
  });

  [dom.profileModal, dom.bookingModal, dom.reviewModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.activeModal) {
        closeModal(state.activeModal);
      } else if (dom.mainNav.classList.contains("is-open")) {
        closeMobileNav();
        dom.mobileMenuBtn.focus();
      }
      return;
    }

    if (e.key === "Tab" && state.activeModal) {
      trapModalFocus(e, state.activeModal);
    }
  });

  dom.bookingDate.addEventListener("change", () => {
    updateAvailableSlots();
    validateField("date");
  });

  dom.bookingNotes.addEventListener("input", () => {
    dom.notesCounter.textContent = `${dom.bookingNotes.value.length} / 300`;
    validateField("notes");
  });

  ["name", "phone", "area", "slot"].forEach((fieldName) => {
    const inputEl = getBookingFieldElement(fieldName);
    const eventName = inputEl.tagName === "SELECT" ? "change" : "blur";
    inputEl.addEventListener(eventName, () => validateField(fieldName));
  });

  dom.bookingForm.addEventListener("submit", handleBookingSubmit);

  dom.copyRefBtn.addEventListener("click", () => {
    if (state.lastSubmittedRef) {
      copyTextToClipboard(
        state.lastSubmittedRef,
        TRANSLATIONS[state.lang].toastRefCopied(state.lastSubmittedRef)
      );
    }
  });

  dom.viewBookingsAfterSubmit.addEventListener("click", () => {
    closeModal(dom.bookingModal);
    document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
  });

  dom.starPicker.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-star]");
    if (!btn) return;
    state.selectedStars = Number(btn.getAttribute("data-star"));
    updateStarPickerUI();
  });

  dom.reviewForm.addEventListener("submit", handleReviewSubmit);
}

function closeMobileNav() {
  dom.mainNav.classList.remove("is-open");
  dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
}

function syncCategoryUI(category) {
  dom.filterPills.forEach((pill) => {
    pill.classList.toggle("is-active", pill.getAttribute("data-filter-category") === category);
  });
  dom.categoryCards.forEach((card) => {
    card.classList.toggle("is-active", card.getAttribute("data-category") === category);
  });
}

function resetFilters() {
  state.filters = {
    category: "All",
    service: "All",
    area: "All",
    search: "",
    verifiedOnly: false,
    favoritesOnly: false,
    sortBy: "rating",
  };
  state.visibleLimit = PAGE_SIZE;
  dom.heroSearchInput.value = "";
  dom.areaFilter.value = "All";
  dom.sortFilter.value = "rating";
  dom.verifiedFilter.checked = false;
  dom.favoritesFilter.checked = false;
  syncCategoryUI("All");
  populateServiceFilter();
  renderProviders();
}

/* ==========================================================================
   Favorites & Dynamic Provider Ratings
   ========================================================================== */
function toggleFavorite(providerId) {
  const dict = TRANSLATIONS[state.lang];
  const exists = state.favorites.includes(providerId);
  state.favorites = exists
    ? state.favorites.filter((id) => id !== providerId)
    : [...state.favorites, providerId];

  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
  updateFavoritesCount();
  renderProviders();
  showToast(exists ? dict.toastFavRemoved : dict.toastFavAdded);
}

function updateFavoritesCount() {
  dom.favoritesCount.textContent = String(state.favorites.length);
}

function getProviderStats(provider) {
  const userReviews = state.reviews.filter((r) => r.providerId === provider.id);
  // Combine catalog average (weighted smoothly as 10 baseline) with local user reviews if any
  const baselineWeight = 10;
  const rating =
    userReviews.length > 0
      ? (provider.rating * baselineWeight + userReviews.reduce((acc, r) => acc + r.rating, 0)) /
        (baselineWeight + userReviews.length)
      : provider.rating;

  return {
    rating,
    userReviews,
  };
}

/* ==========================================================================
   Provider Filtering, Sorting & Rendering (with Pagination for 180 items)
   ========================================================================== */
function getFilteredProviders() {
  const query = state.filters.search.toLowerCase();
  const filtered = state.providers.filter((provider) => {
    if (state.filters.category !== "All" && provider.category !== state.filters.category) return false;
    if (state.filters.service !== "All" && provider.service !== state.filters.service) return false;
    if (state.filters.area !== "All" && !provider.areas.includes(state.filters.area)) return false;
    if (state.filters.verifiedOnly && !provider.verified) return false;
    if (state.filters.favoritesOnly && !state.favorites.includes(provider.id)) return false;

    if (query) {
      const haystack = [
        provider.id,
        provider.name,
        provider.service,
        provider.category,
        ...provider.areas,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    const statsA = getProviderStats(a);
    const statsB = getProviderStats(b);
    switch (state.filters.sortBy) {
      case "experience":
        return b.experienceYears - a.experienceYears || statsB.rating - statsA.rating;
      case "priceAsc":
        return a.priceMin - b.priceMin || statsB.rating - statsA.rating;
      case "newest":
        return b.joinedDate.localeCompare(a.joinedDate);
      case "rating":
      default:
        return statsB.rating - statsA.rating || b.experienceYears - a.experienceYears;
    }
  });
}

function renderProviders() {
  const dict = TRANSLATIONS[state.lang];
  const filtered = getFilteredProviders();
  const visible = filtered.slice(0, state.visibleLimit);
  const remaining = filtered.length - visible.length;

  const hasActiveFilter =
    state.filters.category !== "All" ||
    state.filters.service !== "All" ||
    state.filters.area !== "All" ||
    state.filters.search !== "" ||
    state.filters.verifiedOnly ||
    state.filters.favoritesOnly;

  dom.resetFiltersBtn.classList.toggle("hidden", !hasActiveFilter);
  dom.providersCount.textContent = dict.showingCount(
    visible.length,
    filtered.length,
    state.providers.length
  );

  dom.loadMoreWrap.classList.toggle("hidden", remaining <= 0);
  if (remaining > 0) {
    dom.loadMoreBtn.textContent = dict.loadMoreLabel(remaining);
  }

  if (filtered.length === 0 && state.providers.length > 0) {
    dom.providersGrid.innerHTML = "";
    dom.providersEmpty.classList.remove("hidden");
    return;
  }

  dom.providersEmpty.classList.add("hidden");
  dom.providersGrid.innerHTML = visible
    .map((provider, index) => {
      const initials = getInitials(provider.name);
      const avatarTone = index % 2 === 1 ? "avatar-blue" : "";
      const visibleAreas = provider.areas.slice(0, 3);
      const extraAreas = provider.areas.length - visibleAreas.length;
      const isFav = state.favorites.includes(provider.id);
      const stats = getProviderStats(provider);

      return `
        <article class="provider-card">
          <div>
            <div class="provider-top">
              <div class="provider-avatar ${avatarTone}" aria-hidden="true">${escapeHtml(initials)}</div>
              <div class="provider-head-info">
                <div class="provider-name-row">
                  <h3 class="provider-name">${escapeHtml(provider.name)}</h3>
                  ${
                    provider.verified
                      ? `<span class="verified-badge">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                          ${escapeHtml(dict.verifiedBadge)}
                        </span>`
                      : ""
                  }
                </div>
                <p class="provider-service">${escapeHtml(dict.serviceNames?.[provider.service] || provider.service)}</p>
              </div>
              <button
                type="button"
                class="btn-fav ${isFav ? "is-saved" : ""}"
                data-action="toggle-fav"
                data-provider-id="${escapeHtml(provider.id)}"
                aria-pressed="${isFav}"
                aria-label="${escapeHtml(isFav ? dict.removeFavLabel : dict.saveFavLabel)}"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            <div class="provider-meta" style="margin-top: 16px;">
              <span class="rating-pill" aria-label="Rating ${stats.rating.toFixed(2)} out of 5">
                <svg class="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                ${stats.rating.toFixed(2)}
                <span class="reviews-count">· ${provider.experienceYears} ${escapeHtml(dict.yearsSuffix)}</span>
              </span>
              <span class="price-text">PKR ${formatNumber(provider.priceMin)} – ${formatNumber(provider.priceMax)}</span>
            </div>

            <div class="areas-list" style="margin-top: 16px;" aria-label="${escapeHtml(dict.areasServedLabel)}">
              ${visibleAreas.map((area) => `<span class="area-chip">${escapeHtml(area)}</span>`).join("")}
              ${extraAreas > 0 ? `<span class="area-chip">+${extraAreas}</span>` : ""}
            </div>
          </div>

          <div class="provider-actions">
            <button type="button" class="btn btn-outline-blue btn-sm" data-action="view-profile" data-provider-id="${escapeHtml(provider.id)}">
              ${escapeHtml(dict.viewProfile)}
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="book-now" data-provider-id="${escapeHtml(provider.id)}">
              ${escapeHtml(dict.bookNow)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Provider Profile Modal (with Live Availability Schedule)
   ========================================================================== */
function openProfileModal(provider, triggerEl) {
  const dict = TRANSLATIONS[state.lang];
  state.selectedProvider = provider;
  state.lastFocusedElement = triggerEl || document.activeElement;

  const stats = getProviderStats(provider);
  const initials = getInitials(provider.name);
  const availDateMap = state.availabilityMap.get(provider.id);

  dom.profileCategory.textContent = `${provider.category} · ${provider.id}`;
  dom.profileModalTitle.textContent = provider.name;

  let availabilityMarkup = `<p style="font-size: 14px; color: var(--text-muted);">${escapeHtml(dict.noScheduleData)}</p>`;
  if (availDateMap && availDateMap.size > 0) {
    const sortedDates = Array.from(availDateMap.keys()).sort();
    availabilityMarkup = `
      <div class="availability-chips">
        ${sortedDates
          .slice(0, 4)
          .map((date) => {
            const slots = availDateMap.get(date) || [];
            return `
              <div class="availability-day-row">
                <span class="availability-day-label">${escapeHtml(date)}</span>
                ${slots.map((s) => `<span class="area-chip">${escapeHtml(formatSlotLabel(s))}</span>`).join("")}
              </div>`;
          })
          .join("")}
      </div>`;
  }

  const catalogReviews = state.catalogReviews.filter((review) => review.providerId === provider.id);
  const visibleReviews = [...catalogReviews, ...stats.userReviews]
    .sort((a, b) => String(b.reviewedAt || b.createdAt || "").localeCompare(String(a.reviewedAt || a.createdAt || "")))
    .slice(0, 3);
  const reviewsSection =
    visibleReviews.length > 0
      ? `
        <div class="profile-section">
          <div class="profile-section-label">${escapeHtml(dict.recentReviewsLabel)}</div>
          <div class="reviews-list">
            ${visibleReviews
              .map(
                (rev) => `
                <div class="review-item">
                  <div class="review-item-head">
                    <span>${escapeHtml(rev.customerName || dict.anonymousReviewer)}${rev.area ? ` (${escapeHtml(rev.area)})` : ""}</span>
                    <span class="star-icon">${"★".repeat(rev.rating)}</span>
                  </div>
                  <p>${escapeHtml(rev.comment)}</p>
                  ${rev.reviewedAt ? `<small style="color: var(--text-muted); font-size: 12px;">${escapeHtml(rev.reviewedAt)}</small>` : ""}
                </div>`
              )
              .join("")}
          </div>
        </div>
      `
      : "";

  dom.profileModalBody.innerHTML = `
    <div class="profile-header-card">
      <div class="provider-avatar profile-avatar-lg" aria-hidden="true">${escapeHtml(initials)}</div>
      <div>
        <div class="provider-name-row">
          <strong style="font-size: 18px;">${escapeHtml(provider.service)}</strong>
          ${
            provider.verified
              ? `<span class="verified-badge">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  ${escapeHtml(dict.verifiedBadge)}
                </span>`
              : ""
          }
        </div>
        <p style="font-size: 14px; color: var(--text-muted); margin-top: 4px;">
          ${stats.rating.toFixed(2)} ★${provider.completedBookings ? ` · ${provider.completedBookings} ${escapeHtml(dict.completedJobsWord)}` : ""} · ${escapeHtml(dict.joinedLabel)}: ${escapeHtml(provider.joinedDate)}
        </p>
      </div>
    </div>

    <div class="profile-stats-grid">
      <div class="profile-stat-box">
        <span class="profile-stat-label">${escapeHtml(dict.experienceLabel)}</span>
        <span class="profile-stat-value">${provider.experienceYears} ${escapeHtml(dict.yearsSuffix)}</span>
      </div>
      <div class="profile-stat-box">
        <span class="profile-stat-label">${escapeHtml(dict.priceLabel)}</span>
        <span class="profile-stat-value">PKR ${formatNumber(provider.priceMin)}–${formatNumber(provider.priceMax)}</span>
      </div>
      <div class="profile-stat-box">
        <span class="profile-stat-label">${escapeHtml(dict.providerIdLabel)}</span>
        <span class="profile-stat-value">${escapeHtml(provider.id)} (${escapeHtml(provider.serviceId)})</span>
      </div>
    </div>

    <div class="profile-section">
      <div class="profile-section-label">${escapeHtml(dict.areasServedLabel)}</div>
      <div class="areas-list">
        ${provider.areas.map((area) => `<span class="area-chip">${escapeHtml(area)}</span>`).join("")}
      </div>
    </div>

    <div class="profile-section">
      <div class="profile-section-label">${escapeHtml(dict.availabilityLabel)}</div>
      ${availabilityMarkup}
    </div>

    ${reviewsSection}

    <div class="modal-actions">
      <button type="button" class="btn btn-outline-blue" id="profile-close-action">${escapeHtml(dict.cancelBtn)}</button>
      <button type="button" class="btn btn-primary" id="profile-book-action">${escapeHtml(dict.bookNow)}</button>
    </div>
  `;

  document.getElementById("profile-close-action").addEventListener("click", () => closeModal(dom.profileModal));
  document.getElementById("profile-book-action").addEventListener("click", () => {
    const savedTrigger = state.lastFocusedElement;
    closeModal(dom.profileModal, false);
    openBookingModal(provider, savedTrigger);
  });

  openModal(dom.profileModal);
}

/* ==========================================================================
   Booking Form Modal (Create, Reschedule & Rebook) + Real Slot Availability
   ========================================================================== */
function openBookingModal(provider, triggerEl, options = {}) {
  const dict = TRANSLATIONS[state.lang];
  const { editBooking = null, prefillBooking = null } = options;

  state.selectedProvider = provider;
  state.editingBookingId = editBooking ? editBooking.id : null;
  state.lastFocusedElement = triggerEl || document.activeElement;

  dom.bookingForm.reset();
  dom.bookingForm.classList.remove("hidden");
  dom.bookingSuccess.classList.add("hidden");
  dom.formSummaryError.classList.add("hidden");
  clearAllFieldErrors();
  setMinBookingDate();

  dom.bookingModalTitle.textContent = editBooking ? dict.rescheduleTitle : dict.bookingTitle;
  dom.bookingSubmitBtn.textContent = editBooking ? dict.saveChangesBtn : dict.confirmBookingBtn;

  dom.bookingProviderBanner.innerHTML = `
    <div>
      <strong>${escapeHtml(provider.name)}</strong>
      <div style="font-size: 13px; color: var(--sahulat-blue); font-weight: 600;">${escapeHtml(provider.service)} · ${escapeHtml(provider.id)}</div>
    </div>
    <span class="price-text">PKR ${formatNumber(provider.priceMin)} – ${formatNumber(provider.priceMax)}</span>
  `;

  dom.bookingArea.innerHTML = `<option value="">${escapeHtml(dict.selectAreaOption)}</option>`;
  provider.areas.forEach((area) => {
    const option = document.createElement("option");
    option.value = area;
    option.textContent = area;
    dom.bookingArea.appendChild(option);
  });

  const source = editBooking || prefillBooking;
  if (source) {
    dom.bookingName.value = source.customerName || "";
    dom.bookingPhone.value = source.phone || "";
    if (provider.areas.includes(source.area)) {
      dom.bookingArea.value = source.area;
    }
    if (editBooking) {
      dom.bookingDate.value = source.date || getLocalTodayISO();
      dom.bookingNotes.value = source.notes || "";
    }
  } else if (state.filters.area !== "All" && provider.areas.includes(state.filters.area)) {
    dom.bookingArea.value = state.filters.area;
  }

  updateAvailableSlots(editBooking ? editBooking.slot : "");
  dom.notesCounter.textContent = `${dom.bookingNotes.value.length} / 300`;
  updateBookingEstimate();

  openModal(dom.bookingModal);
  dom.bookingName.focus();
}

function updateAvailableSlots(preferredSlotValue = "") {
  const dict = TRANSLATIONS[state.lang];
  const provider = state.selectedProvider;
  const dateVal = dom.bookingDate.value;
  if (!provider) return;

  const dateMap = state.availabilityMap.get(provider.id);
  const scheduledSlots = dateMap && dateVal ? dateMap.get(dateVal) : null;
  const hasSchedule = Array.isArray(scheduledSlots) && scheduledSlots.length > 0;
  const slotsToUse = hasSchedule ? scheduledSlots : DEFAULT_SLOTS;

  dom.bookingSlot.innerHTML = `<option value="">${escapeHtml(dict.selectSlotOption)}</option>`;
  slotsToUse.forEach((rawSlot) => {
    const opt = document.createElement("option");
    const label = formatSlotLabel(rawSlot);
    opt.value = label;
    opt.textContent = label;
    dom.bookingSlot.appendChild(opt);
  });

  if (preferredSlotValue && Array.from(dom.bookingSlot.options).some((o) => o.value === preferredSlotValue)) {
    dom.bookingSlot.value = preferredSlotValue;
  }

  dom.slotAvailabilityHint.textContent = hasSchedule
    ? dict.slotsFromSchedule(scheduledSlots.length, dateVal)
    : dict.noAvailabilityListed;
}

function formatSlotLabel(slot) {
  if (!/^\d{2}:\d{2}$/.test(slot)) return slot;
  const [hStr, mStr] = slot.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${mStr} ${suffix}`;
}

function updateBookingEstimate() {
  const provider = state.selectedProvider;
  if (!provider) return;
  dom.bookingEstimateValue.textContent = `PKR ${formatNumber(provider.priceMin)} – ${formatNumber(provider.priceMax)}`;
}

function setMinBookingDate() {
  const today = getLocalTodayISO();
  dom.bookingDate.setAttribute("min", today);
  if (!dom.bookingDate.value) dom.bookingDate.value = today;
}

function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getBookingFieldElement(fieldName) {
  const map = {
    name: dom.bookingName,
    phone: dom.bookingPhone,
    area: dom.bookingArea,
    date: dom.bookingDate,
    slot: dom.bookingSlot,
    notes: dom.bookingNotes,
  };
  return map[fieldName];
}

function setFieldError(fieldName, message) {
  const inputEl = getBookingFieldElement(fieldName);
  const errorEl = document.getElementById(`error-${fieldName}`);
  if (message) {
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
    return false;
  }
  inputEl.classList.remove("is-invalid");
  inputEl.removeAttribute("aria-invalid");
  errorEl.textContent = "";
  return true;
}

function clearAllFieldErrors() {
  ["name", "phone", "area", "date", "slot", "notes"].forEach((name) => setFieldError(name, ""));
}

function validateField(fieldName) {
  const dict = TRANSLATIONS[state.lang];
  const value = getBookingFieldElement(fieldName).value.trim();

  switch (fieldName) {
    case "name": {
      if (value.length < 2) return setFieldError("name", dict.errNameRequired);
      if (!/^[\p{L}\s.'-]+$/u.test(value)) return setFieldError("name", dict.errNameFormat);
      return setFieldError("name", "");
    }
    case "phone": {
      if (!value) return setFieldError("phone", dict.errPhoneRequired);
      const normalized = value.replace(/[\s-]/g, "");
      if (!/^(\+92|0)?3\d{9}$/.test(normalized) && !/^0\d{9,10}$/.test(normalized)) {
        return setFieldError("phone", dict.errPhoneFormat);
      }
      return setFieldError("phone", "");
    }
    case "area":
      return value ? setFieldError("area", "") : setFieldError("area", dict.errAreaRequired);
    case "date":
      if (!value) return setFieldError("date", dict.errDateRequired);
      if (value < getLocalTodayISO()) return setFieldError("date", dict.errDatePast);
      return setFieldError("date", "");
    case "slot":
      return value ? setFieldError("slot", "") : setFieldError("slot", dict.errSlotRequired);
    case "notes":
      return value.length >= 5 ? setFieldError("notes", "") : setFieldError("notes", dict.errNotesRequired);
    default:
      return true;
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const dict = TRANSLATIONS[state.lang];
  const fields = ["name", "phone", "area", "date", "slot", "notes"];
  const results = fields.map((name) => validateField(name));

  if (results.some((ok) => !ok)) {
    dom.formSummaryError.textContent = dict.errSummary;
    dom.formSummaryError.classList.remove("hidden");
    const firstInvalid = dom.bookingForm.querySelector(".is-invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  dom.formSummaryError.classList.add("hidden");
  const provider = state.selectedProvider;
  const priceRange = `PKR ${formatNumber(provider.priceMin)} – ${formatNumber(provider.priceMax)}`;

  let savedBooking;
  const isEditing = Boolean(state.editingBookingId);

  if (isEditing) {
    state.bookings = state.bookings.map((b) => {
      if (b.id !== state.editingBookingId) return b;
      savedBooking = {
        ...b,
        customerName: dom.bookingName.value.trim(),
        phone: dom.bookingPhone.value.trim(),
        area: dom.bookingArea.value,
        date: dom.bookingDate.value,
        slot: dom.bookingSlot.value,
        priceRange,
        notes: dom.bookingNotes.value.trim(),
      };
      return savedBooking;
    });
  } else {
    savedBooking = {
      id: `SHL-${Math.floor(1000 + Math.random() * 9000)}`,
      providerId: provider.id,
      providerName: provider.name,
      providerService: provider.service,
      priceRange,
      customerName: dom.bookingName.value.trim(),
      phone: dom.bookingPhone.value.trim(),
      area: dom.bookingArea.value,
      date: dom.bookingDate.value,
      slot: dom.bookingSlot.value,
      notes: dom.bookingNotes.value.trim(),
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    state.bookings.unshift(savedBooking);
  }

  state.highlightedBookingId = savedBooking.id;
  state.lastSubmittedRef = savedBooking.id;
  state.editingBookingId = null;
  saveBookingsToStorage();
  renderBookings();

  dom.bookingForm.classList.add("hidden");
  dom.bookingSuccess.classList.remove("hidden");
  dom.bookingSuccessTitle.textContent = isEditing ? dict.bookingUpdatedTitle : dict.bookingSuccessTitle;
  dom.bookingSuccessSummary.innerHTML = `
    <strong>${escapeHtml(savedBooking.id)}</strong> · ${escapeHtml(savedBooking.providerName)} (${escapeHtml(savedBooking.providerService)})<br />
    ${escapeHtml(savedBooking.area)} · ${escapeHtml(savedBooking.date)} · ${escapeHtml(savedBooking.slot)}<br />
    <span>${escapeHtml(savedBooking.priceRange)}</span>
  `;
}

/* ==========================================================================
   Review Modal (for Completed Bookings)
   ========================================================================== */
function openReviewModal(booking, triggerEl) {
  state.reviewBookingId = booking.id;
  state.selectedStars = 5;
  state.lastFocusedElement = triggerEl || document.activeElement;

  dom.reviewProviderLine.textContent = `${booking.providerName} · ${booking.providerService} (${booking.id})`;
  dom.reviewComment.value = "";
  dom.errorReviewComment.textContent = "";
  dom.reviewComment.classList.remove("is-invalid");
  updateStarPickerUI();

  openModal(dom.reviewModal);
  dom.reviewComment.focus();
}

function updateStarPickerUI() {
  dom.starPicker.querySelectorAll("[data-star]").forEach((btn) => {
    const val = Number(btn.getAttribute("data-star"));
    const selected = val <= state.selectedStars;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-pressed", String(val === state.selectedStars));
  });
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const dict = TRANSLATIONS[state.lang];
  const comment = dom.reviewComment.value.trim();

  if (comment.length < 4) {
    dom.reviewComment.classList.add("is-invalid");
    dom.errorReviewComment.textContent = dict.errReviewRequired;
    dom.reviewComment.focus();
    return;
  }

  const booking = state.bookings.find((b) => b.id === state.reviewBookingId);
  if (!booking) return;

  state.reviews.unshift({
    id: `REV-${Date.now()}`,
    bookingId: booking.id,
    providerId: booking.providerId,
    customerName: booking.customerName,
    rating: state.selectedStars,
    comment,
    createdAt: new Date().toISOString(),
  });
  try {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(state.reviews));
  } catch {
    // Ignore storage quota errors
  }

  state.bookings = state.bookings.map((b) =>
    b.id === booking.id ? { ...b, rated: true, userRating: state.selectedStars } : b
  );
  saveBookingsToStorage();

  closeModal(dom.reviewModal);
  renderProviders();
  renderBookings();
  showToast(dict.toastReviewSaved);
}

/* ==========================================================================
   My Bookings (frontend demo state)
   ========================================================================== */

function renderBookings() {
  const dict = TRANSLATIONS[state.lang];
  dom.navBookingsCount.textContent = String(state.bookings.length);
  dom.bookingsToolbar.classList.toggle("hidden", state.bookings.length === 0);

  const filtered = state.bookings.filter((b) => {
    if (state.bookingStatusFilter !== "All" && b.status !== state.bookingStatusFilter) return false;
    if (state.bookingSearch) {
      const hay = `${b.id} ${b.providerName} ${b.providerService} ${b.area} ${b.customerName} ${b.notes}`.toLowerCase();
      if (!hay.includes(state.bookingSearch)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    dom.bookingsList.innerHTML = "";
    dom.bookingsEmpty.classList.remove("hidden");
    dom.bookingsEmptyDesc.textContent =
      state.bookings.length > 0 ? dict.emptyBookingsFilteredDesc : dict.emptyBookingsDesc;
    return;
  }

  dom.bookingsEmpty.classList.add("hidden");
  dom.bookingsList.innerHTML = filtered
    .map((booking) => {
      const statusLabel = dict[`status${booking.status}`] || booking.status;
      const highlightClass = booking.id === state.highlightedBookingId ? "is-highlighted" : "";

      const actionButtons = [
        `<button type="button" class="btn btn-outline-blue btn-sm" data-booking-action="copy" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.copyAction)}</button>`,
      ];

      if (booking.status === "Pending") {
        actionButtons.push(
          `<button type="button" class="btn btn-outline-blue btn-sm" data-booking-action="Confirmed" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.confirmAction)}</button>`
        );
      }

      if (booking.status === "Pending" || booking.status === "Confirmed") {
        actionButtons.push(
          `<button type="button" class="btn btn-outline-blue btn-sm" data-booking-action="reschedule" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.rescheduleAction)}</button>`,
          `<button type="button" class="btn btn-primary btn-sm" data-booking-action="Completed" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.completeAction)}</button>`,
          `<button type="button" class="btn btn-outline-danger btn-sm" data-booking-action="Cancelled" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.cancelAction)}</button>`
        );
      } else {
        if (booking.status === "Completed" && !booking.rated) {
          actionButtons.push(
            `<button type="button" class="btn btn-primary btn-sm" data-booking-action="rate" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.rateAction)}</button>`
          );
        }
        actionButtons.push(
          `<button type="button" class="btn btn-outline-blue btn-sm" data-booking-action="rebook" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.rebookAction)}</button>`,
          `<button type="button" class="btn btn-outline-danger btn-sm" data-booking-action="delete" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(dict.deleteAction)}</button>`
        );
      }

      return `
        <article class="booking-card ${highlightClass}">
          <div class="booking-main">
            <div class="booking-top-row">
              <span class="booking-ref">${escapeHtml(booking.id)}</span>
              <h3 class="booking-provider-name">${escapeHtml(booking.providerName)}</h3>
              <span style="color: var(--sahulat-blue); font-size: 14px; font-weight: 600;">${escapeHtml(booking.providerService)}</span>
              ${
                booking.rated
                  ? `<span class="verified-badge">${escapeHtml(dict.ratedBadge)} ${booking.userRating}★</span>`
                  : ""
              }
            </div>
            <p class="booking-details-line">
              ${escapeHtml(booking.customerName)} (${escapeHtml(booking.phone)}) ·
              <strong>${escapeHtml(booking.area)}</strong> ·
              ${escapeHtml(booking.date)} · ${escapeHtml(booking.slot)}
              ${booking.priceRange ? ` · <strong>${escapeHtml(booking.priceRange)}</strong>` : ""}
              
            </p>
            <p class="booking-notes-line">${escapeHtml(booking.notes)}</p>
          </div>

          <div class="booking-right">
            <span class="status-chip status-chip-${escapeHtml(booking.status)}">${escapeHtml(statusLabel)}</span>
            <div class="booking-card-actions">${actionButtons.join("")}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Modal Focus Trap, Toast & Utilities
   ========================================================================== */
function openModal(modalEl) {
  state.activeModal = modalEl;
  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  dom.landmarks.forEach((el) => {
    if (el) el.setAttribute("aria-hidden", "true");
  });
  const closeBtn = modalEl.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modalEl, restoreFocus = true) {
  if (!modalEl) return;
  modalEl.classList.add("hidden");
  state.activeModal = null;
  document.body.style.overflow = "";
  dom.landmarks.forEach((el) => {
    if (el) el.removeAttribute("aria-hidden");
  });
  if (restoreFocus && state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function trapModalFocus(event, modalEl) {
  const focusable = Array.from(
    modalEl.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.closest(".hidden") && el.offsetParent !== null);

  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function showToast(message) {
  dom.toastContainer.innerHTML = "";
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
  `;
  toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
  dom.toastContainer.appendChild(toast);
  announce(message);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 3500);
}

function announce(message) {
  dom.srAnnouncer.textContent = "";
  requestAnimationFrame(() => {
    dom.srAnnouncer.textContent = message;
  });
}

async function copyTextToClipboard(text, toastMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(toastMessage);
  } catch {
    showToast(text);
  }
}

function getInitials(name) {
  return name
    .replace(/^(Dr\.|Qari)\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function formatNumber(num) {
  return Number(num).toLocaleString("en-PK");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

