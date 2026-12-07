// Tightly cropped copy of Soc22.jpg, so the logo fills the card.
import society22Logo from "../assets/Soc22-card.jpg";

// Single source of truth for portfolio projects.
// Every project uses the same card on the Projects page, in the order of `projects`.
// `homeFeaturedProject` is the project shown in the homepage feature.

const svilla = {
  id: "svilla",
  title: "S-Villa — Private Venue Booking Platform",
  category: "Booking & Reservation Platform",
  imgPath: `${process.env.PUBLIC_URL}/projects/svilla.jpg`,
  demoLink: "https://svilla.vercel.app/",
  businessProblem:
    "A private villa with a pickleball court and add-on facilities needed customers to see live prices and availability, book and pay online, and never double-book a slot, plus a simple way for the owner to run bookings day to day.",
  solutionBuilt:
    "A full-stack booking platform: one pickleball court booked by the hour, with badminton, a KTV lounge, a jacuzzi, and a courtyard as add-ons. Each booking reserves the whole venue for a single group of up to 6 guests, and a companion Owner Portal runs the business.",
  contribution:
    "Built solo from spec to live deployment: database design, booking engine, customer site, Owner Portal, notifications, and testing.",
  outcome: [
    "Zero possible double-bookings, enforced by the database.",
    "156 automated tests, including database tests against real Postgres.",
    "100% server-side price calculation: the client never sends a price or total.",
  ],
  highlights: [
    {
      title: "Race-condition-safe booking engine",
      text: "A PostgreSQL GiST exclusion constraint guarantees two customers can never double-book the same slot, even under simultaneous requests. Enforced at the database, not just in app code.",
    },
    {
      title: "Server-authoritative pricing",
      text: "The client never sends a price or total. A transactional Postgres function calculates and validates everything, then snapshots the price into an immutable booking_items record.",
    },
    {
      title: "Security hardening",
      text: "Row Level Security on every table, rate limiting on booking, login, lookup and uploads, and real file-type checks with a 5 MB limit. Nobody can promote themselves to owner: the database blocks it.",
    },
    {
      title: "Email and SMS notifications",
      text: "Six customer emails and separate owner alerts, plus optional SMS via Semaphore. Sends through Gmail SMTP, with Resend as an alternative. Retry logic and a shared database counter prevent duplicate sends.",
    },
    {
      title: "Secure payment-proof storage",
      text: "A private Supabase Storage bucket, signed short-lived URLs, and an in-app lightbox preview. Nothing is publicly exposed.",
    },
    {
      title: "Tested against real Postgres",
      text: "Vitest and PGlite run the real migrations in an in-memory Postgres, so the tests prove the double-booking and pricing rules at the database, not against mocks.",
    },
  ],
  hardening: {
    title: "Hardened Through Real-World Testing",
    items: [
      "Traced and fixed a live production outage: a malformed environment variable was silently breaking booking creation, payment-proof preview, and the cron expiry job at the same time.",
      "Fixed a race condition that sent duplicate notification emails.",
      "Closed several mobile-specific UX gaps found through actual phone testing.",
    ],
  },
  customerFeatures: [
    "Browse live pricing and availability",
    "Book a private time slot through a guided 6-step flow",
    "Book as a guest with no account (secret link or reference lookup), or sign up to keep bookings in one place",
    "Unpaid bookings hold the slot for 30 minutes, then free it automatically",
    "Read the house rules before paying",
    "Pay via GCash or bank transfer by uploading a payment receipt",
    "Track booking status on a persistent status page",
    "Get real email updates for all 6 states: pending, proof received, confirmed, rejected, cancelled, expired",
  ],
  ownerFeatures: [
    "Review, confirm, or reject bookings (with required reasons)",
    "See bookings on a calendar and payments on their own page",
    "View payment proofs in a secure, zoomable image preview",
    "Edit service prices live, while past bookings keep their locked-in price",
    "Hide services and restore them later without losing booking history",
    "Close dates, block hours, set recurring closed days and operating hours",
    "Edit the house rules shown to customers",
    "Keep the caretaker's contact private, sent only to confirmed bookings",
    "Archive old bookings without deleting records",
    "Configure payment and contact details, reflected live on the site",
  ],
  techStack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Zod",
    "Vitest",
    "Motion",
    "Resend",
    "Vercel",
  ],
};

