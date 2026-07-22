// ============================================================
//  e-Purohita — Multi-language translations
//  Load on every page: <script src="translations.js"></script>
//
//  Two dictionaries:
//    UI: static text (buttons, labels, headings) — used with t(key)
//    DATA: dynamic text from database (ceremony names, locations,
//          categories, etc.) — used with td(englishText)
// ============================================================

const TRANSLATIONS = {
  en: {
    // ========== Navigation & Common ==========
    ceremonies: "Ceremonies",
    purohits: "Purohits",
    how_it_works: "How it works",
    purohit_login: "Purohit login",
    sign_in: "Sign in",
    sign_up: "Sign up",
    logout: "Sign out",
    home: "Home",
    book_a_purohit: "Book a purohit",
    all_purohits: "All purohits",
    browse_ceremonies: "Browse ceremonies",
    register: "Register",
    submit: "Submit",
    cancel: "Cancel",
    close: "Close",
    back: "Back",
    loading: "Loading…",
    search: "Search",
    filter: "Filter",
    no_results: "No results found",

    // ========== Home Page ==========
    hero_eyebrow: "Vedic ceremonies, arranged with care",
    hero_title_1: "The right purohit,",
    hero_title_2: "for the right",
    hero_title_3: "muhurta.",
    hero_lede: "Tell us the ceremony and your dates. We match a purohit fluent in your tradition and language, check the auspicious timing, and send the samagri list — so you can be present for the occasion, not the logistics.",
    hero_im_purohit: "I'm a purohit →",
    trust_verified: "verified purohits",
    trust_sampradaya: "sampradayas covered",
    trust_ceremonies: "ceremonies performed",

    // Home: What we arrange
    what_we_arrange: "What we arrange",
    ceremonies_life_threshold: "Ceremonies for every threshold of life",
    ceremonies_desc: "From a newborn's first name to a housewarming to the rites for ancestors — matched to your family's tradition, in Kannada, Telugu, Tamil, Hindi or Sanskrit.",

    // Home: How it works
    four_steps: "Four steps",
    from_enquiry_to_fire: "From enquiry to the sacred fire",
    step1_title: "Tell us the occasion",
    step1_desc: "Pick a ceremony and share the dates you have in mind, along with your language and tradition.",
    step2_title: "We match & check muhurta",
    step2_desc: "We find an available purohit fluent in your sampradaya and confirm the auspicious timing for your dates.",
    step3_title: "Confirm details",
    step3_desc: "The purohit shares the samagri list and the puja vidhi, and agrees the arrival time with you.",
    step4_title: "They arrive prepared",
    step4_desc: "Your purohit comes ready to begin. You focus on the family and the moment.",

    // Home: For purohits
    for_purohits: "For purohits",
    keep_days_free: "Keep the days you're free.",
    block_days_away: "Block the days you're away.",
    purohit_intro: "Your availability is a panchanga you control. Tap a morning or evening slot to block it, or tap the date to block the whole day. Bookings appear in brass and can't be double-booked — so families only ever see the timings you can actually take.",
    register_as_purohit: "Register as a purohit",

    // Home: Join CTA
    bring_vidhi: "Bring your vidhi to more families",
    join_desc: "Set your own timings, choose the ceremonies you perform, and let us handle the enquiries, scheduling and reminders. You keep every rupee of your dakshina.",

    // Home: Legend
    open_slot: "Open — families can request this slot",
    blocked_slot: "Blocked — you've marked yourself unavailable",
    booked_slot: "Booked — a confirmed ceremony",
    free_slots_month: "Free slots this month",
    confirmed_ceremonies: "Confirmed ceremonies",

    // ========== Services Page ==========
    services_eyebrow: "The ceremonies we arrange",
    services_title: "Rites for every threshold of life",
    services_desc: "Each ceremony is performed to the vidhi of your tradition, by a purohit fluent in your language. Timings are set to muhurta, and every booking comes with a samagri list so nothing is missed on the day.",
    filter_all: "All",
    filter_home: "Home & property",
    filter_milestone: "Milestones",
    filter_puja: "Devotional pujas",
    filter_homa: "Homas",
    filter_ancestral: "Ancestral rites",
    duration: "Duration",
    when: "When",
    price_from: "from",
    find_purohit: "Find a purohit →",
    not_sure: "Not sure which?",
    tell_occasion: "Tell us the occasion, we'll guide the rest",
    tell_occasion_desc: "Whether it's a new home, a newborn, or a remembrance, we'll help you choose the right ceremony and the right muhurta for your family.",

    // ========== Purohits Page ==========
    purohits_eyebrow: "Verified & hand-selected",
    meet_purohits: "Meet our purohits",
    purohits_desc: "Every purohit here is personally verified for their vidhi, lineage and experience. Filter by the language you'd like the ceremony performed in.",
    language_filter: "Language",
    verified_purohit: "Verified purohit",
    years: "years",
    ceremonies_count: "ceremonies",
    languages_count: "languages",
    reviews: "reviews",
    new_purohit: "New purohit",
    view_profile: "View profile & availability",
    no_purohits: "No purohits for that language yet — try another, or contact us and we'll arrange one.",

    // ========== Profile Page ==========
    back_to_purohits: "← Our purohits",
    about: "About",
    specialises_in: "Specialises in",
    select_slot_book: "Select an open morning or evening slot to request a booking.",
    fill_details: "Fill in your details below.",
    your_name: "Your name",
    phone_whatsapp: "Phone / WhatsApp number",
    select_ceremony: "Select a ceremony…",
    ceremony_address: "Address where the ceremony will be held (optional)",
    ceremony_notes: "Anything the purohit should know (optional)",
    request_booking: "Request booking",
    booking_selected: "Selected:",
    signin_to_book: "You need to sign in to book. Go to sign in page?",
    open: "Open",
    unavailable: "Unavailable",
    booked: "Booked",

    // Sign-in modal
    modal_signin_title: "Sign in to book",
    modal_signin_desc: "You need to sign in as a family to request a booking with this purohit.",
    modal_selected_lbl: "Selected slot",
    create_account: "Create an account",
    booking_coming_soon: "You're signed in! The full booking flow will be enabled soon.",

    // ========== Registration/Login ==========
    // Family register
    family_register_title: "Sign up for e-Purohita",
    family_register_desc: "Create an account to book a purohit for your ceremonies.",
    family_full_name: "Full name",
    family_email: "Email address",
    family_password: "Password",
    family_confirm_password: "Confirm password",
    family_phone: "Phone number (10 digits)",
    family_signup_btn: "Create account",
    family_have_account: "Already have an account?",
    family_login_link: "Sign in here",

    // Family login
    family_login_title: "Sign in to e-Purohita",
    family_login_desc: "Sign in to view purohits and book ceremonies.",
    family_signin_btn: "Sign in",
    family_no_account: "Don't have an account?",
    family_register_link: "Register here",

    // Purohit register
    purohit_register_title: "Apply as a Purohit",
    purohit_register_desc: "Fill in your details. We'll review your application and contact you within 2 days.",
    purohit_email: "Email address",
    purohit_full_name: "Full name",
    purohit_phone: "Phone number (10 digits)",
    purohit_location: "Location / City",
    purohit_languages: "Languages you perform in",
    purohit_experience: "Years of experience",
    purohit_bio: "Tell us about yourself and your training",
    purohit_ceremonies: "Ceremonies you can perform",
    purohit_select_all: "Select all",
    purohit_select_none: "Select none",
    purohit_apply_btn: "Submit application",
    purohit_apply_success: "✓ Application submitted! We'll contact you soon.",

    // Errors
    err_invalid_phone: "Phone number must be 10 digits",
    err_email_required: "Email is required",
    err_password_required: "Password is required",
    err_name_required: "Name is required",
    err_phone_required: "Phone number is required",
    err_invalid_email: "Please enter a valid email address",
    err_password_mismatch: "Passwords do not match",
    err_select_ceremony: "Please select at least one ceremony",
    err_email_already_applied: "An application with this email already exists. If you've already applied, we'll be in touch soon.",
    err_email_already_registered: "This email is already registered. Try signing in instead.",
    err_password_too_short: "Password must be at least 6 characters long",
    err_invalid_credentials: "Wrong email or password. Please try again.",
    err_email_not_confirmed: "Please confirm your email address first",
    err_login_failed: "Sign in failed. Please try again.",
    err_signup_failed: "We couldn't create your account. Please try again.",
    err_network: "Network error. Please check your connection and try again.",
    err_too_many_attempts: "Too many attempts. Please wait a few minutes and try again.",
    err_invalid_data: "Some fields have invalid data. Please review and try again.",
    purohit_apply_error: "We couldn't submit your application. Please try again.",
    signup_success: "✓ Account created! Redirecting to sign in…",
    forgot_password: "Forgot password?",

    // Admin
    admin_title: "Admin Dashboard",
    admin_password_prompt: "Admin password",
    admin_signin: "Sign in",
    admin_invalid_password: "Invalid password",
    admin_applications: "Purohit Applications",
    admin_families: "Registered Families",
    admin_pending: "Pending Applications",
    admin_families_title: "Registered Families",
    admin_approve: "Approve",
    admin_reject: "Reject",
    admin_no_applications: "No pending applications",
    admin_no_families: "No registered families yet",
    admin_email: "Email",
    admin_phone: "Phone",
    admin_location: "Location",
    admin_languages: "Languages",
    admin_experience: "Experience",
    admin_ceremonies_field: "Ceremonies",
    admin_language: "Language",
    admin_registered: "Registered",
    admin_logout: "Logout",
    admin_approve_purohit: "Approve Purohit",
    admin_approve_desc: "Enter an email and password for this purohit to use when they sign in.",
    admin_temp_password: "Temporary password",
    admin_create_approve: "Create and approve",
    admin_share_credentials: "Share these credentials:",

    // Footer
    footer_desc: "Connecting families with verified purohits for authentic Vedic ceremonies across Karnataka and beyond.",
    footer_ceremonies: "Ceremonies",
    footer_company: "Company",
    footer_get_touch: "Get in touch",
    footer_about: "About us",
    footer_our_purohits: "Our purohits",
    footer_contact: "Contact",
    footer_blog: "Blog",
    footer_rights: "All rights reserved.",
    footer_made: "Made with reverence · Terms · Privacy",
  },

  kn: {
    // ========== Navigation & Common ==========
    ceremonies: "ಕರ್ಮಗಳು",
    purohits: "ಪುರೋಹಿತರು",
    how_it_works: "ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    purohit_login: "ಪುರೋಹಿತ ಪ್ರವೇಶ",
    sign_in: "ಪ್ರವೇಶಿಸಿ",
    sign_up: "ನೋಂದಾಯಿಸಿ",
    logout: "ನಿರ್ಗಮಿಸಿ",
    home: "ಮುಖಪುಟ",
    book_a_purohit: "ಪುರೋಹಿತರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    all_purohits: "ಎಲ್ಲಾ ಪುರೋಹಿತರು",
    browse_ceremonies: "ಕರ್ಮಗಳನ್ನು ನೋಡಿ",
    register: "ನೋಂದಾಯಿಸಿ",
    submit: "ಸಲ್ಲಿಸಿ",
    cancel: "ರದ್ದುಪಡಿಸಿ",
    close: "ಮುಚ್ಚಿ",
    back: "ಹಿಂದೆ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
    search: "ಹುಡುಕಿ",
    filter: "ಸೋಸಿ",
    no_results: "ಫಲಿತಾಂಶಗಳಿಲ್ಲ",

    // ========== Home Page ==========
    hero_eyebrow: "ಶ್ರದ್ಧೆಯಿಂದ ನಿರ್ವಹಿಸಲಾದ ವೈದಿಕ ಕರ್ಮಗಳು",
    hero_title_1: "ಸೂಕ್ತ ಪುರೋಹಿತರು,",
    hero_title_2: "ಶುಭ",
    hero_title_3: "ಮುಹೂರ್ತಕ್ಕಾಗಿ.",
    hero_lede: "ನಿಮ್ಮ ಕರ್ಮ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ತಿಳಿಸಿ. ನಿಮ್ಮ ಸಂಪ್ರದಾಯ ಮತ್ತು ಭಾಷೆಯಲ್ಲಿ ನಿಪುಣರಾದ ಪುರೋಹಿತರನ್ನು ನಾವು ಹೊಂದಿಸಿಕೊಡುತ್ತೇವೆ, ಶುಭ ಮುಹೂರ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ ಸಾಮಗ್ರಿಗಳ ಪಟ್ಟಿಯನ್ನು ಕಳುಹಿಸುತ್ತೇವೆ — ಇದರಿಂದ ನೀವು ವ್ಯವಸ್ಥೆಗಳ ಬಗ್ಗೆ ಚಿಂತಿಸದೆ ಕಾರ್ಯದಲ್ಲಿ ತೊಡಗಬಹುದು.",
    hero_im_purohit: "ನಾನೊಬ್ಬ ಪುರೋಹಿತ →",
    trust_verified: "ಪರಿಶೀಲಿತ ಪುರೋಹಿತರು",
    trust_sampradaya: "ಸಂಪ್ರದಾಯಗಳು",
    trust_ceremonies: "ನೆರವೇರಿಸಿದ ಕರ್ಮಗಳು",

    // Home: What we arrange
    what_we_arrange: "ನಾವು ಏನನ್ನು ವ್ಯವಸ್ಥೆಗೊಳಿಸುತ್ತೇವೆ",
    ceremonies_life_threshold: "ಜೀವನದ ಪ್ರತಿ ಘಟ್ಟಕ್ಕೂ ಕರ್ಮಗಳು",
    ceremonies_desc: "ನವಜಾತ ಶಿಶುವಿನ ನಾಮಕರಣದಿಂದ ಗೃಹಪ್ರವೇಶ, ಪಿತೃಕರ್ಮಗಳವರೆಗೆ — ಕನ್ನಡ, ತೆಲುಗು, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ಸಂಸ್ಕೃತದಲ್ಲಿ, ನಿಮ್ಮ ಕುಟುಂಬದ ಸಂಪ್ರದಾಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ.",

    // Home: How it works
    four_steps: "ನಾಲ್ಕು ಹಂತಗಳು",
    from_enquiry_to_fire: "ವಿಚಾರಣೆಯಿಂದ ಪವಿತ್ರ ಹೋಮದವರೆಗೆ",
    step1_title: "ಸಂದರ್ಭವನ್ನು ತಿಳಿಸಿ",
    step1_desc: "ಒಂದು ಕರ್ಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ನಿಮ್ಮ ದಿನಾಂಕಗಳು, ಭಾಷೆ ಮತ್ತು ಸಂಪ್ರದಾಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
    step2_title: "ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಮುಹೂರ್ತ ನಿರ್ಣಯ",
    step2_desc: "ನಿಮ್ಮ ಸಂಪ್ರದಾಯದಲ್ಲಿ ನಿಪುಣರಾದ ಪುರೋಹಿತರನ್ನು ಹುಡುಕಿ, ನಿಮ್ಮ ದಿನಾಂಕಗಳಿಗೆ ಶುಭ ಮುಹೂರ್ತವನ್ನು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.",
    step3_title: "ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸಿ",
    step3_desc: "ಪುರೋಹಿತರು ಸಾಮಗ್ರಿಗಳ ಪಟ್ಟಿ ಮತ್ತು ಪೂಜಾ ವಿಧಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ, ಆಗಮಿಸುವ ಸಮಯವನ್ನು ಒಪ್ಪಿಕೊಳ್ಳುತ್ತಾರೆ.",
    step4_title: "ಸಿದ್ಧರಾಗಿ ಆಗಮಿಸುತ್ತಾರೆ",
    step4_desc: "ನಿಮ್ಮ ಪುರೋಹಿತರು ಸಂಪೂರ್ಣ ಸಿದ್ಧತೆಯೊಂದಿಗೆ ಬರುತ್ತಾರೆ. ನೀವು ಕುಟುಂಬ ಮತ್ತು ಕ್ಷಣದ ಮೇಲೆ ಗಮನ ನೀಡಿ.",

    // Home: For purohits
    for_purohits: "ಪುರೋಹಿತರಿಗಾಗಿ",
    keep_days_free: "ಬಿಡುವಿನ ದಿನಗಳನ್ನು ತೆರೆದಿಡಿ.",
    block_days_away: "ದೂರವಿರುವ ದಿನಗಳನ್ನು ನಿರ್ಬಂಧಿಸಿ.",
    purohit_intro: "ನಿಮ್ಮ ಲಭ್ಯತೆ ಒಂದು ಪಂಚಾಂಗ — ನೀವೇ ನಿಯಂತ್ರಿಸುತ್ತೀರಿ. ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಸ್ಲಾಟ್ ಅನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ನಿರ್ಬಂಧಿಸಿ, ಅಥವಾ ಇಡೀ ದಿನವನ್ನು ನಿರ್ಬಂಧಿಸಲು ದಿನಾಂಕವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ. ಬುಕ್ಕಿಂಗ್‌ಗಳು ಹಿತ್ತಾಳೆ ಬಣ್ಣದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ ಮತ್ತು ಎರಡು ಬಾರಿ ಬುಕ್ ಆಗುವುದಿಲ್ಲ — ಕುಟುಂಬಗಳಿಗೆ ನೀವು ನಿಜವಾಗಿ ಸ್ವೀಕರಿಸಬಹುದಾದ ಸಮಯಗಳು ಮಾತ್ರ ಕಾಣಿಸುತ್ತವೆ.",
    register_as_purohit: "ಪುರೋಹಿತರಾಗಿ ನೋಂದಾಯಿಸಿ",

    // Home: Join CTA
    bring_vidhi: "ಹೆಚ್ಚಿನ ಕುಟುಂಬಗಳಿಗೆ ನಿಮ್ಮ ವಿಧಿಗಳನ್ನು ತಲುಪಿಸಿ",
    join_desc: "ನಿಮ್ಮ ಸಮಯವನ್ನು ನೀವೇ ನಿರ್ಧರಿಸಿ, ನೀವು ನೆರವೇರಿಸುವ ಕರ್ಮಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ. ವಿಚಾರಣೆ, ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಜ್ಞಾಪನೆಗಳನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ. ದಕ್ಷಿಣೆಯ ಪ್ರತಿ ರೂಪಾಯಿ ನಿಮ್ಮದಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ.",

    // Home: Legend
    open_slot: "ಲಭ್ಯ — ಕುಟುಂಬಗಳು ಈ ಸ್ಲಾಟ್ ಅನ್ನು ವಿನಂತಿಸಬಹುದು",
    blocked_slot: "ನಿರ್ಬಂಧಿತ — ನೀವು ಲಭ್ಯವಿಲ್ಲ ಎಂದು ಗುರುತಿಸಿದ್ದೀರಿ",
    booked_slot: "ಬುಕ್ ಆಗಿದೆ — ಖಚಿತಪಡಿಸಿದ ಕರ್ಮ",
    free_slots_month: "ಈ ತಿಂಗಳಿನ ಲಭ್ಯ ಸ್ಲಾಟ್‌ಗಳು",
    confirmed_ceremonies: "ಖಚಿತಪಡಿಸಿದ ಕರ್ಮಗಳು",

    // ========== Services Page ==========
    services_eyebrow: "ನಾವು ವ್ಯವಸ್ಥೆಗೊಳಿಸುವ ಕರ್ಮಗಳು",
    services_title: "ಜೀವನದ ಪ್ರತಿ ಘಟ್ಟಕ್ಕೂ ಕರ್ಮಗಳು",
    services_desc: "ಪ್ರತಿ ಕರ್ಮವನ್ನೂ ನಿಮ್ಮ ಸಂಪ್ರದಾಯದ ವಿಧಿಯಂತೆ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ನಿಪುಣರಾದ ಪುರೋಹಿತರಿಂದ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ. ಸಮಯಗಳನ್ನು ಮುಹೂರ್ತಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನಿಗದಿಪಡಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬುಕ್ಕಿಂಗ್‌ನೊಂದಿಗೆ ಸಾಮಗ್ರಿಗಳ ಪಟ್ಟಿ ಬರುತ್ತದೆ, ಇದರಿಂದ ಆ ದಿನ ಏನೂ ತಪ್ಪಿಹೋಗುವುದಿಲ್ಲ.",
    filter_all: "ಎಲ್ಲಾ",
    filter_home: "ಗೃಹ ಮತ್ತು ಆಸ್ತಿ",
    filter_milestone: "ಮಹತ್ವದ ಘಟ್ಟಗಳು",
    filter_puja: "ಪೂಜೆಗಳು",
    filter_homa: "ಹೋಮಗಳು",
    filter_ancestral: "ಪಿತೃಕರ್ಮಗಳು",
    duration: "ಅವಧಿ",
    when: "ಯಾವಾಗ",
    price_from: "ರಿಂದ",
    find_purohit: "ಪುರೋಹಿತರನ್ನು ಹುಡುಕಿ →",
    not_sure: "ಯಾವುದನ್ನೆಂದು ಖಚಿತವಿಲ್ಲವೆ?",
    tell_occasion: "ಸಂದರ್ಭವನ್ನು ತಿಳಿಸಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತೇವೆ",
    tell_occasion_desc: "ಹೊಸ ಮನೆ, ನವಜಾತ ಶಿಶು, ಅಥವಾ ಸ್ಮರಣಾರ್ಥ ಕರ್ಮವಾಗಿರಲಿ — ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸೂಕ್ತವಾದ ಕರ್ಮ ಮತ್ತು ಮುಹೂರ್ತವನ್ನು ಆಯ್ಕೆಮಾಡಲು ನಾವು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",

    // ========== Purohits Page ==========
    purohits_eyebrow: "ಪರಿಶೀಲಿತ ಮತ್ತು ಕೈಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿದ",
    meet_purohits: "ನಮ್ಮ ಪುರೋಹಿತರನ್ನು ಭೇಟಿಯಾಗಿ",
    purohits_desc: "ಇಲ್ಲಿನ ಪ್ರತಿ ಪುರೋಹಿತರೂ ಅವರ ವಿಧಿ, ಪರಂಪರೆ ಮತ್ತು ಅನುಭವಕ್ಕಾಗಿ ವೈಯಕ್ತಿಕವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿದ್ದಾರೆ. ಕರ್ಮವನ್ನು ನೀವು ಬಯಸುವ ಭಾಷೆಯ ಆಧಾರದ ಮೇಲೆ ಸೋಸಿ.",
    language_filter: "ಭಾಷೆ",
    verified_purohit: "ಪರಿಶೀಲಿತ ಪುರೋಹಿತ",
    years: "ವರ್ಷಗಳು",
    ceremonies_count: "ಕರ್ಮಗಳು",
    languages_count: "ಭಾಷೆಗಳು",
    reviews: "ವಿಮರ್ಶೆಗಳು",
    new_purohit: "ಹೊಸ ಪುರೋಹಿತ",
    view_profile: "ಪ್ರೊಫೈಲ್ ಮತ್ತು ಲಭ್ಯತೆ ವೀಕ್ಷಿಸಿ",
    no_purohits: "ಆ ಭಾಷೆಯಲ್ಲಿ ಪುರೋಹಿತರು ಇಲ್ಲ — ಇನ್ನೊಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",

    // ========== Profile Page ==========
    back_to_purohits: "← ನಮ್ಮ ಪುರೋಹಿತರು",
    about: "ಪರಿಚಯ",
    specialises_in: "ಪರಿಣತಿ",
    select_slot_book: "ಬುಕ್ಕಿಂಗ್ ವಿನಂತಿಸಲು ಒಂದು ಲಭ್ಯ ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಸ್ಲಾಟ್ ಆಯ್ಕೆಮಾಡಿ.",
    fill_details: "ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ಭರ್ತಿಮಾಡಿ.",
    your_name: "ನಿಮ್ಮ ಹೆಸರು",
    phone_whatsapp: "ದೂರವಾಣಿ / ವಾಟ್ಸ್‌ಆಪ್ ಸಂಖ್ಯೆ",
    select_ceremony: "ಒಂದು ಕರ್ಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ…",
    ceremony_address: "ಕರ್ಮ ನೆರವೇರಿಸುವ ವಿಳಾಸ (ಐಚ್ಛಿಕ)",
    ceremony_notes: "ಪುರೋಹಿತರಿಗೆ ತಿಳಿಸಬೇಕಾದ ಯಾವುದೇ ವಿಷಯ (ಐಚ್ಛಿಕ)",
    request_booking: "ಬುಕ್ಕಿಂಗ್ ವಿನಂತಿಸಿ",
    booking_selected: "ಆಯ್ಕೆ ಮಾಡಿದ್ದು:",
    signin_to_book: "ಬುಕ್ ಮಾಡಲು ನೀವು ಪ್ರವೇಶಿಸಬೇಕು. ಪ್ರವೇಶ ಪುಟಕ್ಕೆ ಹೋಗಬೇಕೆ?",
    open: "ಲಭ್ಯ",
    unavailable: "ಲಭ್ಯವಿಲ್ಲ",
    booked: "ಬುಕ್ ಆಗಿದೆ",

    // ========== Registration/Login ==========
    // Sign-in modal
    modal_signin_title: "ಬುಕ್ ಮಾಡಲು ಪ್ರವೇಶಿಸಿ",
    modal_signin_desc: "ಈ ಪುರೋಹಿತರೊಂದಿಗೆ ಬುಕ್ಕಿಂಗ್ ವಿನಂತಿಸಲು ನೀವು ಕುಟುಂಬ ಸದಸ್ಯರಾಗಿ ಪ್ರವೇಶಿಸಬೇಕು.",
    modal_selected_lbl: "ಆಯ್ಕೆ ಮಾಡಿದ ಸ್ಲಾಟ್",
    create_account: "ಖಾತೆ ರಚಿಸಿ",
    booking_coming_soon: "ನೀವು ಪ್ರವೇಶಿಸಿದ್ದೀರಿ! ಪೂರ್ಣ ಬುಕ್ಕಿಂಗ್ ಪ್ರಕ್ರಿಯೆ ಶೀಘ್ರವೇ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತದೆ.",

    family_register_title: "ಇ-ಪುರೋಹಿತಾಕ್ಕೆ ನೋಂದಾಯಿಸಿ",
    family_register_desc: "ನಿಮ್ಮ ಕರ್ಮಗಳಿಗಾಗಿ ಪುರೋಹಿತರನ್ನು ಬುಕ್ ಮಾಡಲು ಖಾತೆ ರಚಿಸಿ.",
    family_full_name: "ಪೂರ್ಣ ಹೆಸರು",
    family_email: "ಇಮೇಲ್ ವಿಳಾಸ",
    family_password: "ಗುಪ್ತಪದ",
    family_confirm_password: "ಗುಪ್ತಪದವನ್ನು ಖಚಿತಪಡಿಸಿ",
    family_phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ (10 ಅಂಕೆಗಳು)",
    family_signup_btn: "ಖಾತೆ ರಚಿಸಿ",
    family_have_account: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೆ?",
    family_login_link: "ಇಲ್ಲಿ ಪ್ರವೇಶಿಸಿ",

    family_login_title: "ಇ-ಪುರೋಹಿತಾಕ್ಕೆ ಪ್ರವೇಶಿಸಿ",
    family_login_desc: "ಪುರೋಹಿತರನ್ನು ವೀಕ್ಷಿಸಿ ಕರ್ಮಗಳನ್ನು ಬುಕ್ ಮಾಡಲು ಪ್ರವೇಶಿಸಿ.",
    family_signin_btn: "ಪ್ರವೇಶಿಸಿ",
    family_no_account: "ಖಾತೆ ಇಲ್ಲವೆ?",
    family_register_link: "ಇಲ್ಲಿ ನೋಂದಾಯಿಸಿ",

    purohit_register_title: "ಪುರೋಹಿತರಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    purohit_register_desc: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿಮಾಡಿ. ನಾವು ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ 2 ದಿನಗಳಲ್ಲಿ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
    purohit_email: "ಇಮೇಲ್ ವಿಳಾಸ",
    purohit_full_name: "ಪೂರ್ಣ ಹೆಸರು",
    purohit_phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ (10 ಅಂಕೆಗಳು)",
    purohit_location: "ಸ್ಥಳ / ನಗರ",
    purohit_languages: "ನೀವು ನೆರವೇರಿಸುವ ಭಾಷೆಗಳು",
    purohit_experience: "ಅನುಭವದ ವರ್ಷಗಳು",
    purohit_bio: "ನಿಮ್ಮ ಮತ್ತು ನಿಮ್ಮ ತರಬೇತಿಯ ಬಗ್ಗೆ ತಿಳಿಸಿ",
    purohit_ceremonies: "ನೀವು ನೆರವೇರಿಸಬಹುದಾದ ಕರ್ಮಗಳು",
    purohit_select_all: "ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ",
    purohit_select_none: "ಯಾವುದನ್ನೂ ಆಯ್ಕೆಮಾಡಬೇಡಿ",
    purohit_apply_btn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    purohit_apply_success: "✓ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! ನಾವು ಶೀಘ್ರವೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",

    err_invalid_phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ 10 ಅಂಕೆಗಳಾಗಿರಬೇಕು",
    err_email_required: "ಇಮೇಲ್ ಅಗತ್ಯವಿದೆ",
    err_password_required: "ಗುಪ್ತಪದ ಅಗತ್ಯವಿದೆ",
    err_name_required: "ಹೆಸರು ಅಗತ್ಯವಿದೆ",
    err_phone_required: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಅಗತ್ಯವಿದೆ",
    err_invalid_email: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
    err_password_mismatch: "ಗುಪ್ತಪದಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ",
    err_select_ceremony: "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಕರ್ಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    err_email_already_applied: "ಈ ಇಮೇಲ್ ಬಳಸಿ ಈಗಾಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನೀವು ಈಗಾಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದರೆ, ನಾವು ಶೀಘ್ರವೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
    err_email_already_registered: "ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ಬದಲಿಗೆ ಪ್ರವೇಶಿಸಲು ಪ್ರಯತ್ನಿಸಿ.",
    err_password_too_short: "ಗುಪ್ತಪದವು ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು",
    err_invalid_credentials: "ತಪ್ಪು ಇಮೇಲ್ ಅಥವಾ ಗುಪ್ತಪದ. ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    err_email_not_confirmed: "ದಯವಿಟ್ಟು ಮೊದಲು ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಖಚಿತಪಡಿಸಿ",
    err_login_failed: "ಪ್ರವೇಶ ವಿಫಲವಾಗಿದೆ. ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    err_signup_failed: "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    err_network: "ನೆಟ್‌ವರ್ಕ್ ದೋಷ. ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    err_too_many_attempts: "ಹಲವಾರು ಪ್ರಯತ್ನಗಳು. ಕೆಲವು ನಿಮಿಷ ಕಾಯ್ದು ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    err_invalid_data: "ಕೆಲವು ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಅಮಾನ್ಯ ಡೇಟಾ ಇದೆ. ಪರಿಶೀಲಿಸಿ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    purohit_apply_error: "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.",
    signup_success: "✓ ಖಾತೆಯನ್ನು ರಚಿಸಲಾಗಿದೆ! ಪ್ರವೇಶ ಪುಟಕ್ಕೆ ಮರುನಿರ್ದೇಶನ...",
    forgot_password: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",

    // Admin
    admin_title: "ನಿರ್ವಾಹಕ ಫಲಕ",
    admin_password_prompt: "ನಿರ್ವಾಹಕ ಗುಪ್ತಪದ",
    admin_signin: "ಪ್ರವೇಶಿಸಿ",
    admin_invalid_password: "ಅಮಾನ್ಯ ಗುಪ್ತಪದ",
    admin_applications: "ಪುರೋಹಿತ ಅರ್ಜಿಗಳು",
    admin_families: "ನೋಂದಾಯಿತ ಕುಟುಂಬಗಳು",
    admin_pending: "ಬಾಕಿ ಇರುವ ಅರ್ಜಿಗಳು",
    admin_families_title: "ನೋಂದಾಯಿತ ಕುಟುಂಬಗಳು",
    admin_approve: "ಅನುಮೋದಿಸಿ",
    admin_reject: "ತಿರಸ್ಕರಿಸಿ",
    admin_no_applications: "ಬಾಕಿ ಇರುವ ಅರ್ಜಿಗಳಿಲ್ಲ",
    admin_no_families: "ಇನ್ನೂ ಯಾವುದೇ ಕುಟುಂಬಗಳು ನೋಂದಾಯಿಸಿಲ್ಲ",
    admin_email: "ಇಮೇಲ್",
    admin_phone: "ದೂರವಾಣಿ",
    admin_location: "ಸ್ಥಳ",
    admin_languages: "ಭಾಷೆಗಳು",
    admin_experience: "ಅನುಭವ",
    admin_ceremonies_field: "ಕರ್ಮಗಳು",
    admin_language: "ಭಾಷೆ",
    admin_registered: "ನೋಂದಾಯಿಸಿದ ದಿನಾಂಕ",
    admin_logout: "ನಿರ್ಗಮಿಸಿ",
    admin_approve_purohit: "ಪುರೋಹಿತರನ್ನು ಅನುಮೋದಿಸಿ",
    admin_approve_desc: "ಈ ಪುರೋಹಿತರು ಪ್ರವೇಶಿಸಲು ಬಳಸುವ ಇಮೇಲ್ ಮತ್ತು ಗುಪ್ತಪದವನ್ನು ನಮೂದಿಸಿ.",
    admin_temp_password: "ತಾತ್ಕಾಲಿಕ ಗುಪ್ತಪದ",
    admin_create_approve: "ರಚಿಸಿ ಮತ್ತು ಅನುಮೋದಿಸಿ",
    admin_share_credentials: "ಈ ಪ್ರವೇಶ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ:",

    // Footer
    footer_desc: "ಕರ್ನಾಟಕ ಮತ್ತು ಇತರೆಡೆಯ ಪರಿಶೀಲಿತ ಪುರೋಹಿತರೊಂದಿಗೆ ಕುಟುಂಬಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಾ, ಪ್ರಾಮಾಣಿಕ ವೈದಿಕ ಕರ್ಮಗಳಿಗಾಗಿ.",
    footer_ceremonies: "ಕರ್ಮಗಳು",
    footer_company: "ಕಂಪನಿ",
    footer_get_touch: "ಸಂಪರ್ಕಿಸಿ",
    footer_about: "ನಮ್ಮ ಬಗ್ಗೆ",
    footer_our_purohits: "ನಮ್ಮ ಪುರೋಹಿತರು",
    footer_contact: "ಸಂಪರ್ಕ",
    footer_blog: "ಬ್ಲಾಗ್",
    footer_rights: "ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಿವೆ.",
    footer_made: "ಶ್ರದ್ಧೆಯಿಂದ ರಚಿಸಲಾಗಿದೆ · ನಿಯಮಗಳು · ಗೌಪ್ಯತೆ",
  }
};

