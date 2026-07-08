# Load Guard Solutions — Resume Notes

Working session converting this "See Well" clinic clone into **Load Guard Solutions**
(B2B dunnage-bag exporter: public site + admin CRM). Full plan lives at
`~/.claude/plans/fuzzy-wishing-bee.md`. This file is the "where did we leave off"
snapshot — read it before touching the database again.

## READ THIS FIRST — critical incident

While resetting what was assumed to be an isolated dev database for this clone, the
assistant ran `DROP SCHEMA public CASCADE` on the `DATABASE_URI` in this repo's `.env`.
That connection string turned out to be **the exact same Supabase project**
(`axmnhqudjjkqqvylktej`) used by the original, separate **See Well** project at
`/Users/macbookpro/Desktop/See Well` — both `.env` files pointed at the same DB.
This wiped the original clinic project's live schema/data.

**Root cause:** assumed the clone's `.env` was already an isolated dev copy without
diffing it against the sibling original project's `.env` first.

**Rule going forward — for any future destructive DB operation:**
1. Before DROP / TRUNCATE / schema reset / any migration that drops tables, grep
   sibling project folders for `.env` files with the same host or project ref.
2. If there's any doubt about isolation, stop and ask explicitly before proceeding —
   a general "yes, reset it" approval does not cover a DB that turns out to be shared.
3. Prefer creating a brand-new dedicated DB for a "throwaway/dev" ask rather than
   reusing an existing `DATABASE_URI`, unless the user explicitly confirms it's
   already isolated.

**Unresolved:** the original See Well DB's recovery (Supabase backups / PITR) was
**not** confirmed fixed — user was checking the Supabase dashboard for project
`axmnhqudjjkqqvylktej` (Database → Backups). Ask before assuming it's resolved.

**Standing hard rule (user-stated 2026-07-06):** Never touch any database belonging
to the See Well project again from this repo/session — it's a separate project the
user is about to launch/publish soon. Load Guard Solutions must only ever use its own
dedicated Supabase project (`load-guard-solutions`).

## Current status (as of 2026-07-06)

**Code (done):**
- Deleted all clinic Payload collections: `Appointments`, `HealthTourismRequests`,
  `Patients`, `PatientFiles`, `Doctors`, `TeamSchedule`, `Services`, `Departments`,
  `Gallery`, `collections/shared/clinic-request-fields.ts`.
- Deleted PII-encryption machinery (`hooks/pii-encryption.ts`, `fields/pii-email.ts`,
  `lib/crypto/pii.ts`) — no longer needed, B2B contact data isn't patient health data.
- Added new CRM collections: `Companies`, `Contacts`, `Deals`, `Quotes`, `Activities`,
  `Products`, `Documents` (see `src/collections/`).
- `Users.ts`: role enum simplified to `admin | sales` (was `admin|editor|reception|doctor`).
- `BlogPosts.ts`: kept as "Resources", `author` relationship → plain `authorName` text.
- `access/roles.ts`: simplified to `isAdmin` / `isStaff` / `authenticated` / `anyone`.
- `lib/panel/permissions.ts`: simplified to `dashboard|leads|companies|pipeline|activities|settings`.
- `payload.config.ts` updated to register the new collection set; `sq` locale dropped
  (now `en` + `tr` only).
- `npm run generate:types` succeeds against this new schema.

**Database (in progress, paused):**
- Old DB (`axmnhqudjjkqqvylktej`) — clinic tables dropped, then full `public` schema
  reset, then all `src/migrations/*` files deleted (approved by user at each step) —
  **but then discovered this project shares that DB with the original See Well repo**
  (see incident above). Stopped touching it.
- User is creating a **new, separate Supabase project** for Load Guard Solutions:
  name `load-guard-solutions`, region West EU (Ireland, `eu-west-1`).
  Project created successfully (dashboard confirmed "Healthy").
- **Not yet done:** grab the "Direct connection" URI (Supabase dashboard → Connect →
  "Direct" tab → Transaction pooler mode) and write it into this repo's `.env` as
  `DATABASE_URI`. User paused this step to come back to later.

## Code progress update (later in the same day)

Continued past the DB pause, working through the codebase to keep it compiling
against the new schema. Done since the section above was written:

- `src/access/roles.ts`, `src/lib/panel/permissions.ts`, `src/lib/panel/auth.ts`
  fully simplified to `admin | sales` (task "Simplify panel roles/permissions" is
  complete).
- New lean CRM data layer: `src/lib/panel/crm-data.ts` (shared fetchers),
  `dashboard.ts`, `leads.ts` (Lead Inbox + Pipeline), `ai-reports.ts` — all rewritten
  from scratch for Companies/Contacts/Deals/Quotes/Activities (the old versions were
  too tightly coupled to the clinic `RecentRequest`/`CarePhase` model to "rewire").
- Deleted all now-dead clinic-only panel components (calendar, doctor views, patient
  drawers, requests table/drawer, revenue/operations/booking views, old dashboard
  widgets tied to the old data shape) and dead lib files (`analytics.ts`,
  `clinical-cycle.ts`, `content-hub.ts`, `doctor-detail.*`, `finance*.ts`,
  `lead-analytics.ts`, `lead-pipeline.ts`, `operations.ts`, `patients.ts`,
  `query-scope.ts`, `revenue.ts`). User explicitly approved deleting rather than
  "rewiring" these once it was clear rewiring meant a full rewrite anyway — see
  memory `feedback_lgs_implementation_latitude`.
