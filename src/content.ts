import * as ar from "./content.ar";
import { isAr } from "./i18n";
/**
 * Everything the portfolio says lives here, so updating it never means
 * touching the components.
 */

export const profile = {
  name: "Eyad Oraby",
  role: "Flutter Software Engineer · Apes Solutions",
  tagline: "I build mobile apps that make it to the App Store, and stay there.",
  summary:
    "Software engineer at Apes Solutions. I take Flutter apps from Figma to release on iOS and Android: architecture, API integration, payments, push notifications and the store submission at the end. I started out building Power BI and SAP dashboards, so data-heavy screens are home turf.",
  github: "https://github.com/EyadOraby",
  linkedin: "https://www.linkedin.com/in/eyad-oraby-30631b247/",
  /** Leave empty to hide the email button. */
  email: "eyadoraby99@gmail.com",
  location: "Giza, Egypt",
};

export type ProApp = {
  slug: string;
  name: string;
  category: string;
  year: number;
  summary: string;
  role?: string;
  stat?: { value: string; label: string };
  tags: string[];
  links: { label: string; href: string }[];
  shots: number;
  /** Background, ink and accent taken from the app's own branding. */
  colors: { bg: string; ink: string; accent: string };
  status: "Live" | "Retired";
  featured?: boolean;
};

export type Experience = {
  title: string;
  place: string;
  period: string;
  points: string[];
};

const store = (ios?: string, android?: string) => [
  ...(ios ? [{ label: "App Store", href: `https://apps.apple.com/eg/app/${ios}` }] : []),
  ...(android ? [{ label: "Google Play", href: `https://play.google.com/store/apps/details?id=${android}` }] : []),
];

