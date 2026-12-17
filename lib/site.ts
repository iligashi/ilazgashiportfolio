export const profile = {
  name: "Ilaz Gashi",
  role: "Full-stack Engineer",
  location: "Prishtina, Kosovo",
  timezone: "Europe/Belgrade",
  email: "ilazgashi258@gmail.com",
  phone: "+383 49 732 127",
  phoneHref: "tel:+38349732127",
  github: "https://github.com/iligashi",
  linkedin: "https://www.linkedin.com/in/ilaz-gashi-a2b868259",
  site: "https://ilazgashi.vercel.app",
}

export const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const

export const stackMarquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "C#",
  ".NET",
  "ASP.NET Core",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Supabase",
  "Socket.IO",
  "Tailwind CSS",
  "Playwright",
  "Testcontainers",
  "Docker",
  "GitHub Actions",
  "Vercel",
]

export interface Role {
  title: string
  company: string
  location: string
  period: string
  summary: string
  points: string[]
}

export const experience: Role[] = [
  {
    title: "Co-founder & Full-stack Developer",
    company: "Nexora Agency LLC",
    location: "Prishtina",
    period: "Present",
    summary: "Own client products end to end, from scoping to production.",
    points: [
      "Turn business goals into technical scope, priorities and delivery plans with clients.",
      "Built MultiRent, a multi-company car rental SaaS, and migrated its API from Express to ASP.NET Core (.NET 10) route by route with no downtime.",
      "Design application architecture, data models and APIs, and build the interfaces on top of them.",
      "Plan where AI-assisted automation fits into client workflows.",
    ],
  },
  {
    title: "Freelance Full-stack Developer",
    company: "Independent",
    location: "Remote · international clients",
    period: "2023 — Present",
    summary: "Web products across commerce, hospitality, healthcare and events.",
    points: [
      "Built and launched client products including the Flux Dekor store, the OnePosters print shop and Hotel Nobel (hotelnobel-ks.com).",
      "Built across the stack: responsive UIs, REST APIs, auth and data-backed admin tools.",
    ],
  },
  {
    title: "AI Developer & Junior General Tech Engineer",
    company: "Digital School / Shkolla Digjitale",
    location: "Prishtina",
    period: "Nov 2024 — Present",
    summary: "Prototype AI automation for internal workflows and keep classroom tech running.",
    points: [
      "Find repetitive operational tasks and build AI-enabled automation for them.",
      "Support the rollout and day-to-day running of the school's digital platforms.",
    ],
  },
  {
    title: "BSc Computer Science and Engineering",
    company: "UBT — University for Business and Technology",
    location: "Prishtina",
    period: "2022 — 2025",
    summary: "Algorithms, data structures, databases and software engineering.",
    points: ["Capstone and team projects built in Java, Python and modern web stacks."],
  },
]

export interface Capability {
  title: string
  description: string
  tools: string[]
  proof: string
}

export const capabilities: Capability[] = [
  {
    title: "Product frontends",
    description:
      "Typed React and Next.js apps with server components, server state, routing and accessible, responsive UI.",
    tools: ["React", "Next.js", "TypeScript", "Server Components", "Redux Toolkit", "Tailwind CSS"],
    proof: "Per-company branded storefronts and back offices in MultiRent",
  },
  {
    title: "APIs & data",
    description:
      "REST APIs in Node.js and .NET with validation, auth and data models designed around how the product is used.",
    tools: ["Node.js", "Express", "C#", "ASP.NET Core", "Dapper", "PostgreSQL", "MySQL", "MongoDB"],
    proof: "MultiRent's API moved from Express to .NET 10 route by route, with parity tests in CI",
  },
  {
    title: "Multi-tenant SaaS",
    description: "One platform serving many companies, with tenant isolation, permissions and audited support access.",
    tools: ["Tenant isolation", "RBAC", "Branch scopes", "Subscription billing", "ADRs"],
    proof: "14 company roles and time-limited support sessions in MultiRent",
  },
  {
    title: "Correctness under load",
    description: "Money, bookings and orders that stay right when two people act at the same moment.",
    tools: ["Transactions", "Row locks", "Idempotency keys", "State machines", "Outbox", "Ledgers"],
    proof: "No double bookings in MultiRent; ledger-backed family wallets in DiasporaConnect",
  },
  {
    title: "Security",
    description: "Secure defaults from day one rather than patched in later.",
    tools: ["Row-level security", "TOTP 2FA", "httpOnly cookies", "CSRF", "Rate limiting", "Audit logs", "CSP"],
    proof: "Hash-chained audit log in DiasporaConnect; Postgres RLS and mandatory staff 2FA in OnePosters",
  },
  {
    title: "Real-time",
    description: "WebSocket features that share the same auth and access rules as the REST API.",
    tools: ["Socket.IO", "Presence", "Notifications"],
    proof: "Live chat with typing indicators, read receipts and online status in the Real Estate Marketplace",
  },
  {
    title: "Testing & delivery",
    description: "Automated tests at every level, CI on every push and reproducible environments.",
    tools: ["Jest", "Vitest", "xUnit", "Playwright", "Testcontainers", "GitHub Actions", "Docker"],
    proof: "HTTP integration tests against real MySQL in Docker, and Playwright end-to-end tests in CI",
  },
]