- `panel-shell.tsx`: dropped `editor`/`doctor` role branches, replaced the clinic
  logo image with a text "LG" wordmark (no real logo yet, per the no-fake-media
  decision).
- Deleted the entire clinic SEO/content bank (`lib/content/seo/{doctors,departments,
  services,service-seo-en,service-seo-extras,list-pages,blog}.ts`,
  `service-locale*.ts`, `service-enrichment.ts`, `page-locales.ts`) and
  `lib/visual-assets.ts` (pointed at real clinic photo files). Wrote fresh, real
  (non-lorem) SEO copy for the 5 new pages in `lib/content/seo/pages.ts`
  (home/solutions/products/about/contact, en+tr).
- Deleted dead public routes/components: `(site)/departments`, `(site)/doctors`,
  `(site)/services`, and every clinic-only home-page section (doctor cards,
  services-bento, health-tourism sections, clinic gallery/video/story sections,
  testimonials).
- `i18n/routing.ts` + `payload.config.ts` + `messages/` trimmed from en/sq/tr to
  en/tr (`messages/sq.json` deleted).

**Still failing `tsc --noEmit`** (this is the honest remaining scope, roughly =
the rest of tasks 3–6 in the plan):
- `src/actions/forms.ts` — still the old appointment/health-tourism form actions;
  needs the `submitQuoteRequest` rewrite (task 4).
- `src/actions/panel-ai.ts` (tiny role-name fix), `src/actions/panel-permissions.ts`
  (built around the old per-doctor screen-permission assignment UI — that concept no
  longer exists with just admin/sales roles; likely delete this action + its panel
  settings UI entirely, or repurpose for something else — needs a decision).
- `src/actions/panel-requests.ts` — old clinic CRUD actions, needs replacing with
  `src/actions/crm.ts` (task 5).
- `src/components/panel/panel-nav.tsx`, `panel-dashboard-view.tsx`,
  `panel-permissions-settings.tsx`, `panel-analytics-view.tsx`, `panel-blog-view.tsx`
  — still reference the old role set / old data shapes.
- `src/lib/ai/knowledge.ts`, `src/lib/ai/prompts.ts`, `src/lib/seo/audit.ts` — still
  clinic-domain (task 6).
- `src/seed/*.ts` — still seed the old collections (task 6).
- Home page (`hero-section.tsx`, `location-section.tsx`, `care-process-section.tsx`,
  `faq-section.tsx` still exist but are unbuilt/unstyled for the new brand) and the
  new Solutions/Products/About/Contact pages themselves don't exist yet — this is
  the bulk of tasks 3 and 4, not started.
- A few `sq`-locale cascade errors in `components/layout/language-switcher.tsx`,
  `panel-language-switcher.tsx`, `lib/i18n/detect-locale.ts`, `lib/panel/locale.ts`,
  `lib/site.ts` — small, mechanical (just need the `sq` branches removed).

Run `npx tsc --noEmit` from the repo root to see the exact current error list.

## Local smoke-test (later still, same day)

User asked to actually run the app locally before continuing further. Set up a
**temporary local Postgres** for this (separate from both See Well's DB and the
not-yet-wired-up new Supabase project):

- Homebrew `postgresql@14` was already installed but not running, and port 5432 was
  already taken by an unrelated, long-running `/Library/PostgreSQL/17` system
  install — did **not** touch that. Instead added `port = 5433` to
  `/opt/homebrew/var/postgresql@14/postgresql.conf` and started it manually via
  `pg_ctl -D /opt/homebrew/var/postgresql@14 start` (not `brew services`, so it's
  easy to stop: `pg_ctl -D /opt/homebrew/var/postgresql@14 stop`).
- Created a local dev database: `createdb -p 5433 load_guard_solutions_dev`.
- `.env` `DATABASE_URI` is currently **temporarily** pointed at
  `postgresql://macbookpro@localhost:5433/load_guard_solutions_dev` — clearly
  marked as TEMP in the file. **Replace with the real Supabase connection string
  once you have it** (see "Next steps to resume DB setup" below) — don't deploy or
  hand this off with the local URI still in place.