/** Production apps shipped to the App Store and Google Play. Screens come from each store listing. */
export const proApps: ProApp[] = [
  {
    slug: "spark-entertainment",
    name: "Spark",
    category: "Booking & sports",
    year: 2025,
    summary:
      "Discover and book sports, adventures, wellness sessions and experiences. Venue, event and class listings, secure checkout and paid memberships.",
    stat: { value: "4.8★", label: "from 244 ratings on the App Store" },
    tags: ["Bookings", "Memberships", "Payments"],
    links: store("spark-entertainment/id6739362680", "com.apessmartsolutions.spark"),
    shots: 3,
    colors: { bg: "#2d2d2d", ink: "#F3F6EC", accent: "#C6F43A" },
    status: "Live",
    featured: true,
  },
  {
    slug: "aisu",
    name: "AISU",
    category: "Industry data · Arab Iron and Steel Union",
    year: 2026,
    summary:
      "Official app of the Arab Iron and Steel Union. Steel prices with interactive charts, production and trade statistics, the Arab Steel Map, industry news, a member directory and a glossary, in Arabic and English.",
    role: "Mobile developer, building the Flutter app alongside the product and backend teams.",
    tags: ["Price charts", "Industry statistics", "Arabic RTL · English"],
    links: store("aisu/id6799080208", "com.apessmartsolutions.aisuMobile"),
    shots: 5,
    colors: { bg: "#13407a", ink: "#FFFFFF", accent: "#E8B84A" },
    status: "Live",
    featured: true,
  },
  {
    slug: "arab-steel-summit",
    name: "Arab Steel Summit",
    category: "Events · 19th Summit, Cairo",
    year: 2026,
    summary:
      "Event app for the Arab Iron and Steel Union's annual summit, updated for the 19th Arab Steel Summit in Cairo: agenda, speakers, sponsors, exhibitors and attendee registration.",
    role: "Led the full UI revamp for the 2026 edition and shipped fixes and updates through the event.",
    tags: ["UI revamp", "Agenda", "Exhibitors"],
    links: store("arab-steel-summit/id6752536030", "com.apessmartsolutions.arabsteelsummit"),
    shots: 3,
    colors: { bg: "#bfc9dc", ink: "#0F2444", accent: "#13407A" },
    status: "Live",
    featured: true,
  },
  {
    slug: "egypt-international-boat-show",
    name: "Egypt International Boat Show",
    category: "Events",
    year: 2025,
    summary: "Official app for the Egypt International Boat Show: the event guide, exhibitors and a look back at past editions.",
    tags: ["Event guide", "Exhibitors", "Past editions"],
    links: store("egypt-international-boat-show/id6755657894", "com.apessmartsolutions.eibs.prod"),
    shots: 3,
    colors: { bg: "#025866", ink: "#F0FAFA", accent: "#8FE3EA" },
    status: "Live",
    featured: true,
  },
  {
    slug: "inspkt",
    name: "INSPKT",
    category: "Business tools",
    year: 2026,
    summary:
      "Car inspection platform. Inspectors manage bookings and work through detailed vehicle checklists with photos, so buyers can pick the right car.",
    tags: ["Inspection checklists", "Photo uploads", "Bookings"],
    links: store("inspkt/id6757188921"),
    shots: 4,
    colors: { bg: "#000000", ink: "#F5F5F5", accent: "#9DB4E6" },
    status: "Live",
    featured: true,
  },
  {
    slug: "hpadel",
    name: "HPadel",
    category: "Booking & sports",
    year: 2024,
    summary: "Padel court booking. Find a location, reserve a court, keep track of your bookings and follow community news.",
    tags: ["Court booking", "Calendar", "News feed"],
    links: store("hpadel/id6450797965", "com.apessmartsolutions.hpadelapp"),
    shots: 4,
    colors: { bg: "#24538e", ink: "#FFFFFF", accent: "#FF7A55" },
    status: "Live",
    featured: true,
  },
  {
    slug: "spark-merchant",
    name: "Spark Merchant",
    category: "Business tools",
    year: 2025,
    summary: "The vendor side of Spark: upcoming bookings, customer details and live updates for venues.",
    tags: ["Vendor dashboard", "Live updates"],
    links: store("spark-merchant/id6743125434", "com.apessmartsolutions.sparkadmin"),
    shots: 3,
    colors: { bg: "#303030", ink: "#F3F6EC", accent: "#A8F030" },
    status: "Live",
  },
  {
    slug: "riseup",
    name: "RiseUp",
    category: "Events",
    year: 2024,
    summary: "Companion app for the RiseUp Summit startup event: agenda, speakers, workshops and exhibitors.",
    tags: ["Agenda", "Speakers"],
    links: store("riseup/id6498714758", "com.apessmartsolutions.riseup"),
    shots: 3,
    colors: { bg: "#47518f", ink: "#FFFFFF", accent: "#F5D547" },
    status: "Live",
  },
  {
    slug: "padbol-egypt",
    name: "Padbol Egypt",
    category: "Booking & sports",
    year: 2025,
    summary: "Book Padbol courts in a few taps: nearest location, open slots and your bookings.",
    tags: ["Court booking", "Locations"],
    links: store("padbol-egypt/id6745130436", "com.apessmartsolutions.padbolegypt"),
    shots: 3,
    colors: { bg: "#232323", ink: "#F5F5F5", accent: "#FF4040" },
    status: "Live",
  },
  {
    slug: "tamreena",
    name: "Tamreena",
    category: "Health & fitness",
    year: 2024,
    summary: "Tailored workout plans, personalised meal plans and progress tracking in one app.",
    tags: ["Workouts", "Meal plans"],
    links: store("tamreena/id6475480492", "com.apessmartsolutions.tamreena"),
    shots: 3,
    colors: { bg: "#FFFFFF", ink: "#1B1B1B", accent: "#D9661B" },
    status: "Live",
  },
  {
    slug: "footfit",
    name: "FootFit",
    category: "Booking & sports",
    year: 2025,
    summary: "Football training: book sessions, buy packages, check in by QR code and earn rewards.",
    tags: ["Packages", "QR check-in", "Rewards"],
    links: store("footfit/id6742765982", "com.footfit.mena"),
    shots: 3,
    colors: { bg: "#141414", ink: "#F5F5F5", accent: "#E8C84A" },
    status: "Live",
  },
  {
    slug: "bullsports-club",
    name: "Bullsports Club",
    category: "Booking & sports",
    year: 2026,
    summary: "Multi-sport club app: see the sports at each location and book a court in seconds.",
    tags: ["Multi-sport", "Booking"],
    links: store("bullsports-club/id6761111292"),
    shots: 3,
    colors: { bg: "#434041", ink: "#F7F5F5", accent: "#FF5A5A" },
    status: "Live",
  },
  {
    slug: "smash-padel",
    name: "Smash Padel",
    category: "Booking & sports",
    year: 2023,
    summary: "Booking app for Smash Padel Academy in Sheikh Zayed: locations, coaches and training packages.",
    tags: ["Coaches", "Packages"],
    links: store("smash-padel/id1662258177"),
    shots: 3,
    colors: { bg: "#0a6fa3", ink: "#FFFFFF", accent: "#FFE36B" },
    status: "Live",
  },
  {
    slug: "eventbeez",
    name: "EventBeez",
    category: "Events",
    year: 2023,
    summary: "Event management in your pocket: attendees, sessions, workshops and seminars.",
    tags: ["Attendees", "Sessions"],
    links: store("eventbeez/id6461975231"),
    shots: 3,
    colors: { bg: "#ffde80", ink: "#1A1A1A", accent: "#1A1A1A" },
    status: "Live",
  },
  {
    slug: "status-strong",
    name: "Status Strong",
    category: "Mental wellness · iOS",
    year: 2024,
    summary:
      "Daily check-ins, a personal dashboard to track mood trends, and accountability partners for support. Built during my time at Status Strong.",
    tags: ["Check-ins", "Mood trends"],
    links: [],
    shots: 3,
    colors: { bg: "#1d2a3a", ink: "#F2F5F9", accent: "#7FB2FF" },
    status: "Retired",
  },
];