const society22 = {
  id: "society22",
  title: "Society 22 — Event Registration & Payment Platform",
  category: "Events & Payments Platform",
  badge: "Latest Project",
  // Short text for the homepage feature.
  teaser:
    "An event registration and payment platform. Guests apply, get approved, pay and upload proof of payment on the site, and the owner runs every event from a private portal.",
  // No screenshot: the card shows the brand logo on a dark panel.
  imgPath: society22Logo,
  imgStyle: "logo",
  demoLink: "https://society22.club",
  businessProblem:
    "Society 22, a private social events brand in Pampanga, Philippines, ran its old site on a paid Hostinger VPS (React + Laravel + MySQL), with guest registration, review and payment checking handled separately.",
  solutionBuilt:
    "A from-scratch redesign as a serverless Next.js app on Vercel with Supabase. Guests apply, get reviewed, pay and upload proof of payment, all on the site, and the owner runs everything from a private portal.",
  contribution:
    "Solo full-stack developer: design, front end, back end, database, and deployment.",
  outcome: [
    "Moved registration, review and payment checking into one self-serve flow.",
    "Replaced the paid VPS with serverless hosting, with no server to maintain.",
    "Launched on the brand's own domain after a full live test of guest and owner flows.",
  ],
  customerTitle: "Guest Side",
  customerFeatures: [
    "Redesigned, mobile-first gold-on-black site: Home, About, Events, Blog, FAQs, Contact, policy pages",
    "Event pages with posters; per-event Google Form applications auto-synced into the site (Apps Script)",
    "Application flow: Pending review > Approved or Rejected > Proof of payment uploaded > Paid",
    "Private guest status page via secure signed link, plus \"find my booking\" lookup",
    "Proof of payment upload (GCash or bank transfer), including iPhone HEIC photos",
    "48-hour payment window that never runs past event start, with automatic expiry",
    "Venue address hidden until payment is confirmed, then revealed in the confirmation email",
    "Automatic emails for every step",
    "Privacy by design: no public gallery and no guest faces",
  ],
  ownerFeatures: [
    "Secure login with one Event screen (details, poster upload, form link)",
    "Quick and bulk approve/reject, proof review queue",
    "Door check-in on event night, daily summary email",
    "Manual \"Add guest\"",
    "CSV/ZIP export and cleanup of past events",
    "Installable on the owner's phone (PWA)",
  ],
  techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel", "Playwright"],
  // Full stack, shown in the case study in place of the tag list.
  techGroups: [
    { label: "Front end", items: "Next.js 16 (App Router, React 19, React Compiler), TypeScript, Tailwind CSS 4, Radix UI, Motion, Lucide, Sonner" },
    { label: "Back end", items: "Next.js server actions and API routes (serverless), Zod" },
    { label: "Database, Auth & Storage", items: "Supabase (Postgres, Row Level Security, DB-enforced status rules, public bucket for posters, private bucket for payment proofs)" },
    { label: "Email", items: "Nodemailer over Gmail" },
    { label: "Integrations", items: "Google Forms + Google Apps Script auto-sync" },
    { label: "Hosting", items: "Vercel (serverless functions in Seoul near the database, daily cron jobs), custom domain" },
    { label: "Testing", items: "Vitest unit tests, PGlite database tests, Playwright end-to-end and responsive tests" },
    { label: "Tooling", items: "ESLint, sharp, Git/GitHub auto-deploy from main" },
  ],
};