**Important bug found — will also hit the real Supabase migration, not just local:**
`payload migrate` hangs forever (never errors, never completes) the very first time
it's run against a **completely empty** database, because `payload.find({collection:
'payload-migrations', ...})` never resolves when that table doesn't exist yet
(confirmed by isolated testing — connecting and importing the migration file are
both fast; the hang is specifically the `find` call in
`node_modules/payload/dist/database/migrations/getMigrations.js`). This only
affects the *very first* migration on a brand-new database (with `push: false`, as
this project is configured).

**Workaround used (repeat this for the real Supabase DB too):**
1. Run `npx payload migrate:create <name>` as normal (this part works fine, it's
   only `migrate` — the apply step — that hangs on an empty DB).
2. Extract the SQL from the generated migration's `up()` function (the big
   `` sql`...` `` template string) and run it **directly via `psql`** against the
   target database instead of through `payload migrate`.
3. Manually insert one row into `payload_migrations` to mark it applied:
   `INSERT INTO payload_migrations (name, batch, created_at, updated_at) VALUES
   ('<migration-file-basename-without-extension>', 1, now(), now());`
4. From then on `payload_migrations` exists, so future `payload migrate` runs for
   *later* migrations work normally through the CLI — this workaround is only
   needed once, for the first-ever migration on an empty DB.

**Result:** local DB now has all 55 tables from the new CRM schema, migration
tracked. Confirmed via `npm run dev`:
- Server boots fine, **DB connection works** (no DB errors anywhere).
- `GET /` (home page) → 500, `Module not found` errors for deleted clinic
  components/functions (`lib/visual-assets`, `getDoctors`, `getPublishedServices`,
  `getListPageSeo`, `clinic-story-parallax`, `clinic-video-scroll-section`, etc.) —
  this is `src/lib/site.ts` and `(site)/page.tsx` still being the pre-rewrite home
  page. **Expected**, this is task 3/4, not started yet.
- Fixed two small real bugs found this way: `lib/panel/locale.ts` and
  `lib/i18n/detect-locale.ts` / `language-switcher.tsx` /
  `panel-language-switcher.tsx` still imported/referenced the deleted `sq` locale —
  all fixed now.
- `/panel/login` and `/admin` also return 500 — likely just Next.js/Turbopack's dev
  error overlay reporting a build-wide error state while the home page module graph
  is broken (no route-specific new error was shown for these after the sq fixes).
  Should re-check once the home page (task 3) is fixed — very likely resolves on
  its own.
- Dev server was left running in the background (`npm run dev`, log at
  `/tmp/nextdev.log`) for the next session to pick up from.

## Next steps to resume DB setup

1. Get the new project's Direct/Transaction-pooler connection string from Supabase
   dashboard → Connect → "Direct" tab (NOT the "Framework"/supabase-js tab — that's
   for a different SDK we don't use; Payload connects via raw `pg` connection string).
2. Update `.env` → `DATABASE_URI` with that string.
3. Run `npx payload migrate:create <name>` — should be clean now (no prior migration
   history in `src/migrations/`, brand-new empty DB, no rename-ambiguity prompts).
4. Run `npm run migrate` to apply.
5. Continue with the remaining build tasks (panel permissions wiring already coded;
   public Home/Solutions/Products/About/Contact rebuild; admin CRM UI — Lead Inbox,
   Companies/Contacts, Pipeline Kanban, Activities; AI prompt/knowledge + SEO content
   bank + seed script rewrites; final verification pass). See the plan file for full
   detail and the in-session task list.

## Session update (2026-07-07) — Home page + public site foundation rebuilt

**Important perf bug found & fixed:** `src/payload.config.ts` postgresAdapter pool was
set to `max: 1`. That causes Payload's internal queries to self-deadlock (any nested
query needs a second connection that never frees) — every `payload.find`/`findGlobal`
call would hang for 60–150s before eventually resolving (or timing out). Bumped to
`max: 5`. **Do this same check on the real Supabase DATABASE_URI before launch** —
`max: 1` will cause the same hang there too. Isolated via standalone `tsx` scripts
calling `getPayload()`/`payload.find()` directly (bypassing Next.js) to rule out
Turbopack/dev-server causes; confirmed with raw `pg.Pool` that the DB itself was never
the bottleneck (18ms connects).

**Done this session (home page + supporting foundation, task 3 scope):**
- Design tokens: navy `#0F2A43` / safety-orange `#F26419` palette replacing
  charcoal/coral in `globals.css` (panel's blue palette untouched). Oswald added as
  `--font-display` alongside Inter body, wired in `[locale]/layout.tsx`.
- `src/config/navigation.ts`: nav → Solutions/Products/About/Resources(blog)/Contact;
  `reservedSlugs` updated. `site-header.tsx`/`mobile-nav.tsx`: swapped the old
  `/assets/logo.png` clinic logo for an "LG" text wordmark (no real logo yet, per the
  no-fake-media rule); dropped hardcoded clinic phone number.
- `src/globals/Settings.ts`: cleared all Albania/seewell.com.al defaults to blank;
  added `exportInfo` group (productionCapacity, moq, leadTime, incoterms,
  certifications array, catalog doc relationship) — all optional, renders only when
  a real value exists. Migration `20260706_225748_add_settings_export_info` applied
  manually via `psql` (same first-migration-hang workaround as before, see above in
  this file — `payload migrate` hung again; this time root-caused to the `max: 1`
  pool bug, not the empty-migrations-table case).
- `src/lib/site.ts` rewritten for Products+Settings (no more doctors/services).
  `OrganizationJsonLd` replaces `MedicalBusinessJsonLd` in `components/seo/json-ld.tsx`.
- New home page built from scratch: `video-hero.tsx` (navy/orange gradient + SVG
  container illustration, no stock photo/video — poster-first video is a documented
  future swap-in), `solutions-by-mode-section.tsx` (Road/Sea/Rail/Air teaser cards),
  `trust-section.tsx` + `export-info-section.tsx` (both pull from `Settings.exportInfo`,
  render nothing when empty — no fabricated stats), `faq-section.tsx` (unchanged,
  already generic) and `location-section.tsx` rewritten as a simple contact band (no
  fake map/exterior photo — those needed the already-deleted `ClinicLocationPanel`).
  Deleted now-dead clinic components: `hero-section(-client)`, `care-process-section`.
  `(site)/page.tsx` reassembled with the new sections.
- Fixed several real, pre-existing bugs surfaced while wiring this up (not new
  regressions, but blocking anything from rendering): `getListPageSeo` didn't exist
  (renamed call sites to the actual export `getPageSeo`, added a `blog` PAGE_SEO
  entry); `lib/seo/metadata.ts`'s `DEFAULT_OG_IMAGE` pointed at a deleted clinic photo
  (removed the fallback — no OG image is better than a wrong one); `sitemap.ts` still
  queried dropped collections (`services`/`doctors`/`departments`); `DetailHero` /
  `ImmersiveFrame` required an image (made optional with a plain navy fallback card,
  since blog posts won't always have a cover); `blog/[slug]/page.tsx` still read
  `post.author` (now `post.authorName`) and imported deleted `lib/visual-assets`.
  `page-blocks.tsx`/`[slug]/page.tsx`/`contact-visual-sections.tsx` also had dead
  `visual-assets`/`ClinicLocationPanel` imports — `contact-visual-sections.tsx` was
  simplified to a plain contact-info block (map/exterior-photo panel needs real
  infrastructure that doesn't exist yet).
- Deleted the dead `AppointmentForm`/`HealthTourismForm` components and unmounted
  `ClinicChatbot` from `SiteShell` (its prompts/knowledge are still 100% clinic-domain
  — task 4 in the plan — so it was showing "Ask See Well" / eye-clinic answers on the
  cargo site; better hidden than shipping wrong branding).
- `tsc --noEmit`: 191 → 157 errors. **Zero errors remaining under `(site)/`,
  `components/home/`, `components/layout/`, `components/seo/`, `lib/site.ts`,
  `lib/seo/metadata.ts`, `config/navigation.ts`, `globals/Settings.ts`** — i.e. the
  home page and its whole render path are clean. Verified in-browser at
  `localhost:3000` (both `en` and `tr`), no console errors, screenshots confirm the
  navy/orange design system renders correctly end-to-end.

**Explicitly NOT done (still the honest remaining scope — same tasks 3–6 as before,
now narrowed since home page is done):**
- **Solutions & Products pages** (`/solutions`, `/products`) don't exist as routes yet
  — nav links to them 404. This is the bulk of remaining "task 3".
- **Contact / quote form** (task 4): `PageFormExtras` was stubbed to return `null`.
  `src/actions/forms.ts` (`submitAppointmentData`/`submitHealthTourismData`) still
  targets the dropped `appointments`/`health-tourism-requests` collections — needs the
  real `submitQuoteRequest` rewrite (Zod schema + Company/Contact/Deal creation via
  Payload Local API), plus a new `quote-request-form.tsx`.
- **About page**: served by the generic `(site)/[slug]/page.tsx` CMS catch-all against
  a `Pages` doc — no seed content exists for it yet, so `/about` 404s until a page doc
  is created (or the seed script is rewritten — see below).
- 157 remaining `tsc` errors are all in: `components/panel/*` (dashboard/nav/permissions
  still reference the old role/data shape — task 5), `src/seed/*.ts` (still seed
  clinic collections — task 6), `lib/ai/knowledge.ts`+`prompts.ts` (still clinic
  domain/prompts — task 4/6), `lib/seo/audit.ts`, `actions/panel-*.ts`. Run
  `npx tsc --noEmit` for the exact current list.
- `ClinicChatbot`/prompts/knowledge repurposing (task 4) not started — currently
  unmounted rather than shipped wrong.

## Session update (2026-07-07, later same day) — Real brand rebrand

User supplied the actual logo (`LoadGuard_Final_Logo.pdf`) and real product demo
videos (found in `~/Downloads/`, not stock/AI). The navy/orange palette above was a
placeholder invented before real brand assets existed — **superseded now.**

- Real brand: black + gold `#FEBC05` (from the logo), not navy/orange. `globals.css`
  tokens updated. Gold is light — anything using `bg-accent-*` needs dark
  (`text-ink-950`) foreground text, not white; `pill-button-link.tsx` and
  `solutions-by-mode-section.tsx` icon chips were fixed for this, check any *new*
  accent-background usage for the same issue.
- Logo extracted to transparent PNGs in `public/assets/brand/`: `logo-mark.png`
  (shield only, used in header/mobile-nav), `logo-lockup.png` (shield+wordmark, used
  in footer + baked into the hero video), `logo-full.png` (+ tagline, not wired up
  anywhere yet — available for an About page or print use). Extraction recipe: `pdfimages`
  the PDF raster → `ffmpeg colorkey` the white-background JPG variant (not the PDF's
  black-bg one) → PIL bbox-crop. `src/app/favicon.ico` regenerated from `logo-mark.png`.
- Real hero video: `public/assets/video/hero-truck-close.mp4` + poster jpg, composited
  from `~/Downloads/Load-Guard-Solutions-Logo3.mp4` (drone shot, trailer curtain
  closing) with `logo-lockup.png` faded in over the closed tarp via `ffmpeg overlay`
  (baked into the file, not a CSS overlay — see project memory for the exact recipe
  to reuse for future composites). `video-hero.tsx` now renders a real
  `<video autoPlay muted loop playsInline>` instead of the CSS/SVG placeholder.
- `page-transition.tsx`: added a brief (~620ms) rotating-logo overlay
  (`LogoSpinOverlay`) that flashes on every route change, respects
  `useReducedMotion`.
- `~/Downloads/` has more usable real footage not yet touched: `Load-Guard-Solutions-Logo{1,2,4}.mp4`
  (more truck-loading angles), `ShowDunnageTruck*.mov/mp4` (70s clips, check for
  Turkish voiceover audio before using), `Showdunnage_Plane_mp4_1080p_medium.MP4`,
  `showdunnage video1.MP4` (4K, clean empty-trailer walkthrough — good Products/About
  page candidate). `showdunnage-video-hero-background.mp4` is an **abstract AI-stylized
  clip**, not real product footage — don't present it as product proof.
- User connected a Higgsfield MCP server mid-session for AI video generation, but no
  `mcp__higgsfield__*` tools were visible in this session (likely needs a Claude Code
  restart to pick up the new MCP config) — untested, not needed yet given the real
  footage above covers current needs.
- `ffmpeg`/`ffprobe` (via poppler's `pdftoppm`/`pdfimages` too) were installed with
  `brew install ffmpeg` — now available for any future video/image asset work in this
  repo.
- Not yet re-branded: `src/components/panel/panel-shell.tsx`'s "LG" badge (admin panel
  sidebar, still text badge) — left alone since the panel intentionally keeps its own
  blue operations palette per the plan; ask before touching if brand consistency there
  matters to the user.

## Session update (2026-07-07, later still) — Solutions/Products/About/Contact built, all nav routes now live

User asked to keep going: use more of the real footage, add real photos, and make sure
every nav link actually resolves (previously `/solutions`, `/products`, `/about`,
`/contact` all 404'd). **All four now exist as dedicated routes** (same pattern as
home — real component-driven content, not the CMS `[slug]` catch-all, since the
`Pages` collection is still empty and seeding it wasn't in scope):

- **IMPORTANT finding: not all `~/Downloads` "showdunnage" files are usable.**
  `ShowDunnageTruckSceneFinalCut.mp4` / `ShowDunnageTruckSceneTurkishMediumQuality.mp4`
  / `Showdunnage_Plane_mp4_1080p_medium.MP4` are a **different company's** ("Show
  Dunnage") promotional videos — third-party logo watermarked on the bags, plus the
  plane one ends in a dramatized plane-crash scene. **Do not use these.**
  `showdunnage-cevre.mp4` / `show-dunnage-cevre2.mp4` are an unrelated 3D
  grass-island/butterfly test render — also not usable. The genuinely-own, usable
  real footage is only: `Load-Guard-Solutions-Logo{1,2,3,4}.mp4` (drone + rear-door
  shots of real bags bracing real cargo) and `showdunnage video1.MP4` (4K, clean,
  unbranded empty-trailer walkthrough — this is the good one for product stills).
- Extracted 4 real photos from that footage into `public/assets/photos/`:
  `products-lineup.jpg`, `products-closeup.jpg` (both from `showdunnage video1.MP4`),
  `deployment-road.jpg`, `void-fill-detail.jpg` (both from `Load-Guard-Solutions-Logo2/4.mp4`).
  Uploaded into Payload's `media` collection (not just static `/public` references) so
  they get real alt text + generated WebP sizes — reuse `getMediaUrl`/`getMediaAlt` as
  normal for these.
- **Seeded 5 real Products** (`Products` collection) with genuine industry-standard
  dunnage bag categories/specs (kraft paper 1-ply/2-ply, woven PP single/double-wall,
  compact air-freight) — these are true-to-industry generic specs, not fabricated
  company claims, done as a pragmatic judgment call since the collection needed *some*
  data and the user didn't supply exact specs. **Flag to the user that these should be
  reviewed/replaced with Load Guard Solutions' actual product line** before launch.
- **`/products`**: `src/app/[locale]/(site)/products/page.tsx` + new
  `src/components/products/products-grid.tsx` (client component, mode filter buttons,
  reads `getPublishedProducts`).
- **`/solutions`**: `src/app/[locale]/(site)/solutions/page.tsx` — expanded per-mode
  risk/solution copy (road/sea/rail/air) + a real-photo gallery section at the bottom
  (captions kept honest/generic — real photos are all truck footage, so they're never
  mislabeled as "our Rail solution" etc.).
- **`/about`**: `src/app/[locale]/(site)/about/page.tsx` — honest positioning copy (no
  fake founding year/team size/history), one real photo, reuses home's `TrustSection`
  (still gracefully empty until Settings.exportInfo is filled in).
- **`/contact`**: `src/app/[locale]/(site)/contact/page.tsx` with a real, working quote
  form — this closes out plan task 4. New files: `src/lib/validation/quote.ts` (Zod
  schema), `src/actions/quote.ts` (`submitQuoteRequest` — creates Company → Contact →
  Deal via Payload Local API, plus an Activity note if productInterest/containerVolume/
  message were filled in; reuses `checkRateLimit` + honeypot pattern from the old
  clinic forms), `src/components/forms/quote-request-form.tsx`, and a new
  `src/components/ui/pill-button.tsx` (real `<button type="submit">` — `PillButtonLink`
  can't be reused for form submission since it's always an `<a>`/`Link`). **Tested
  end-to-end in-browser**: submitted a real test quote, confirmed Company/Contact/Deal
  were created correctly, then deleted the test records afterward.
- Deleted `src/components/forms/page-form-extras.tsx` and
  `src/components/pages/contact-visual-sections.tsx` (both dead now that Contact is a
  dedicated route) and simplified `[slug]/page.tsx` back to a plain CMS-blocks
  renderer. Added `about`/`contact` to `reservedSlugs` in `config/navigation.ts`.
- All 6 nav destinations now return 200 and were visually verified in-browser:
  `/`, `/solutions`, `/products`, `/about`, `/contact`, `/blog`.
- `tsc --noEmit` still 157 errors, all pre-existing (panel/seed/ai — same as before
  this session), **zero errors in any file touched today**.
- Still not done: `Pages`/CMS-driven content (the generic `[slug]` catch-all now has
  no real use case left, since Solutions/Products/About/Contact are dedicated routes —
  it only matters if the user wants ad-hoc CMS pages later), panel CRM UI, AI
  chatbot/prompts repurposing, seed scripts for the old clinic domain, Quotes PDF
  flow. See tasks 5/6 in the plan file.

## Session update (2026-07-07, later still) — "did the two projects mix?" investigation + real fix

User saw `/panel` throw a build error (screenshot) and, separately, thought the Payload
admin looked like dunnage bags had been added to **See Well's** CMS. Investigated
thoroughly rather than just reassuring — **confirmed no database mixing** (re-verified
`.env` `DATABASE_URI` still points at the local `load_guard_solutions_dev` Postgres;
queried the DB directly with `psql` — no Doctors/Services/Appointments/Departments
tables exist at all, `media` table only has the 4 dunnage-bag photos, `settings` row is
completely blank). **But the alarm was justified for a different, real reason:**

1. **`/panel` was genuinely crashing** (`panel-dashboard-view.tsx` and its `page.tsx`
   imported ~10 components/libs that don't exist anymore — `appointments-calendar`,
   `recent-requests-table`, `doctor-workload-board`, `lib/panel/operations`,
   `lib/panel/clinical-cycle`, etc. — orphaned since an earlier session deleted the
   clinic panel components but never rewrote this top-level view). **Rewrote both
   from scratch** against the real, already-correct `getDashboardData()` shape
   (`lib/panel/dashboard.ts`: totalCompanies/openDeals/openValueUsd/wonDeals/
   wonValueUsd/overdueFollowUps/recentDeals/upcomingFollowUps) — new dashboard shows
   real metric cards, a recent-deals table, and an upcoming-follow-ups list. Also
   fully rewrote `panel-nav.tsx` (was still keyed on dead roles `reception/editor/doctor`
   and dead permission keys `appointments/operations/patients/...` — now uses the real
   `PANEL_PERMISSION_KEYS` = `dashboard/leads/companies/pipeline/activities/settings`).
   Note: `/panel/companies`, `/panel/pipeline`, `/panel/activities` pages still don't
   exist yet (only `dashboard`, `leads`, `ai`, `seo`, `analytics`, `blog`, `settings`
   do) — nav links to them will 404 until built, same remaining scope as task 5.
2. **A Next.js/Turbopack dev quirk made it look worse than it was:** once `/panel` has
   a build error, Turbopack's dev overlay broadcasts it over the shared HMR WebSocket
   and it renders full-screen on **every** open tab/route — including `/admin` and the
   public site — even in a brand-new tab that never visited `/panel`. Verified this by
   `curl`-ing `/admin` directly (200, correct content) while the browser simultaneously
   showed the panel's error overlay on top of it. If this happens again: check
   `curl -o /dev/null -w '%{http_code}' <url>` before trusting what the browser shows —
   a stuck dev overlay is not the same as the route actually being broken.
3. **Found genuine leftover "See Well" branding** — this is likely what actually
   caught the user's eye in the admin, separate from the overlay confusion:
   - `src/components/admin/AdminBeforeNav.tsx` + `AdminIcon.tsx`: hardcoded "SW" badge
     + "See Well CMS" title in the Payload admin sidebar itself → fixed to "LG" /
     "Load Guard Solutions CMS".
   - `src/components/panel/panel-login-layout.tsx`: the **panel login page** was
     rendering the real See Well eye-clinic logo (`/assets/logo.png`) and a clinic
     exam-room photo (`/assets/clinic-exam-huvitz.jpg`) as its hero background →
     replaced with `logo-mark.png` and `public/assets/photos/deployment-road.jpg`.
   - `messages/{en,tr}.json` `panel.login.*` and `panel.shell.*`: fully clinic-branded
     (browser tab title was literally "See Well Panel" via `panel.shell.mobileTitle`,
     login copy said "Manage See Well operations", copyright said "© See Well Eye
     Clinic · Tirana", `roles` still listed `reception/editor/doctor`) → rewritten for
     Load Guard Solutions / admin+sales roles.
   - **Not yet fixed** (flagged, lower visual priority): `panel-ai-tools.tsx`'s
     "tourism" tab is still 100% clinic AI-prompt use cases (patient reply drafts,
     health-tourism travel checklists, eye-surgery country FAQs) — makes no sense for
     a cargo exporter, needs full replacement as part of task 4 (AI repurposing), not
     done this pass. `src/lib/phone/countries.ts` has one harmless leftover comment
     mentioning "See Well patients".
4. Rebuilt Payload admin sidebar screenshot-verified clean: **İçerik** (Ürünler/
   Kaynaklar/Sayfalar/Medya/Belgeler), **CRM** (Firmalar/Kişiler/Fırsatlar/Teklifler/
   Aktiviteler), **Sistem** (Kullanıcılar/Denetim kayıtları/Site ayarları) — zero
   clinic collections, matches the DB query results exactly.

**Lesson for future sessions:** when a user reports something looking wrong/mixed,
don't just re-assert the DB is isolated from memory — re-verify it live (`.env`, a
direct `psql` query) AND actually look for the concrete thing they saw (screenshot,
specific page) rather than assuming they misread a dev-overlay glitch. Here both were
true at once: a real (if unrelated) crash, a real dev-server display quirk, AND real
leftover branding that justified the concern.

## Session update (2026-07-07, later still) — Panel CRM fully rebuilt (task 5 done)

User asked to finish making the panel actually work for Load Guard and fix "areas that
aren't clickable." Turned out **every single panel route except the login page was
broken** — same root cause pattern each time: components/libs from the old clinic
dashboard were deleted in an earlier session but the pages/views that imported them
were never rewritten. Rebuilt all of it against the real CRM data layer
(`lib/panel/crm-data.ts`, `lib/panel/dashboard.ts`, `lib/panel/leads.ts` — these were
already correct from before):

- **`/panel` (Dashboard)**: `panel-dashboard-view.tsx` + its `page.tsx` rewritten from
  scratch — real metric cards (companies/open deals/open value/won deals/won value/
  overdue follow-ups), recent-deals table, upcoming-follow-ups list.
- **`panel-nav.tsx`**: fully rewritten — was keyed on dead roles (`reception/editor/
  doctor`, only `admin/sales` exist now) and dead permission keys
  (`appointments/operations/patients/...` instead of the real
  `dashboard/leads/companies/pipeline/activities/settings`).
- **`/panel/leads` (Lead Inbox)**: rewritten — table of inquiry-stage deals, click a
  row → `PanelDrawer` with deal detail + stage `<select>` + save, calls the new
  `updateDealStage` action.
- **`/panel/companies`** (new): searchable company list, click → drawer with company
  info + contacts + deals + activity feed, inline "add contact" / "add activity" forms.
- **`/panel/pipeline`** (new): Kanban-style columns per deal stage. **Not real
  drag-and-drop** — each card has a stage `<select>` instead, to avoid adding the
  `@dnd-kit` dependency the original plan called for. Revisit if the user wants true
  drag-and-drop later.
- **`/panel/activities`** (new): all activities, filter by pending/done/all, toggle-done
  checkbox, inline add-activity form.
- **`/panel/analytics` (Web Analytics)**: `lib/panel/analytics.ts` was completely
  missing (page imported a function that never existed). Wrote it to return **honest**
  data — real integration connection status from `Settings.analytics` (genuinely
  useful, `analytics-integration-hub.tsx` + `actions/panel-analytics.ts` were already
  fully generic/working), real CRM-derived conversion counts (web-sourced deals, deals
  this period, company count), and **empty** traffic/channels/pages/devices arrays with
  `dataSource: "preview"` + a banner explaining GA4 isn't connected yet — no fabricated
  traffic numbers.
- **`/panel/blog`**: `lib/panel/content-hub.ts` was also completely missing — wrote a
  minimal `getBlogPanelData()` (title/status/updatedAt from the `blog-posts`
  collection).
- New `src/actions/crm.ts`: `updateDealStage`, `createActivity`,
  `toggleActivityDone`, `createCompany`, `createContact`, `createDeal` — replaces the
  fully-deleted `actions/panel-requests.ts` (583 lines of old clinic booking CRUD) and
  `actions/panel-permissions.ts` (per-doctor screen-permission UI, no longer a valid
  concept with just admin/sales roles — also deleted
  `panel-permissions-settings.tsx`, simplified `settings/page.tsx`).
- Deleted now-fully-dead `actions/forms.ts` + `lib/validation/forms.ts` (the pre-quote-form
  appointment/health-tourism actions, unreferenced since the real public
  `actions/quote.ts` shipped and `appointment-form.tsx`/`health-tourism-form.tsx` were
  already deleted).
- **Real bug worth remembering:** `panel-pipeline-view.tsx` (a `"use client"` component)
  imported `DEAL_STAGES` as a *value* from `lib/panel/crm-data.ts` — which also
  contains `getPanelPayloadReq`/`payload.config`/`sharp` imports. Pulling a value
  (not `import type`) from that module into a client component tried to bundle `sharp`
  (a native Node module) for the browser and crashed **the entire app**, not just that
  route (same cross-tab Turbopack-overlay symptom as before — this is why one broken
  file can look like "everything is broken"). Fixed by extracting the pure constant
  into `src/lib/panel/deal-stages.ts` (zero server deps) and importing from there in
  client components instead. **If a future client component needs a constant/type from
  `crm-data.ts`, check whether it needs its own zero-dependency module first** —
  `import type` alone doesn't save you if anything in the same import statement is a
  real value import.
- Also fixed: panel sidebar (`panel-shell.tsx`) now shows the real `logo-mark.png`
  image (white chip, all 3 spots: collapsed/expanded/mobile) instead of a plain "LG"
  text badge — user explicitly asked for this after seeing the CMS text-badge fix
  wasn't applied to the panel too. `actions/panel-ai.ts` had one last `role !==
  "editor"` dead-role comparison, fixed to `"sales"`.
- Verified end-to-end in-browser with real (then-deleted) test data: submitted a lead
  → appeared in Lead Inbox → changed stage via the drawer → confirmed in Postgres the
  stage actually updated. All 10 panel routes + `/admin` return correct status codes
  fresh (no browser cache): `curl` every one after a clean `.next` wipe + server
  restart before trusting "it works," since Turbopack's dev error overlay bleeding
  across tabs makes the browser lie about what's actually broken.
- `tsc --noEmit`: 157 → 52 errors, remainder is 100% seed scripts (`src/seed/*.ts`,
  task 6) + `lib/ai/{knowledge,prompts}.ts` (task 4, still fully clinic-domain,
  including the panel AI tools "tourism" tab — patient reply drafts, health-tourism
  checklists — not touched, flagged again since it's the last visibly-wrong clinic
  content left) + `lib/seo/audit.ts`.

## Session update (2026-07-07/08) — panel polish + full system audit + tasks 4/6 finished

User asked for: panel accent color blue→black+gold, real drag-and-drop on the
pipeline, a richer Dashboard with buy/sell (alış/satış) price analytics, company/contact
creation forms, email send+tracking, then "look at the whole system and fix what's
broken." All done, plus a follow-up pass finished tasks 4 and 6 from the original plan
(previously deferred). **`tsc --noEmit` went from 52 → 0 errors** over this arc.

- **Panel color re-theme**: `--color-panel-*` in `globals.css` blue→black/neutral
  scale, all primary CTA buttons/active-nav swapped to `bg-accent-500 text-ink-950`.
- **`/panel/pipeline`**: real drag-and-drop via `@dnd-kit/core` (cross-column move
  only, no `/sortable` needed), per-card sale/cost/margin badges, column value totals.
  **Gotcha for next time:** give `DndContext` an explicit `id` prop or you get a real
  SSR/client `aria-describedby` hydration-mismatch error (dnd-kit's auto `useId`
  counter drifts between render passes).
- **`Deals.costUsd`** field added (migration `20260707_032742_add_deal_cost_price`)
  alongside `valueUsd`, so margin = `valueUsd - costUsd` is tracked everywhere.
- **Dashboard rebuilt**: black+gold "won deals" revenue block (sale/cost/margin/
  margin%), recharts stage-funnel bar chart, top-companies-by-value panel.
- **`/panel/companies`**: real "Yeni Firma"/"Yeni Kişi" creation drawers (previously
  no way to create a company at all, contacts only addable from inside one).
- **Real send-email + tracking**: `sendContactEmail` in `actions/crm.ts` (Resend,
  same pattern as `hooks/notify.ts`), every send logged as an `Activity` (type=email).
  Correctly no-ops with a clear message since `RESEND_API_KEY` isn't set yet.
- **Full audit turned up real bugs, all fixed**: `CountUp` component had no thousands
  separators on every dashboard dollar figure; `/panel/seo` was **hard-crashing**
  (`lib/seo/audit.ts` queried `services`/`doctors`/`departments`, none of which exist
  anymore — narrowed to just `pages`/`blog-posts`, the only 2 collections with a real
  `seo` field); `/panel/blog`'s "Düzenle"/"Görüntüle" links were silently broken
  (`BlogPanelRow` type was missing `adminHref`/`publicHref` entirely).
- **Task 4 (AI repurposing) finished**: `lib/ai/knowledge.ts` (`buildClinicContext`
  → `buildExportContext`, pulls Settings+Products instead of Doctors+Services) and
  `lib/ai/prompts.ts` (all 4 prompt builders rewritten for the dunnage-bag/export
  domain, `sq` locale dropped since the site never supported it) — this also feeds a
  real, currently-unmounted public `/api/chat` route that was *still telling visitors
  it's the See Well Eye Clinic assistant*. Panel AI tools' "Sağlık turizmi" tab →
  "İhracat asistanı" (quote follow-up email, export doc checklist, country FAQ,
  internal deal summary use-cases).
- **Task 6 (seed scripts) finished**: `seed/index.ts` rewritten to seed only what's
  safe to invent — 4 generic industry-education blog posts (dunnage bag basics,
  sizing, Incoterms, kraft-vs-PP) — explicitly does NOT seed Companies/Contacts/
  Deals/Activities (live CRM data) or Settings (real contact/export facts must come
  from the client). Deleted 5 fully-dead files that referenced collections/content
  catalogs that no longer exist at all: `seed/stage4.ts`, `seed/seo-sync.ts` (+ its
  `npm run seed:seo` script), `seed/doctor-sync.ts` + `seed/doctor-sync-run.ts` (+
  `npm run seed:doctors`), `seed/locale-sync.ts`. `npm run seed` now actually runs
  clean and is idempotent (skips by slug on rerun).
- **Also fixed**: `package.json` `"name"` was still literally `"see-well"` →
  `"load-guard-solutions"`.
- **Quotes flow added** — closes the last gap in the original build plan. The
  `Quotes` collection (auto `LG-YYYY-NNNN` numbering) existed but had zero panel UI.
  Added `createQuote` action + `getAllQuotes` data fetcher, wired into
  `/panel/companies`: each deal has a "Teklif oluştur" button (amount/currency/
  valid-until), existing quotes show inline. Verified end-to-end.

**All 6 phases of the original plan (`~/.claude/plans/fuzzy-wishing-bee.md`) are now
complete.** Remaining, not blocking: actual Quote PDF generation (still expects a
manually-uploaded Document), swapping the real Supabase `DATABASE_URI` in before
deploy (still on local Postgres), reviewing the placeholder/generic Products + blog
content before public launch.
