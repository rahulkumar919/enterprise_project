# SkillForge Enterprise

A B2B enterprise learning platform landing page — built as a Full Stack Developer Intern assignment, inspired by [enterprise.accredian.com](https://enterprise.accredian.com/).

> **Note:** This is an original UI inspired by the *type of content* an enterprise learning platform has. It is not a pixel-perfect clone. All copy, component structure, and design decisions were made independently.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Utilities | `clsx` + `tailwind-merge` for class composition |
| Deployment | Vercel (zero-config) |
| Font | Plus Jakarta Sans via CSS `@import` |

---

## Setup & Running Locally

```bash
# 1. Clone or unzip the project
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# → Open http://localhost:3000

# 4. Build for production (optional check)
npm run build
npm run start
```

**No environment variables required** for the current in-memory setup.  
If you add a real database, create a `.env.local` file (see [Database section](#swapping-in-a-real-database) below).

---

## Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.ts          ← POST /api/lead — lead capture API
│   ├── globals.css               ← Design tokens, Tailwind @theme, base styles
│   ├── layout.tsx                ← Root layout (Navbar, Footer, BackToTop, SEO)
│   └── page.tsx                  ← Home page — assembles all sections
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            ← Fixed nav, mobile drawer, active section tracking
│   │   └── Footer.tsx            ← Dark footer with nav columns + social links
│   ├── sections/
│   │   ├── Hero.tsx              ← Headline, CTAs, dashboard illustration
│   │   ├── TrustBar.tsx          ← Partner logo placeholders
│   │   ├── ValueProps.tsx        ← 6-card value proposition grid
│   │   ├── HowItWorks.tsx        ← 4-step horizontal/vertical timeline
│   │   ├── Stats.tsx             ← Key metrics band (dark gradient)
│   │   ├── Testimonials.tsx      ← Grid (desktop) / carousel (mobile)
│   │   ├── LeadForm.tsx          ← Contact form with validation + API call
│   │   └── CTABanner.tsx         ← Final "Let's build your program" section
│   └── ui/
│       ├── Button.tsx            ← primary / outline / ghost × sm/md/lg, supports as="a"
│       ├── Card.tsx              ← Reusable card with hover shadow
│       ├── Container.tsx         ← max-w-7xl + responsive horizontal padding
│       ├── SectionHeading.tsx    ← Tag badge, heading, gradient highlight, subtitle
│       └── BackToTop.tsx         ← Floating scroll-to-top button
│
└── lib/
    ├── constants.ts              ← All site content (nav links, value props, stats, testimonials)
    ├── types.ts                  ← Shared TypeScript interfaces
    └── utils.ts                  ← cn() — clsx + tailwind-merge
```

---

## Architecture Decisions

### 1. Data-driven components
All section content (value props, process steps, stats, testimonials) lives in `lib/constants.ts` as typed arrays. Components just `map()` over them. This means:
- Content changes require zero component edits
- TypeScript enforces the shape of every content item
- Swapping to a CMS (Contentful, Sanity) only requires changing the data source, not the components

### 2. Tailwind v4 CSS-first config
Tailwind v4 removed `tailwind.config.ts` in favour of a `@theme {}` block in CSS. All design tokens (brand colours, spacing, radius) are declared once in `globals.css` and automatically available as utility classes (`text-brand-600`, `bg-surface`, etc.).

### 3. Font loading strategy
`next/font/google` downloads fonts *at build time*, which fails in network-restricted CI environments. The font is loaded via CSS `@import` instead — deferred to the browser, always succeeds at build time, identical result on Vercel.

### 4. Polymorphic Button component
`Button` accepts `as="a"` to render as an anchor tag. One component covers both `<button>` and `<a>` use-cases with full TypeScript typing — no separate `LinkButton` component needed.

### 5. Active nav detection
`IntersectionObserver` watches each nav-linked section with `rootMargin: "-15% 0px -55% 0px"` — this means a section is "active" only when it occupies the middle 30% of the viewport, preventing false positives at page boundaries.

### 6. Testimonials: grid vs. carousel
Desktop uses a 3-column grid (all cards visible simultaneously — no hidden content) while mobile uses a stateful carousel with `aria-live="polite"` for screen reader announcements. Full carousel on desktop would hide 2 of 3 cards behind a nav button, which reduces trust signal impact.

---

## API Route — `/api/lead`

### Current implementation (in-memory)
```ts
// POST /api/lead
// Body: { name, email, company, teamSize, message }
// Returns: { success: true, id: "uuid" }  |  { success: false, errors: {...} }

// GET /api/lead (dev only — remove before production)
// Returns: { count: N, leads: [...] }
```

Submissions are stored in a module-level array — they persist across requests within a server process but are cleared on every cold start or deployment.

### Swapping in a real database

**Option 1 — PostgreSQL via Prisma**
```bash
npm install prisma @prisma/client
npx prisma init
```
```prisma
// prisma/schema.prisma
model Lead {
  id         String   @id @default(uuid())
  name       String
  email      String
  company    String
  teamSize   String
  message    String?
  receivedAt DateTime @default(now())
}
```
```ts
// In route.ts, replace leads.push(lead) with:
await prisma.lead.create({ data: { name, email, company, teamSize, message } });
```
Add `DATABASE_URL` to `.env.local` and Vercel environment variables.

**Option 2 — MongoDB Atlas**
```bash
npm install mongodb
```
```ts
import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI!);
await client.db("skillforge").collection("leads").insertOne(lead);
```

**Option 3 — Supabase (Postgres + REST)**
```bash
npm install @supabase/supabase-js
```
```ts
const { error } = await supabase.from("leads").insert([lead]);
```

In all cases: store credentials in `.env.local`, never in source code.

---

## Deployment on Vercel

```bash
# Option A — Vercel CLI
npm i -g vercel
vercel

# Option B — Connect GitHub repo in Vercel dashboard
# Root directory: accredian-enterprise
# Framework: Next.js (auto-detected)
# Build command: npm run build (default)
# Output directory: .next (default)
```

No environment variables required for the demo. If you add a database, set `DATABASE_URL` (or equivalent) in Vercel → Project → Settings → Environment Variables.

---

## AI Usage

> Fill in the "Manually modified" column yourself before submitting.

| Phase | What AI scaffolded | What I modified manually |
|---|---|---|
| 1 — Scaffold | Project setup, folder structure, design tokens, `lib/constants.ts`, UI components | |
| 2 — Navbar + Footer | Full Navbar with mobile drawer, Footer with nav columns | |
| 3 — Hero + TrustBar | Hero layout, inline SVG illustration, TrustBar placeholder grid | |
| 4 — ValueProps + HowItWorks | Data-driven card grid, dual timeline (desktop/mobile) | |
| 5 — Stats + Testimonials + CTA | Dark stats band, testimonial grid/carousel, CTA banner | |
| 6 — LeadForm + API | Form with validation states, `/api/lead` route with in-memory store | |
| 7 — Polish | Responsive fixes at 375/768/1280px, fade-up animations | |
| 8 — Smooth scroll | IntersectionObserver active nav, `scrollIntoView`, BackToTop button | |
| 9 — Deployment prep | `next.config.ts` security headers, this README | |

---

## Improvements I'd Make With More Time

### High priority
- **Real database** — swap in-memory store for Prisma + PostgreSQL (Supabase free tier works well on Vercel)
- **Email notification** — send a confirmation email to the submitter and an alert to the team using Resend or SendGrid
- **CMS-driven content** — move `lib/constants.ts` content to Sanity or Contentful so non-technical stakeholders can update copy without a deploy
- **Real partner logos** — replace placeholder boxes with `next/image` optimised SVGs or PNGs

### Medium priority
- **Accessibility audit** — run Axe or Lighthouse; fix any remaining colour contrast issues (target WCAG AA minimum), add skip-to-content link
- **Animations** — use `Framer Motion` for scroll-triggered section entrances instead of the CSS `fadeUp` class; add stagger delays to card grids
- **Image optimisation** — hero illustration as a proper SVG asset (not inline), `next/image` for all raster images
- **Rate limiting** — add `upstash/ratelimit` to `/api/lead` to prevent spam submissions

### Nice to have
- **i18n** — Next.js built-in internationalisation for regional enterprise markets
- **Analytics** — Vercel Analytics or Plausible (privacy-first) to track CTA conversion
- **Dark mode** — the design system already uses CSS variables; adding a dark theme is mostly a `prefers-color-scheme` media query override
- **Unit tests** — Jest + React Testing Library for the LeadForm validation logic and API route handler

---

## Lighthouse Audit Notes

_Run in Chrome DevTools → Lighthouse → Desktop + Mobile_

Known areas to improve:
- **Performance:** Inline SVG illustration adds to initial HTML weight — extract to a separate `.svg` file and load with `next/image`
- **Accessibility:** Verify colour contrast on `text-text-muted` (`#475569`) against `bg-brand-50` — may be borderline AA
- **Best Practices:** Add `rel="noopener noreferrer"` to external links in Footer social icons
- **SEO:** Add `robots.txt` and `sitemap.xml` via Next.js `app/robots.ts` and `app/sitemap.ts`

---

*Built by [Your Name] · July 2026*