// Private client system: no screenshots, no live link, and the client is never named.
// It has its own page at /project/inventory-system (src/pages/CaseStudy.jsx).
const inventorySystem = {
  id: "inventory-system",
  title: "Inventory & Sales System for a Jewelry Business (Philippines)",
  category: "Business System",
  caseStudyPath: "/project/inventory-system",
  // Text shown in the card's image area, since there is no screenshot.
  mediaLabel: "Inventory & Sales System",
  privateNote: "Private client system — live demo available on request",
  solutionBuilt:
    "A custom system that runs stock, purchasing and sales: unique and counted items, multi-currency purchasing with batch costing, and agent selling with reservations and staged payments.",
  outcome: [
    "Delivered in 2 phases, now in client acceptance testing.",
    "Cost and supplier data protected in the database with Row Level Security, not only hidden in the UI.",
    "About 2,860 unit tests and 133 database migrations.",
  ],
  techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel"],
  caseStudy: {
    seoTitle: "Inventory & Sales System Case Study",
    seoDescription:
      "Case study: an inventory, purchasing and sales system for a jewelry business in the Philippines, built solo with Next.js, TypeScript and Supabase.",
    problem:
      "A jewelry business needed one system to run its stock, purchasing and sales. Some pieces are one of a kind and must be tracked individually, while other stock is counted. Goods are bought in more than one currency and need accurate costs. Sales go through agents, with reservations, pre-orders and payments in stages. And cost and supplier information has to stay visible only to the people who are allowed to see it.",
    built: [
      {
        title: "Inventory",
        text: "Unique and counted items, transfers, loans and adjustments.",
      },
      {
        title: "Purchasing & costing",
        text: "Multi-currency purchase orders, a 5-step receiving process, batch costs, and oldest-batch-first costing.",
      },
      {
        title: "Selling",
        text: "An agent catalog, reservations, pre-orders, backorders, GIA/IGI item requests, staged payments and receipts.",
      },
      {
        title: "Barcodes & counting",
        text: "Barcode support and stock counting.",
      },
      {
        title: "Running the business",
        text: "Reports, bulk price updates, product import, user roles, and an append-only audit log.",
      },
    ],
    howItWorks: [
      { title: "Buy", text: "A purchase order is raised in the currency the goods are bought in." },
      { title: "Receive", text: "Goods are received in 5 steps and recorded as batches, each with its own cost." },
      { title: "Track", text: "Each item is tracked one by one or by quantity, and can be transferred, loaned out or adjusted. Barcodes and stock counts keep the records in line with the physical stock." },
      { title: "Sell", text: "Agents sell from a catalog. Items can be reserved, pre-ordered or backordered, GIA/IGI items can be requested, and payments can be made in stages, with receipts." },
      { title: "Cost", text: "When stock is sold, its cost is taken from the oldest batch first." },
      { title: "Oversee", text: "Reports, bulk price updates and product import keep the business running. Roles control who can do what, and every change is written to an append-only audit log." },
    ],
    techGroups: [
      { label: "Front end", items: "Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui" },
      { label: "Database, Auth & Storage", items: "Supabase: Postgres, Auth, Row Level Security, Storage" },
      { label: "Hosting", items: "Vercel" },
      { label: "Quality", items: "About 2,860 unit tests and 133 database migrations" },
    ],
    decisions: [
      {
        title: "Security in the database, not just the UI",
        text: "Cost and supplier data are protected with Postgres Row Level Security, so a user without access cannot read them, even outside the app's screens.",
      },
      {
        title: "Append-only audit log",
        text: "Changes are recorded in a log that can be added to but not edited, so the history can be trusted.",
      },
      {
        title: "Batch costing, oldest batch first",
        text: "Each received batch keeps its own cost, and sales use the oldest batch first.",
      },
      {
        title: "Strict typing and tests",
        text: "TypeScript in strict mode, about 2,860 unit tests, and every database change kept as one of 133 migrations.",
      },
    ],
    result: ["Delivered in 2 phases.", "Now in client acceptance testing."],
    role: "Solo: design, development, testing, documentation and handover.",
    // Screenshots (test data only) can be added later as { src, alt, caption }.
    // The section stays hidden while this list is empty.
    screenshots: [],
  },
};

export const homeFeaturedProject = society22;

// Linked from the homepage, under the feature.
export const homeCaseStudy = inventorySystem;

export const projects = [
  society22,
  svilla,
  inventorySystem,
  {
    id: "lily-co",
    title: "Lily & Co. — E-commerce Website",
    category: "E-commerce Website",
    imgPath: `${process.env.PUBLIC_URL}/projects/lilyco.jpg`,
    businessProblem:
      "The brand sells online through a Shopify store that needed custom work on both the storefront and the store's back office.",
    solutionBuilt:
      "Customized the Shopify storefront and back-end setup for product pages, product updates, promotions, and checkout, and built sales analytics dashboards.",
    contribution:
      "Worked on the site as an employee: Shopify theme and store customization, plus the sales dashboards.",
    techStack: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS"],
    outcome: [
      "Customized Shopify storefront for product pages, promotions, and checkout.",
      "Sales analytics dashboards for tracking store performance.",
    ],
    demoLink: "https://lilyandco.com.ph/",
  },
  {
    id: "mst-connect",
    title: "MST CONNECT PH",
    category: "Learning Platform",
    imgPath: "https://i.ibb.co/tMtsbJLr/Screenshot-2025-12-05-162113.png",
    businessProblem:
      "The organization needed one place to run its online training: courses, assessments, certificates, and user accounts.",
    solutionBuilt:
      "A learning and user management platform with training workflows, assessments, certificate modules, and account controls.",
    contribution:
      "Developed core platform modules and integrated the payment and user-account flows.",
    techStack: ["React", "PHP", "MySQL", "REST APIs", "Payment Gateway Integration"],
    outcome: [
      "Built quiz, certificate, and progress-tracking modules for the learning platform.",
      "Integrated payment and user-account flows into the platform.",
    ],
    demoLink: "https://www.mstconnectph.com/",
  },
  {
    id: "charlies-barber",
    title: "Charlie's Barber & Salon",
    category: "Service Business Website",
    imgPath: "https://www.charliesbarber.shop/images/optimized/store-960.webp",
    businessProblem:
      "The barbershop needed a website where customers can see its services and work, find the shop, and get in touch.",
    solutionBuilt:
      "A service website with service pages, a portfolio of the shop's work, a Google Maps location, and direct contact and booking links.",
    contribution:
      "Built the site structure and front-end layout in WordPress and Elementor, set up the Google Maps location, and did the on-page SEO.",
    techStack: ["WordPress", "JavaScript", "Elementor", "Google Maps", "SEO"],
    outcome: [
      "Live service website with service pages, a work portfolio, and direct contact links.",
      "Google Maps location and on-page SEO set up for local search.",
    ],
    demoLink: "https://www.charliesbarber.shop/",
  },
];
