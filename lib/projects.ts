export type ProjectCategory = "Full-stack" | "SaaS" | "Marketplace" | "E-commerce" | "Frontend" | "Dashboard"

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  slug: string
  title: string
  description: string
  category: ProjectCategory
  tags: string[]
  github: string
  /** Further repositories that belong to the same product, such as a separate API */
  repos?: ProjectLink[]
  demo?: string
  image?: string
  /** Generated cover art for projects without a public demo to screenshot */
  illustration?: "kanban"
  gallery?: Array<{ src: string; caption: string }>
  highlights?: string[]
  featured?: boolean
  caseStudy?: {
    role?: string
    context: string
    cardChallenge: string
    cardContribution: string
    scope: string[]
    decisions: string[]
    outcomeTitle: string
    outcome: string
    cardOutcome: string
  }
}

export const projects: Project[] = [
  {
    slug: "real-estate-marketplace",
    title: "Real Estate Marketplace",
    description:
      "A production-deployed property marketplace for buyers, sellers, renters, agents and admins, with listings, viewings, rental applications and real-time messaging.",
    category: "Full-stack",
    tags: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.IO", "Jest", "Docker"],
    github: "https://github.com/iligashi/realestate",
    demo: "https://realestate-orpin-eight-16.vercel.app",
    image: "/realestate-home.png",
    gallery: [
      { src: "/realestate-properties.png", caption: "Property search with type, price, city and bedroom filters" },
      { src: "/realestate-property-detail.png", caption: "Listing detail with viewing requests and owner contact" },
      {
        src: "/realestate-seller-dashboard.png",
        caption: "Seller dashboard with per-listing views, saves and inquiries",
      },
      { src: "/realestate-admin-dashboard.png", caption: "Admin moderation for users, listings and reports" },
    ],
    highlights: ["5 user roles", "Real-time messaging", "Jest + Supertest API tests", "CI, Docker, deployed"],
    featured: true,
    caseStudy: {
      context:
        "A property marketplace has to serve people with very different goals: buyers and renters searching, sellers and agents managing listings, and admins keeping the platform trustworthy. Each of them needs its own tools without the product splitting into separate apps.",
      cardChallenge:
        "Five kinds of users, one marketplace: each needs its own tools, and every listing and conversation has to stay trustworthy.",
      cardContribution:
        "Designed and built the whole product: the React client, the Express and Socket.IO API, the MongoDB data model, tests, CI and deployment.",
      scope: [
        "Five roles (buyer, seller, renter, agent, admin) with role-specific dashboards and role-based route protection on the client and the API.",
        "Sale and rental listings with photos, filters and a multi-step listing wizard, plus admin review before a listing goes live.",
        "Socket.IO messaging with typing indicators, read receipts, online status and live notifications.",
        "Rental applications, viewing scheduling and open houses, a wishlist, property comparison and a mortgage calculator.",
        "Seller analytics (views, saves, inquiries per listing) and admin moderation of users, listings and reports.",
      ],
      decisions: [
        "Session tokens live in an httpOnly, Secure cookie so page JavaScript can never read them; cookie-authenticated writes require an X-Requested-With header as CSRF protection.",
        "All input is stripped of MongoDB operators, search patterns are escaped, page sizes are capped, and login, registration and contact are rate-limited.",
        "The same JWT and role middleware protects both the REST API and the WebSocket server, so real-time features follow the same access rules as everything else.",
        "API behaviour is covered by Jest and Supertest against an in-memory MongoDB, run in GitHub Actions on every push.",
        "Shipped with Docker Compose for local setup and deployed with the frontend on Vercel, the API on Render and data on MongoDB Atlas.",
      ],
      outcomeTitle: "A complete, deployed marketplace",
      outcome:
        "The platform is live with seeded demo accounts for every role, so the whole journey can be tried end to end: from searching and saving a property, to messaging the owner and booking a viewing, to an admin approving the listing.",
      cardOutcome: "Live in production with tested, documented APIs and a security model built in from the start.",
    },
  },
  {
    slug: "multirent",
    title: "MultiRent",
    description:
      "A multi-company car rental SaaS: every rental company gets its own branded storefront and back office, on one Next.js app and an ASP.NET Core (.NET 10) API with tenant isolation, fine-grained permissions and audited support access.",
    category: "SaaS",
    tags: [
      "Next.js 16",
      "TypeScript",
      "C#",
      ".NET 10",
      "ASP.NET Core",
      "MySQL",
      "Dapper",
      "Testcontainers",
      "Playwright",
    ],
    github: "https://github.com/iligashi/multirent",
    repos: [{ label: "API (.NET)", href: "https://github.com/iligashi/multirent-api" }],
    demo: "https://nexorarent.vercel.app",
    image: "/work/multirent-home.webp",
    gallery: [
      {
        src: "/work/multirent-fleet.webp",
        caption: "Storefront fleet with category, fuel, transmission and price filters",
      },
      {
        src: "/work/multirent-admin.webp",
        caption: "Company back office: revenue, bookings and upcoming reservations",
      },
      {
        src: "/work/multirent-drivers.webp",
        caption: "Driver licence and ID checks, with document scans kept in a private bucket",
      },
      {
        src: "/work/multirent-audit.webp",
        caption: "Platform audit log during a time-limited, read-only support session",
      },
    ],
    highlights: ["Multi-tenant, 14 roles", "No double bookings", "Express → .NET with zero downtime", "20+ ADRs"],
    featured: true,
    caseStudy: {
      role: "Architecture, full-stack build, API migration",
      context:
        "Rental companies each need their own website and back office, but running a separate deployment per company doesn't scale. One platform has to serve many companies from one database without ever leaking one company's bookings, customers or documents to another, while still letting the platform team support them.",
      cardChallenge:
        "Many rental companies on one database: no data may leak between them, and no car can ever be booked twice.",
      cardContribution:
        "Designed the tenancy and permission model, built the Next.js app, and migrated the API from Express to ASP.NET Core route by route.",
      scope: [
        "Branded storefronts per company (resolved from the verified domain) with fleet search, car details, extras, seasonal pricing and guest or signed-in booking, in English and Albanian.",
        "A company back office for reservations, fleet, branches, customers, maintenance, deliveries, revenue, pricing, loyalty, reviews and the company's own staff and invitations.",
        "14 company roles mapped to fine-grained permissions, checked by the API on every route, with branch-scoped teams.",
        "Platform administration: create companies, invite owners, subscription billing with trials, invoices and PDF documents.",
        "Driver licence and ID checks with document scans, re-encoded, stored privately and deleted 90 days after the rental closes.",
      ],
      decisions: [
        "Pool tenancy in a shared MySQL schema; the tenant is always resolved on the server from the signed-in staff member or the store's verified domain, never trusted from the client.",
        "No double bookings: every write that touches a car's time takes a per-car lock and checks overlaps inside one transaction, with idempotent requests, expiring holds and turnaround buffers.",
        "Platform staff can only enter a company through a time-limited support session (read or write, max 60 minutes) with a stated reason; every request is audited and visible to the company owner.",
        "Staff sign in with TOTP two-factor and recovery codes, rotating hashed refresh tokens, and a fresh sign-in for sensitive actions.",
        "The Express API was replaced by .NET 10 route by route with no downtime: same URLs and JSON, with CI parity tests comparing both APIs' responses until Express was removed.",
        "Dapper over EF Core, unit and full HTTP integration tests against real MySQL via Testcontainers, Playwright browser tests, and 20+ architecture decision records.",
      ],
      outcomeTitle: "A SaaS platform, not a single site",
      outcome:
        "What started as one rental company's website is now a platform where a new company is created, branded and taking bookings without a new deployment. The engineering is documented in decision records and shown end to end in a narrated walkthrough.",
      cardOutcome:
        "A tested multi-tenant platform with audited support access and a zero-downtime API migration behind it.",
    },
  },
  {
    slug: "diaspora-connect",
    title: "DiasporaConnect",
    description:
      "A three-sided marketplace for Kosovo's diaspora to look after family back home: pay bills, send gifts from local shops, book home services, share costs in a family wallet and get photo proof.",
    category: "Marketplace",
    tags: ["Next.js 15", "React 19", "TypeScript", "MongoDB", "Mongoose", "Zod"],
    github: "https://github.com/iligashi/albanian-diaspora-app-ka",
    demo: "https://disaspora-connect.vercel.app",
    image: "/work/diaspora-home.webp",
    highlights: ["Order state machines", "Ledger-backed wallets", "Hash-chained audit log", "Transactional outbox"],
    featured: true,
    caseStudy: {
      role: "Product, full-stack build, operations",
      context:
        "Many families in Kosovo are supported by relatives abroad through bank transfers, cash in summer and phone calls to check whether a bill was actually paid. Moving money for other people means every order, refund and wallet balance has to be exactly right, even when two siblings pay at the same moment.",
      cardChallenge:
        "Money moves between people abroad, local shops and families at home: every charge, refund and balance has to add up.",
      cardContribution:
        "Built the customer, vendor and operations apps, the order and payment engine, and the scheduled jobs that keep them consistent.",
      scope: [
        "Customers abroad save family members, pay utility bills, order gifts with delivery-area checks and book home services by time slot without double-booking.",
        "Family wallets shared by siblings, recurring plans from weekly to yearly, occasion reminders and a printable yearly report.",
        "Vendors apply, get approved, list products and services, accept orders and upload delivery photos only the people on the order can see.",
        "Operations approves vendors, settles bills with receipts, issues refunds and follows on-time delivery and business metrics.",
      ],
      decisions: [
        "Every status change goes through explicit order state machines; the UI renders its buttons from the same definitions, and every (from, to, actor) combination is tested.",
        "Status updates are atomic compare-and-set and edited records carry a version, so concurrent actions can never refund twice or silently overwrite each other.",
        "Money is integer minor units in a Money value object; prices are computed once on the server, checkouts are idempotent, and wallets are an append-only, numbered ledger reconciled by a scheduled job.",
        "Payments go through a provider interface with signed webhooks, a transactional outbox, leases, retries with backoff and dead-lettering.",
        "Admin changes are written to a hash-chained audit log before they run, admins need TOTP two-step sign-in, and permission tests call every server action as every role.",
      ],
      outcomeTitle: "Live pilot, built to scale out",
      outcome:
        "The pilot is live with gift delivery switched on; bills, bookings, plans and wallets are built and enabled per environment with feature flags, ready for a licensed local payment gateway.",
      cardOutcome: "A live pilot with a correctness-first money and order engine underneath.",
    },
  },
  {
    slug: "oneposters",
    title: "OnePosters",
    description:
      "A poster shop with a custom-print studio and a 2FA-protected staff admin, on Next.js 16 and Supabase with row-level security.",
    category: "E-commerce",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Vercel Blob", "Vitest", "Playwright"],
    github: "https://github.com/iligashi/oneposters",
    demo: "https://oneposters.vercel.app",
    image: "/work/oneposters-home.webp",
    gallery: [
      { src: "/work/oneposters-shop.webp", caption: "Live catalog with filters, sizes, frames and search" },
      {
        src: "/work/oneposters-studio.webp",
        caption: "Print studio: upload artwork, style it and preview it in a room mockup",
      },
    ],
    highlights: ["Postgres RLS", "Mandatory staff TOTP", "Atomic order function", "E2E tests in CI"],
    featured: true,
    caseStudy: {
      context:
        "A small print shop needs a storefront that feels like a brand, a way for customers to print their own artwork, and a back office its staff can use safely without a developer.",
      cardChallenge: "Customers upload their own artwork and pay; staff manage everything from one admin.",
      cardContribution: "Built the storefront, the print studio, the checkout and the staff admin on Supabase.",
      scope: [
        "Storefront with catalog, categories, sizes and frames, wishlist, recently viewed, search and server-validated promo codes.",
        "Print studio: upload artwork, adjust treatment, text and layout, preview it in a room mockup and order it as a custom print.",
        "Staff admin for products and galleries, orders with CSV export, customers, studio production queue, discounts, content, roles and an audit log.",
      ],
      decisions: [
        "Visitors can only read published data through Postgres row-level security; every write goes through an API route that checks origin, rate limit and staff role.",
        "Prices are recomputed on the server and each order is written by one create_order() database function in a single transaction.",
        "Owner, manager and support roles with mandatory TOTP two-factor for staff, uploads validated by file contents, CSP headers and an optional Turnstile bot check.",
        "Vitest unit tests and Playwright end-to-end tests of purchase and admin flows run in CI on every pull request, with a preview deployment per PR.",
      ],
      outcomeTitle: "Shipped and versioned",
      outcome:
        "The shop is live on Vercel with a tagged v1.0.0 release, and every change goes through CI and a preview deployment before it reaches production.",
      cardOutcome: "A live shop with a database-enforced security model and end-to-end tests.",
    },
  },
  {
    slug: "flux-dekor",
    title: "Flux Dekor",
    description:
      "E-commerce for a Kosovo furniture and decor retailer: a Next.js 16 storefront and admin back office on Supabase, with server-side pricing and atomic stock.",
    category: "E-commerce",
    tags: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Zod"],
    github: "https://github.com/iligashi/flux-dekor",
    image: "/work/fluks.png",
    featured: true,
    caseStudy: {
      context:
        "A growing catalog needs to make browsing and buying straightforward for customers, while giving the business a practical way to keep products, stock and orders up to date.",
      cardChallenge:
        "Customers need an easy route from a large catalog to an order, and the last item can't sell twice.",
      cardContribution: "Built the storefront, checkout and the admin back office in one Next.js app on Supabase.",
      scope: [
        "Catalog with categories and subcategories, search, filters (price, colour, material, stock, sale) and sorting.",
        "Guest and signed-in carts that merge on sign-in, wishlist, accounts and order history; checkout with cash on delivery or bank transfer.",
        "Admin dashboard with 30-day revenue, top sellers and low-stock alerts, an order pipeline, a product editor with drag-and-drop images, and a category tree.",
        "SEO and accessibility: sitemap, canonical URLs, JSON-LD product data, a skip link and reduced-motion support.",
      ],
      decisions: [
        "Two database clients: Server Components read with the anon key and the user's session so RLS applies; route handlers use the service role only after checking ownership or admin rights.",
        "One set of business rules shared by the UI and the order API, so the price shown is the price charged.",
        "Stock is reserved in Postgres before an order is written and released if it fails, so the last item can't be sold twice.",
        "Admin access checked three times (proxy, layout and every admin API route), Zod validation everywhere, strict CSP and HSTS, rate limits and upload signature checks.",
      ],
      outcomeTitle: "Commerce and operations in one app",
      outcome:
        "Product discovery, purchasing, stock and order management live in one codebase with a hardened security posture.",
      cardOutcome: "Connected discovery, checkout, stock and order management in one secure Next.js app.",
    },
  },
  {
    slug: "task-manager",
    title: "Task Manager",
    description:
      "A collaborative workspace with teams, Kanban boards, comments, attachments and role-based permissions.",
    category: "Full-stack",
    tags: ["Next.js 16", "TypeScript", "MongoDB", "Vercel Blob"],
    github: "https://github.com/iligashi/Task-Manager",
    illustration: "kanban",
    featured: true,
    caseStudy: {
      context:
        "Team work gets fragmented when planning, progress updates, and project conversations live in separate places.",
      cardChallenge: "Tasks, status updates, and team discussion often lose their shared context.",
      cardContribution: "Built teams, Kanban boards, task details, comments, attachments and role-based permissions.",
      scope: [
        "Created shared workspaces and Kanban boards for organizing team work.",
        "Added task details, comments, and file attachments stored in Vercel Blob to keep context alongside the work.",
        "Role-based permissions so team members only change what they're allowed to.",
      ],
      decisions: [
        "Used a board-based view to make status and next actions easy to scan.",
        "Kept collaboration features attached to tasks so discussions stay connected to their context.",
      ],
      outcomeTitle: "Shared context for team work",
      outcome:
        "The application gives teams a single place to plan work, follow progress, and exchange task-specific context.",
      cardOutcome: "Brought planning, progress updates, and task conversations into one shared workspace.",
    },
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description: "Location search with hourly and daily forecasts and charts that make weather data easy to scan.",
    category: "Dashboard",
    tags: ["Next.js", "React", "TypeScript", "Charts"],
    github: "https://github.com/iligashi/WeatherDashboard",
    demo: "https://weather-dashboard-chi-ten.vercel.app",
    image: "/work/weather.png",
  },
  {
    slug: "poliklinika",
    title: "Poliklinika Website",
    description: "A healthcare website to explore medical services, find doctors, and book appointments.",
    category: "Frontend",
    tags: ["React", "Tailwind CSS", "React Router"],
    github: "https://github.com/iligashi/Poliklinika",
    demo: "https://poliklinikaa.netlify.app/",
    image: "/work/poliklinika.png",
  },
  {
    slug: "programuesi-i-veturave",
    title: "Programuesi i Veturave",
    description:
      "A bilingual (Albanian/English) site for a car coding and feature activation service in Prishtinë, Tiranë and Durrës.",
    category: "Frontend",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/iligashi/programuesi-i-veturave",
    demo: "https://programuesiiveturave.netlify.app/",
    image: "/work/programuesi.png",
  },
  {
    slug: "nobel-venues",
    title: "Hotel Nobel",
    description:
      "The live website for Hotel Nobel, a luxury wedding and event venue in Drenas, Kosovo: three halls, menus, a gallery and reservations.",
    category: "Frontend",
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/iligashi/Nobel",
    demo: "https://hotelnobel-ks.com/",
    image: "/work/nobel.jpg",
  },
  {
    slug: "74-lounge-bar",
    title: "74 Lounge Bar",
    description:
      "A hospitality platform combining online ordering, table reservations, real-time messaging, and admin tools.",
    category: "Full-stack",
    tags: ["Next.js", "Express", "SQL"],
    github: "https://github.com/iligashi/74-lounge-bar",
    demo: "https://74loungebar.netlify.app/",
    image: "/work/lounge74.png",
  },
]