/** Apps delivered without public store screens. */
export const alsoDelivered = ["Galsa", "Cairo Talents", "Views Real Estate"];

/** Professional roles, newest first. */
export const experience: Experience[] = [
  {
    title: "Software Engineer",
    place: "Apes Solutions · Cairo",
    period: "Feb 2025 – Present",
    points: [
      "Lead end-to-end Flutter delivery, from Figma handoff and architecture to App Store and Google Play release.",
      "Shipped apps including Spark and Spark Merchant, AISU, Egypt International Boat Show, INSPKT, Padbol Egypt, FootFit and Bullsports Club.",
      "Led the UI revamp of the Arab Steel Summit app for the 19th Summit in Cairo (Nov 2026).",
      "Design REST contracts with backend engineers; integrate Firebase Auth, FCM push, Paymob payments and Strapi CMS.",
      "Build data-heavy screens: vendor dashboards, KPI views, maps and charts.",
      "Monitor and fix production errors in live apps, and run technical planning: implementation strategy, task breakdowns and delivery timelines.",
    ],
  },
  {
    title: "Flutter Developer",
    place: "Talento · Remote",
    period: "Dec 2024 – Jan 2025",
    points: [
      "Built a reusable UI component library that kept screens consistent and sped up feature delivery.",
      "Reworked API handling and caching to lower response times and improve reliability.",
    ],
  },
  {
    title: "Junior Flutter Developer",
    place: "Status Strong · Remote",
    period: "Jul 2024 – Dec 2024",
    points: [
      "Cut screen load times by about 20% through rendering and rebuild optimisations.",
      "Helped migrate the app to a modular architecture so several developers could work in parallel.",
    ],
  },
  {
    title: "Junior Flutter Developer",
    place: "Apes Solutions · Cairo",
    period: "Jul 2023 – Nov 2023",
    points: ["Delivered core modules for Smash Padel and Views Real Estate, including REST integration and paginated feeds."],
  },
  {
    title: "Data & product internships",
    place: "Gameball · MEGA · eTax",
    period: "2022 – 2023",
    points: [
      "Power BI KPI dashboards at MEGA for Construction; SAP BusinessObjects dashboards at eTax; product and analytics at Gameball.",
    ],
  },
];

export const education: { school: string; degree: string; highlight?: string }[] = [
  {
    school: "Arab Academy for Science & Technology",
    degree: "B.Sc. Business Information Systems · 2020–2023",
    highlight: "3.88 GPA · honors, ranked 4th in class",
  },
  { school: "American University in Cairo", degree: "Computer Engineering coursework · 2017–2020" },
];

