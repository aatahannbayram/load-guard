# Load Guard Solutions — Public Site & Admin CRM

B2B site and admin CRM for **Load Guard Solutions**, an inflatable dunnage bag
(cargo airbag) manufacturer and exporter serving customers across Europe, MENA,
and the United States.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + TypeScript strict |
| Style | Tailwind CSS v4 + shadcn/ui + lucide-react |
| CMS | Payload CMS 3 (`/admin`) |
| Database | PostgreSQL (Supabase) |
| i18n | next-intl — `en` (default, `/`), `tr` (`/tr`) |
| Email | Resend (quote-request notifications) |
| Form | react-hook-form + zod |
| Animation | Framer Motion |
| Charts | recharts (`/panel` dashboard) |
| PDF | pdfkit (quote PDF generation) |
| AI | Anthropic API (content/translation/SEO assistants — human-approved output only) |
| Deployment | Hostinger |

## Setup

```bash
# 1) Install dependencies
npm install

# 2) Environment variables — copy .env.example and fill in real values
cp .env.example .env
#    DATABASE_URI  -> Supabase Postgres connection string (own dedicated project)
#    PAYLOAD_SECRET -> long random string (e.g. `openssl rand -hex 32`)
#    RESEND_API_KEY / ADMIN_NOTIFICATION_EMAIL -> email notifications (optional)

# 3) Apply the database schema (migrations)
npm run migrate

# 4) Dev server
npm run dev
#    Site:  http://localhost:3000  (/, /tr)
#    Admin: http://localhost:3000/admin  (creates the first admin user on login)
#    Panel: http://localhost:3000/panel  (admin/sales — CRM operations dashboard)

# 5) Sample content (generic industry blog posts)
npm run seed
```

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Dev server (`--no-server-fast-refresh`: Payload HMR compatibility) |
| `npm run build` | Production build |
| `npm run seed` | Loads sample blog content (idempotent — skips existing) |
| `npm run migrate` | Applies pending migrations to the database |
| `npm run migrate:create` | Generates a new migration after a schema change |
| `npm run generate:types` | Generates TS types from Payload collections (`src/payload-types.ts`) |
| `npm run generate:importmap` | Refreshes the Payload admin import map |
| `npm run lint` | ESLint |

## Project Structure

```
src/
├── app/
│   ├── [locale]/          # Public site (en/tr)
│   ├── (panel)/           # CRM operations dashboard (/panel)
│   └── (payload)/         # Payload admin (/admin) + REST/GraphQL API (/api)
├── collections/           # Payload collections (Companies/Contacts/Deals/Quotes/
│                           # Activities/Products/Documents/BlogPosts/Pages/Media/Users)
├── globals/               # Settings global (contact info, export info, analytics)
├── access/                # Role-based access helpers (admin/sales)
├── fields/                # Shared fields (SEO group, slug)
├── hooks/                 # Resend notifications, audit log
├── i18n/                  # next-intl routing/request/navigation
├── lib/quotes/             # Quote PDF generation
├── seed/                  # Sample content script
├── payload.config.ts      # Payload configuration
└── proxy.ts               # Locale routing (middleware)
messages/                  # en.json, tr.json translation files
```

## Important Notes

- **`.env` is never committed.** Template: `.env.example`.
- **Media:** uploaded images are converted to WebP automatically (multiple sizes);
  alt text is required.
- **Products & blog content:** the seeded products and blog posts use generic,
  industry-standard specs and educational content — review against real product
  data/certifications before public launch.
- **No fabricated claims:** production capacity, certifications, and testimonials
  are only ever shown when a real value is entered in the CMS — never invented.