// ============================================================
//  DATA TRANSLATIONS — for dynamic content from database
//  Key = the English version stored in DB, value = Kannada
// ============================================================
const DATA_TRANSLATIONS = {
  // Ceremony names
  "Griha Pravesha": "ಗೃಹಪ್ರವೇಶ",
  "Bhoomi Puja": "ಭೂಮಿ ಪೂಜೆ",
  "Vastu Shanti": "ವಾಸ್ತು ಶಾಂತಿ",
  "Namakarana": "ನಾಮಕರಣ",
  "Annaprashana": "ಅನ್ನಪ್ರಾಶನ",
  "Upanayana": "ಉಪನಯನ",
  "Vivaha · Kalyanam": "ವಿವಾಹ · ಕಲ್ಯಾಣ",
  "Vivaha": "ವಿವಾಹ",
  "Seemantham": "ಸೀಮಂತ",
  "Satyanarayana Puja": "ಸತ್ಯನಾರಾಯಣ ಪೂಜೆ",
  "Lakshmi Puja": "ಲಕ್ಷ್ಮೀ ಪೂಜೆ",
  "Ganapati Homa": "ಗಣಪತಿ ಹೋಮ",
  "Navagraha Homa": "ನವಗ್ರಹ ಹೋಮ",
  "Mrityunjaya Homa": "ಮೃತ್ಯುಂಜಯ ಹೋಮ",
  "Sudarshana Homa": "ಸುದರ್ಶನ ಹೋಮ",
  "Shraddha": "ಶ್ರಾದ್ಧ",
  "Tarpana": "ತರ್ಪಣ",

  // Ceremony descriptions (from DB)
  "Bless a new home with Vastu and Ganapati puja before the family moves in.":
    "ಕುಟುಂಬವು ಗೃಹ ಪ್ರವೇಶಿಸುವ ಮೊದಲು ವಾಸ್ತು ಮತ್ತು ಗಣಪತಿ ಪೂಜೆಯೊಂದಿಗೆ ಹೊಸ ಮನೆಯನ್ನು ಆಶೀರ್ವದಿಸಿ.",
  "Performed before construction begins, to seek the blessing of the earth and site deities.":
    "ನಿರ್ಮಾಣ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಭೂಮಿ ಮತ್ತು ಕ್ಷೇತ್ರ ದೇವತೆಗಳ ಆಶೀರ್ವಾದವನ್ನು ಬೇಡಿ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.",
  "Corrects and pacifies Vastu doshas in an existing home or workspace.":
    "ಇರುವ ಮನೆ ಅಥವಾ ಕಾರ್ಯಸ್ಥಳದಲ್ಲಿ ವಾಸ್ತು ದೋಷಗಳನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ ಮತ್ತು ಶಾಂತಗೊಳಿಸುತ್ತದೆ.",
  "The formal naming of a newborn, traditionally on the eleventh day.":
    "ನವಜಾತ ಶಿಶುವಿಗೆ ಸಂಪ್ರದಾಯಬದ್ಧವಾಗಿ ಹನ್ನೊಂದನೇ ದಿನದಂದು ಔಪಚಾರಿಕ ನಾಮಕರಣ.",
  "The first-rice ceremony marking the child's first solid food.":
    "ಮಗುವಿನ ಮೊದಲ ಘನ ಆಹಾರವನ್ನು ಸೂಚಿಸುವ ಮೊದಲ ಅನ್ನ ಸೇವನೆಯ ಕರ್ಮ.",
  "The sacred-thread initiation marking the start of Vedic study.":
    "ವೈದಿಕ ಅಧ್ಯಯನ ಪ್ರಾರಂಭವನ್ನು ಸೂಚಿಸುವ ಜನಿವಾರ ಧಾರಣೆಯ ಕರ್ಮ.",
  "The full wedding rites, from kanyadana through the saptapadi.":
    "ಕನ್ಯಾದಾನದಿಂದ ಸಪ್ತಪದಿಯವರೆಗಿನ ಸಂಪೂರ್ಣ ವಿವಾಹ ವಿಧಿಗಳು.",
  "The blessing of a mother-to-be for a safe delivery.":
    "ಸುರಕ್ಷಿತ ಪ್ರಸವಕ್ಕಾಗಿ ಗರ್ಭಿಣಿ ತಾಯಿಗೆ ಆಶೀರ್ವಾದ.",
  "A vow of gratitude to Lord Vishnu, offered on full-moon days or after good fortune.":
    "ಪೂರ್ಣಿಮೆಯ ದಿನಗಳಲ್ಲಿ ಅಥವಾ ಶುಭ ಫಲಗಳ ನಂತರ ಶ್ರೀ ವಿಷ್ಣುವಿಗೆ ಸಲ್ಲಿಸುವ ಕೃತಜ್ಞತಾ ವ್ರತ.",
  "Invokes the grace of Goddess Lakshmi for wealth and harmony.":
    "ಸಂಪತ್ತು ಮತ್ತು ಸಾಮರಸ್ಯಕ್ಕಾಗಿ ಶ್ರೀ ಲಕ್ಷ್ಮಿ ದೇವಿಯ ಕೃಪೆಯನ್ನು ಆಹ್ವಾನಿಸುತ್ತದೆ.",
  "Invoked first before any undertaking, to clear obstacles.":
    "ವಿಘ್ನಗಳನ್ನು ನಿವಾರಿಸಲು ಯಾವುದೇ ಕಾರ್ಯ ಪ್ರಾರಂಭಕ್ಕೂ ಮೊದಲು ಆಹ್ವಾನಿಸಲಾಗುತ್ತದೆ.",
  "Settles the influence of the nine planets in your horoscope.":
    "ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿನ ನವಗ್ರಹಗಳ ಪ್ರಭಾವವನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ.",
  "A homa for health, longevity and recovery, invoking Lord Shiva.":
    "ಆರೋಗ್ಯ, ದೀರ್ಘಾಯುಷ್ಯ ಮತ್ತು ಗುಣಮುಖತೆಗಾಗಿ ಶ್ರೀ ಶಿವನನ್ನು ಆಹ್ವಾನಿಸುವ ಹೋಮ.",
  "For protection and the removal of negative influences.":
    "ರಕ್ಷಣೆ ಮತ್ತು ನಕಾರಾತ್ಮಕ ಪ್ರಭಾವಗಳ ನಿವಾರಣೆಗಾಗಿ.",
  "Annual rites of remembrance and offering for an ancestor.":
    "ಪೂರ್ವಜರ ವಾರ್ಷಿಕ ಸ್ಮರಣಾರ್ಥ ಮತ್ತು ಸಮರ್ಪಣಾ ಕರ್ಮಗಳು.",
  "Water offerings to ancestors, on amavasya and during Pitru Paksha.":
    "ಅಮಾವಾಸ್ಯೆ ಮತ್ತು ಪಿತೃ ಪಕ್ಷದಲ್ಲಿ ಪೂರ್ವಜರಿಗೆ ಜಲ ತರ್ಪಣ.",

  // Timing labels
  "On a Vastu muhurta": "ವಾಸ್ತು ಮುಹೂರ್ತದಂದು",
  "Before foundation": "ಅಡಿಪಾಯದ ಮೊದಲು",
  "Any auspicious day": "ಯಾವುದೇ ಶುಭ ದಿನ",
  "11th day / muhurta": "11ನೇ ದಿನ / ಮುಹೂರ್ತ",
  "6th month": "6ನೇ ತಿಂಗಳು",
  "On a chosen muhurta": "ಆಯ್ದ ಮುಹೂರ್ತದಂದು",
  "Wedding muhurta": "ವಿವಾಹ ಮುಹೂರ್ತ",
  "7th / 9th month": "7ನೇ / 9ನೇ ತಿಂಗಳು",
  "Purnima / any day": "ಪೂರ್ಣಿಮೆ / ಯಾವುದೇ ದಿನ",
  "Fridays / Deepavali": "ಶುಕ್ರವಾರ / ದೀಪಾವಳಿ",
  "Per your chart": "ನಿಮ್ಮ ಜಾತಕದ ಆಧಾರದ ಮೇಲೆ",
  "On a chosen day": "ಆಯ್ದ ದಿನದಂದು",
  "Tithi of remembrance": "ಸ್ಮರಣೆಯ ತಿಥಿ",
  "Amavasya / Pitru Paksha": "ಅಮಾವಾಸ್ಯೆ / ಪಿತೃ ಪಕ್ಷ",

  // Categories
  "home": "ಗೃಹ ಮತ್ತು ಆಸ್ತಿ",
  "milestone": "ಮಹತ್ವದ ಘಟ್ಟಗಳು",
  "puja": "ಪೂಜೆಗಳು",
  "homa": "ಹೋಮಗಳು",
  "ancestral": "ಪಿತೃಕರ್ಮಗಳು",

  // Languages
  "Tamil": "ತಮಿಳು",
  "Kannada": "ಕನ್ನಡ",
  "Telugu": "ತೆಲುಗು",
  "Hindi": "ಹಿಂದಿ",
  "Sanskrit": "ಸಂಸ್ಕೃತ",

  // Locations
  "Jayanagar, Bengaluru": "ಜಯನಗರ, ಬೆಂಗಳೂರು",
  "Malleshwaram, Bengaluru": "ಮಲ್ಲೇಶ್ವರಂ, ಬೆಂಗಳೂರು",
  "Basavanagudi, Bengaluru": "ಬಸವನಗುಡಿ, ಬೆಂಗಳೂರು",
  "Rajajinagar, Bengaluru": "ರಾಜಾಜಿನಗರ, ಬೆಂಗಳೂರು",
  "HSR Layout, Bengaluru": "ಎಚ್‌ಎಸ್‌ಆರ್ ಬಡಾವಣೆ, ಬೆಂಗಳೂರು",
  "Whitefield, Bengaluru": "ವೈಟ್‌ಫೀಲ್ಡ್, ಬೆಂಗಳೂರು",
  "Bengaluru": "ಬೆಂಗಳೂರು",
  "Bengaluru, Karnataka": "ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ",

  // Honorifics
  "Vedamurthi": "ವೇದಮೂರ್ತಿ",
  "Ghanapathi": "ಘನಪಾಠಿ",
  "Purohit": "ಪುರೋಹಿತ",
  "Pandit": "ಪಂಡಿತ",

  // Specialization tags (common ones)
  "Smarta": "ಸ್ಮಾರ್ತ",
  "Madhwa": "ಮಾಧ್ವ",
  "Vaishnava": "ವೈಷ್ಣವ",
  "Iyer": "ಅಯ್ಯರ್",
  "Iyengar": "ಅಯ್ಯಂಗಾರ್",
  "Homas": "ಹೋಮಗಳು",
  "Vishnu Puja": "ವಿಷ್ಣು ಪೂಜೆ",
  "Shanti Homa": "ಶಾಂತಿ ಹೋಮ",
  "North-Indian Vivaha": "ಉತ್ತರ ಭಾರತೀಯ ವಿವಾಹ",
  "Vedic ceremonies": "ವೈದಿಕ ಕರ್ಮಗಳು",
  // Ceremony subtitles (used on home page cards)
  "Housewarming": "ಗೃಹಪ್ರವೇಶ ಸಂದರ್ಭ",
  "Vow of gratitude": "ಕೃತಜ್ಞತಾ ವ್ರತ",
  "Naming": "ನಾಮಕರಣ",
  "Marriage": "ವಿವಾಹ",
  "Beginnings": "ಶುಭಾರಂಭ",
  "Planetary peace": "ಗ್ರಹ ಶಾಂತಿ",
  "Sacred thread": "ಜನಿವಾರ ಧಾರಣೆ",
  "Ancestral rites": "ಪಿತೃಕರ್ಮ",
};

// ============================================================
//  HELPER FUNCTIONS
// ============================================================

// t(key) - translate a UI string by its key
function t(key, lang = null) {
  const currentLang = lang || (typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en');
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS.en && TRANSLATIONS.en[key]) ||
         key;
}

// td(text) - translate a dynamic data value (from database)
// If Kannada is selected and we have a translation, return it.
// Otherwise return the original English text.
function td(text, lang = null) {
  if (!text) return '';
  const currentLang = lang || (typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en');
  if (currentLang === 'en') return text;
  return DATA_TRANSLATIONS[text] || text;
}

// Get current language
function getCurrentLang() {
  return typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en';
}