/** How I work: shown on the Work view. */
export const principles: { title: string; text: string }[] = [
  {
    title: "Architecture before features",
    text: "Clear layers (UI, state, repositories, services) so screens stay thin and data sources can change without rewrites.",
  },
  {
    title: "Tested and automated",
    text: "Unit tests on the logic that matters, CI on every pull request and deploys that happen on merge, not by hand.",
  },
  {
    title: "Small, reviewable changes",
    text: "Stacked pull requests with short, specific commits, so every change is easy to review and easy to roll back.",
  },
  {
    title: "Details people feel",
    text: "Loading, empty and error states, accessibility and motion that respects reduced-motion settings.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "BLoC / Cubit", "Provider", "GoRouter", "Hive", "Build flavors"] },
  {
    group: "Backend & services",
    items: ["REST APIs", "Dio", "Firebase Auth", "Firestore", "FCM push", "Paymob", "Strapi"],
  },
  { group: "Data & dashboards", items: ["Power BI", "SAP BusinessObjects", "SQL", "Python", "Streamlit", "R", "Flutter charts"] },
  {
    group: "Web & delivery",
    items: ["Next.js", "TypeScript", "Git", "GitHub Actions", "Patrol", "Maestro", "Postman", "Figma"],
  },
];

export type Shot = {
  src: string;
  alt: string;
  device: "desktop" | "phone";
};

export type Project = {
  slug: string;
  name: string;
  kind: "Mobile" | "Web";
  context: string;
  tagline: string;
  problem: string;
  approach: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  shots: Shot[];
  accent: string;
};

const desktop = (src: string, alt: string): Shot => ({ src: `/shots/${src}.webp`, alt, device: "desktop" });
const phone = (src: string, alt: string): Shot => ({ src: `/shots/${src}.webp`, alt, device: "phone" });

export const projects: Project[] = [
  {
    slug: "dojo-desk",
    name: "Dojo Desk",
    kind: "Web",
    context: "SaaS product · white-label",
    tagline: "Run a martial arts or sports academy: members, classes, attendance, belts and payments, with each academy's own brand.",
    problem:
      "Academies in Egypt run on notebooks, WhatsApp groups and spreadsheets: nobody knows who has paid, who stopped coming, or which belt a child is on, and every owner wants it in their own name.",
    approach:
      "A multi-tenant Next.js app on Supabase, built phone-first for coaches and members. Security lives in the database: row-level security on every table, admin permissions split by area, money records that are append-only, and SQL functions that make payments and sign-ups idempotent. Each academy sets its own name, colour, plans, branches and belt ladders.",
    outcome:
      "Every role has its screens (owner, admins by area, coach, member, guardian) in English and Arabic, with four layers of automated tests in CI: database tests on a full local Supabase, an access matrix for every table and role, unit tests, and signed-in end-to-end tests on phone and desktop. Ready to deploy, with a demo academy where visitors open any role in one tap and the data resets every night.",
    highlights: [
      "Several admins, each limited to members, timetable, attendance, gradings, payments or reports",
      "Invoices per billing period, overdue list and idempotent payments in cash, InstaPay or card",
      "Weekly timetable, one-tap attendance, belt promotions, and a family portal for parents",
      "WhatsApp reminders and receipts from prefilled messages, and receipts members and parents keep in the app",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Postgres", "Row-level security", "Playwright", "Vitest"],
    links: [],
    shots: [
      desktop("dojo-overview", "Dojo Desk overview: members, money and attendance, revenue by month and members at risk"),
      phone("dojo-coach-today", "Coach's Today on a phone: today's class with one-tap attendance"),
      desktop("dojo-payments", "Payments: overdue invoices with days late and amounts owed"),
      phone("dojo-family-home", "Family portal in Arabic: next classes, amount to pay and belts"),
      desktop("dojo-members", "Members list with search, status filter, plan and age band"),
      phone("dojo-family-progress", "A parent switches between children to see belt history and training"),
      desktop("dojo-timetable", "Weekly timetable with coaches, levels and places per class"),
      phone("dojo-attendance", "Attendance for a class: who is on the mat, and search to add more"),
    ],
    accent: "#b3202e",
  },
  {
    slug: "rsvp-studio",
    name: "RSVP Studio",
    kind: "Web",
    context: "Product · live",
    tagline: "A builder for RSVP pages, with a live-preview editor and a dashboard per event.",
    problem:
      "Hosts juggle spreadsheets, group chats and generic form tools to collect replies, meals and plus-ones, and the result rarely looks like their event.",
    approach:
      "A Next.js App Router product on Postgres: a builder with ten templates and live preview, guest lists with private edit links, and server-side validation with zod shared by the form and the API.",
    outcome:
      "Live on Vercel with Neon Postgres, 150+ tests in CI, rate limits and security headers, and deploys on every merge.",
    highlights: [
      "Live-preview builder: templates, themes, hero layouts and section ordering",
      "Guest lists, personal invite links and edits without accounts",
      "Kitchen summary for meals and dietary needs, plus CSV export",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Postgres", "Tailwind", "Vitest"],
    links: [
      { label: "Live site", href: "https://wedding-rsvp-tau-five.vercel.app" },
      { label: "Code", href: "https://github.com/EyadOraby/wedding-rsvp" },
    ],
    shots: [
      desktop("rsvp-builder", "RSVP Studio builder: design presets on the left, live preview of the invitation on the right"),
      desktop("rsvp-dashboard", "Event dashboard with reply counts and recent responses"),
      desktop("rsvp-guest-list", "Guest list with invite status and personal links"),
      desktop("rsvp-landing", "RSVP Studio landing page"),
    ],
    accent: "#d08a9a",
  },
  {
    slug: "makers-market",
    name: "The Maker's Market",
    kind: "Mobile",
    context: "Personal · live demo",
    tagline: "A Flutter store for Egyptian handmade crafts, where every piece names the workshop that made it.",
    problem:
      "Handmade goods sell on their story: who made the piece and where. Generic shop templates flatten that into a grid of product photos, and the app still has to get the basics right: a cart you trust, a calm checkout, and a store that opens offline.",
    approach:
      "A brand of its own (clay, indigo and sand; Fraunces with Amiri for Arabic) and product art drawn in code in one cut-paper style. Under it: BLoC/Cubit over repositories, pricing in one tested CartSummary, storage behind a small KeyValueStore, and a catalogue published with the site that falls back to a cached and then a bundled copy.",
    outcome:
      "18 pieces from Fayoum, Akhmim, Siwa, Aswan and Cairo with maker cards, a wishlist, a cart with undo and promo codes, a three-step checkout, order tracking and an owner's dashboard, in English and Arabic, on Android, iOS and the web. Tested, with CI that deploys the demo on every merge.",
    highlights: [
      "Rebranded from a generic shop: name, palette, type and drawn product art",
      "Meet the maker: every piece shows its workshop and town",
      "Full Arabic with a right-to-left layout and Arabic display type",
      "Works offline: live catalogue, then cached, then bundled",
    ],
    stack: ["Flutter", "Dart", "BLoC", "Dio", "Hive", "CustomPainter"],
    links: [
      { label: "Website", href: "https://eyadoraby.github.io/makers-market/" },
      { label: "Live demo", href: "https://eyadoraby.github.io/makers-market/app/?demo=1" },
      { label: "Dashboard", href: "https://eyadoraby.github.io/makers-market/app/?screen=admin&demo=1" },
      { label: "Android app", href: "https://github.com/EyadOraby/makers-market/releases/download/android/makers-market.apk" },
      { label: "Code", href: "https://github.com/EyadOraby/makers-market" },
    ],
    shots: [
      phone("mm-home", "The Maker's Market shop: the makers banner, craft categories and handmade pieces"),
      phone("mm-detail", "An Akhmim hand-woven throw with its price, perks and description"),
      phone("mm-arabic", "The shop in Arabic, laid out right to left"),
      phone("mm-cart", "Cart with steppers, promo code and order summary in Egyptian pounds"),
      phone("mm-checkout", "Three-step checkout: delivery, payment and review"),
      phone("mm-orders", "Order history with a delivery timeline"),
      desktop("mm-desktop", "The Maker's Market on the web with a wide grid of crafts"),
      desktop("mm-dashboard", "Owner's dashboard: revenue, orders and sales by craft"),
    ],
    accent: "#b5532c",
  },
  {
    slug: "wedding-invitation",
    name: "Wedding Invitation",
    kind: "Web",
    context: "Client work · showcase",
    tagline: "A mobile-first wedding site with RSVP, meals and dietary needs, and an admin view.",
    problem:
      "A couple wanted one elegant link for every guest: the story, the schedule, and an RSVP that told the kitchen exactly what to cook.",
    approach:
      "Built first as a custom site for the client, then generalized into RSVP Studio's Timeless template. Shown here with demo data so the client's guests stay private.",
    outcome:
      "Guests reply in under a minute on their phones, and the hosts get a live headcount and a kitchen summary instead of a spreadsheet.",
    highlights: [
      "Script title, serif type and a calm, printed-invitation feel",
      "RSVP with attendance, meals, dietary needs and a message",
      "Add to calendar and a schedule for the day",
    ],
    stack: ["Next.js", "Prisma", "Postgres", "Tailwind"],
    links: [],
    shots: [
      phone("rsvp-mobile", "Wedding invitation for Layla and Omar on a phone"),
      phone("rsvp-mobile-form", "The RSVP form on a phone: name, attendance and a message"),
      desktop("rsvp-event-page", "The same invitation on a desktop browser"),
    ],
    accent: "#c9a24b",
  },
  {
    slug: "tabkha",
    name: "Tabkha",
    kind: "Mobile",
    context: "Personal · live demo",
    tagline: "A three-sided food app: customers order and cook, restaurants run their kitchen, admins run the marketplace.",
    problem:
      "Home-style food ordering needs more than a menu: restaurants need to manage orders and stock, the platform needs to vet restaurants, and Arabic speakers need a first-class experience.",
    approach:
      "One Flutter codebase with role-based views. A Riverpod FoodStore holds restaurants, menus, orders and reviews behind a storage interface (Hive), and the admin consoles switch from a bottom bar on phones to a navigation-rail web dashboard on wide screens.",
    outcome:
      "Customers browse, order, track and review; restaurant admins accept, cook and deliver orders and manage the menu; super admins approve or suspend restaurants and watch sales. English and Arabic, 15 tests and CI.",
    highlights: [
      "Order timeline from placed to delivered, with cancel and reviews",
      "Restaurant console: orders board, menu availability, ratings",
      "Platform console: approvals, sales ranking and all orders",
    ],
    stack: ["Flutter", "Riverpod", "Firebase Auth", "Hive", "REST", "i18n"],
    links: [
      { label: "Website", href: "https://eyadoraby.github.io/tabkha_app/" },
      { label: "Live demo", href: "https://eyadoraby.github.io/tabkha_app/app/?screen=home" },
      { label: "Restaurant console", href: "https://eyadoraby.github.io/tabkha_app/app/?screen=admin" },
      { label: "Android app", href: "https://github.com/EyadOraby/tabkha_app/releases/download/android/tabkha.apk" },
      { label: "Code", href: "https://github.com/EyadOraby/tabkha_app" },
    ],
    shots: [
      phone("tabkha-home", "Tabkha: restaurants near you with ratings, cuisines and delivery times"),
      phone("tabkha-restaurant", "A restaurant page with its menu by section"),
      desktop("tabkha-admin", "Restaurant console on the web: KPIs and orders that need attention"),
      desktop("tabkha-super", "Platform console: live restaurants, approvals, orders and gross sales"),
      phone("tabkha-recipe", "A recipe with its ingredients and steps"),
      desktop("tabkha-desktop", "Tabkha recipes on the web"),
    ],
    accent: "#2a8056",
  },
  {
    slug: "sanad",
    name: "SANAD",
    kind: "Mobile",
    context: "Graduation project",
    tagline: "Government, medical and job services for people with disabilities, with a staff portal behind them.",
    problem:
      "Everyday public services in Egypt are spread across offices, phone lines and websites, and most of them are hard to use for people with disabilities.",
    approach:
      "A Flutter app with one catalog for government, medical and job services. Bookings, requests and applications live in a small store with statuses citizens can track, staff move them on from a responsive portal, and accessibility settings (text size, high contrast, bold text, reduced motion) apply app-wide.",
    outcome:
      "Revived from Dart 2 into a working product: real bookings with blocked slots, requests with reference numbers and a status timeline, job applications, an Activity tab, an accessible government design and a staff web dashboard, with tests, CI and a live demo.",
    highlights: [
      "Request tracking: submitted, under review, approved, ready for pickup",
      "Accessibility: text up to 160%, high contrast, bold text, reduced motion",
      "Staff portal: KPIs, requests queue, appointments and applications",
    ],
    stack: ["Flutter", "Dart 3", "Material 3", "Accessibility"],
    links: [
      { label: "Website", href: "https://eyadoraby.github.io/grad/" },
      { label: "Live demo", href: "https://eyadoraby.github.io/grad/app/?demo=1&screen=activity" },
      { label: "Staff portal", href: "https://eyadoraby.github.io/grad/app/?demo=1&screen=staff" },
      { label: "Android app", href: "https://github.com/EyadOraby/grad/releases/download/android/sanad.apk" },
      { label: "Code", href: "https://github.com/EyadOraby/grad" },
    ],
    shots: [
      phone("sanad-home", "SANAD home: services in a modern government style"),
      phone("sanad-activity", "Activity: an appointment, tracked government requests and a job application"),
      desktop("sanad-staff", "Staff portal on the web: open requests, appointments and requests by status"),
      phone("sanad-accessibility", "Accessibility settings: text size, high contrast, bold text and reduced motion"),
      phone("sanad-doctors", "Doctors with specialties, hours, ratings and booking"),
      phone("sanad-medical", "Medical services by category"),
    ],
    accent: "#5fa35a",
  },
];

/** Headline numbers for the home screen. */
export const metrics: { value: number; decimals?: number; suffix: string; label: string }[] = [
  { value: 17, suffix: "", label: "apps shipped to the stores" },
  { value: 4.8, decimals: 1, suffix: "★", label: "Spark, from 244 ratings" },
  { value: 3, suffix: "+ yrs", label: "Flutter in production" },
  { value: projects.filter((project) => project.links.some((link) => link.label === "Code")).length, suffix: "", label: "open-source projects" },
];

export type Pastime = {
  slug: string;
  title: string;
  status: "Active" | "Exploring";
  tagline: string;
  overview: string;
  tiles: { label: string; value: string }[];
  notes: string[];
  accent: string;
};

/** The hidden "Off the clock" view: life away from the keyboard. */
export const hobbies: Pastime[] = [
  {
    slug: "chess",
    title: "Chess",
    status: "Active",
    tagline: "Thinking a few moves ahead.",
    overview:
      "Openings, endgames and the occasional blunder. Chess is the hobby that feels closest to engineering: you weigh options, picture what happens next and commit.",
    tiles: [
      { label: "What I enjoy", value: "Openings and endgames" },
      { label: "It teaches me", value: "Patience and planning" },
      { label: "Shows up in code as", value: "Edge cases first" },
    ],
    notes: [
      "Calculating a line before moving is a lot like reasoning through a change before writing it.",
      "Losing a game to one careless move is a good reminder to review my own work.",
    ],
    accent: "#c9b38a",
  },
  {
    slug: "martial-arts",
    title: "Martial arts",
    status: "Active",
    tagline: "Training for fitness and strength, never for a fight.",
    overview:
      "I train for fitness and strength, not for fighting. What keeps me coming back is the routine: showing up, drilling the basics until they are automatic and staying calm when it gets hard.",
    tiles: [
      { label: "What I enjoy", value: "Fitness and strength" },
      { label: "It teaches me", value: "Discipline and focus" },
      { label: "Shows up in code as", value: "Consistent habits" },
    ],
    notes: [
      "Small, repeated practice beats occasional bursts of effort.",
      "Respect for the people you train with carries over to every team.",
    ],
    accent: "#e2574c",
  },
  {
    slug: "basketball",
    title: "Basketball",
    status: "Active",
    tagline: "Played it growing up, still follow the big games.",
    overview:
      "I played basketball growing up, and it stayed with me as a fan: I follow the professional game on TV. Basketball rewards quick decisions, good spacing and knowing when to pass instead of forcing the shot.",
    tiles: [
      { label: "What I enjoy", value: "The pro game on TV" },
      { label: "It teaches me", value: "Quick decisions" },
      { label: "Shows up in code as", value: "Team over hero ball" },
    ],
    notes: ["The best plays usually come from the extra pass, and the best code from a second pair of eyes."],
    accent: "#f08a3c",
  },
  {
    slug: "football",
    title: "Football",
    status: "Active",
    tagline: "Al Ahly and Barcelona, from the stands when I can.",
    overview:
      "I played football growing up, and now I mostly follow it: Al Ahly in Egypt and Barcelona in Spain. Nothing beats a match from the stands, which I have enjoyed at stadiums in Egypt and a few abroad.",
    tiles: [
      { label: "What I enjoy", value: "Matches at the stadium" },
      { label: "It teaches me", value: "Playing a role" },
      { label: "Shows up in code as", value: "Clear ownership" },
    ],
    notes: ["Every position matters, and a team works when everyone knows their part."],
    accent: "#4fb6a3",
  },
  {
    slug: "travelling",
    title: "Travelling",
    status: "Active",
    tagline: "New cities, new food, new ways of doing things.",
    overview:
      "29 countries and territories so far, almost all of them with my family growing up and a few with friends. From Portugal to Thailand and from Finland to the Bahamas, seeing how other places solve everyday problems, from transport to street food, is the best way I know to get fresh ideas.",
    tiles: [
      { label: "Countries and territories", value: "29" },
      { label: "Continents", value: "4" },
      { label: "Most visited", value: "Europe, 17 countries" },
    ],
    notes: ["Using apps in a new country and language is the fastest way to notice what makes software friendly."],
    accent: "#5b8def",
  },
  {
    slug: "cars",
    title: "Cars",
    status: "Active",
    tagline: "Mostly German: Golf R, Audi RS3, RS6 and Cupra.",
    overview:
      "Mostly German cars: the Golf R, Audi's RS3 and RS6, and Cupra, with a soft spot for Ferrari and the Ford Mustang. What hooks me is the mechanics: working out what is wrong, how it gets fixed and what has to come apart. The hands-on work I leave to mechanics, a craft that takes real talent or years of hard work.",
    tiles: [
      { label: "Favourites", value: "Golf R, Audi RS3 and RS6, Cupra" },
      { label: "On screen", value: "Fast & Furious, Need for Speed" },
      { label: "Shows up in code as", value: "Caring about speed" },
    ],
    notes: [
      "A good car and a good app want the same thing: whatever you touch answers straight away.",
      "Diagnosing a car and debugging an app start the same way: find the cause before you touch anything.",
    ],
    accent: "#e5484d",
  },
  {
    slug: "coins-and-banknotes",
    title: "Coins and banknotes",
    status: "Active",
    tagline: "A family hobby, three generations in.",
    overview:
      "A growing collection of coins and banknotes from different countries and eras. It started on its own, and only later did I find out that my father and grandfather had both collected too. Each piece says something about where it came from and when.",
    tiles: [
      { label: "What I enjoy", value: "Finding rare pieces" },
      { label: "It teaches me", value: "Attention to detail" },
      { label: "Shows up in code as", value: "Caring about the small stuff" },
    ],
    notes: ["Collecting is mostly about noticing details others walk past, which is half of good UI work."],
    accent: "#c9a24b",
  },
];

/** Areas of tech I follow for fun, beyond day-to-day app work. */
export const interests: Pastime[] = [
  {
    slug: "devops",
    title: "DevOps",
    status: "Exploring",
    tagline: "The machinery that gets code to users safely.",
    overview:
      "CI/CD, containers and infrastructure as code. Every project in this portfolio already ships through automated checks, and I want to go deeper into the platform side.",
    tiles: [
      { label: "Already using", value: "GitHub Actions, Vercel deploys" },
      { label: "Exploring", value: "Docker, infrastructure as code" },
      { label: "Why", value: "Shipping is part of the job" },
    ],
    notes: ["Every pull request in my projects runs typecheck, tests and a build before it can merge."],
    accent: "#2088ff",
  },
  {
    slug: "networking",
    title: "Networking",
    status: "Exploring",
    tagline: "What happens between a tap and a response.",
    overview: "TCP/IP, DNS, routing and CDNs: the path a request takes from a phone to a server and back.",
    tiles: [
      { label: "Already using", value: "REST APIs, HTTP clients" },
      { label: "Exploring", value: "TCP/IP, DNS, CDNs" },
      { label: "Why", value: "Faster, sturdier apps" },
    ],
    notes: ["Knowing where latency comes from makes loading states and caching decisions much easier."],
    accent: "#4fd1a5",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    status: "Exploring",
    tagline: "Building things that are harder to break.",
    overview: "Threat models, secure defaults and how real attacks work, so the apps I build protect the people using them.",
    tiles: [
      { label: "Already using", value: "Rate limits, security headers, hashed passwords" },
      { label: "Exploring", value: "OWASP Top 10, threat modelling" },
      { label: "Why", value: "Users trust us with their data" },
    ],
    notes: ["RSVP Studio uses rate limits, security headers and scrypt password hashing from day one."],
    accent: "#9b7cf0",
  },
  {
    slug: "computer-architecture",
    title: "Computer architecture",
    status: "Exploring",
    tagline: "The layer underneath every abstraction.",
    overview: "CPUs, pipelines, memory hierarchies and caches: how the hardware actually runs the code we write.",
    tiles: [
      { label: "Exploring", value: "Pipelines, caches, memory" },
      { label: "Why", value: "Performance starts below the framework" },
      { label: "Favourite idea", value: "Locality of reference" },
    ],
    notes: ["Understanding caches explains why some code is fast and some is not, whatever the language."],
    accent: "#ff8a65",
  },
];

export const pastimes: Pastime[] = [...hobbies, ...interests];

// Arabic: swap in the translations from content.ar.ts for this page load.
if (isAr) {
  Object.assign(profile, ar.profileAr);
  experience.forEach((e, i) => Object.assign(e, ar.experienceAr[i] ?? {}));
  education.forEach((e, i) => Object.assign(e, ar.educationAr[i] ?? {}));
  principles.forEach((p, i) => Object.assign(p, ar.principlesAr[i] ?? {}));
  skills.forEach((g, i) => {
    g.group = ar.skillGroupsAr[i] ?? g.group;
  });
  metrics.forEach((m, i) => {
    m.label = ar.metricsAr[i] ?? m.label;
  });
  for (const p of projects) {
    Object.assign(p, ar.projectsAr[p.slug] ?? {});
    for (const l of p.links) l.label = ar.labelsAr[l.label] ?? l.label;
  }
  for (const a of proApps) {
    const x = ar.proAppsAr[a.slug];
    if (x?.category) a.category = x.category;
    if (x?.summary) a.summary = x.summary;
    if (x?.role) a.role = x.role;
    if (a.stat) a.stat.label = ar.labelsAr[a.stat.label] ?? a.stat.label;
  }
  for (const p of pastimes) {
    const x = ar.pastimesAr[p.slug];
    if (!x) continue;
    Object.assign(p, { title: x.title, tagline: x.tagline, overview: x.overview, notes: x.notes });
    p.tiles = p.tiles.map((tile, i) => ({ label: ar.labelsAr[tile.label] ?? tile.label, value: x.tiles[i] ?? tile.value }));
  }
}
