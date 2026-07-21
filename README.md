# SkillForge Enterprise — Accredian Assignment Submission

> **Full Stack Developer Intern — Partial Clone of [enterprise.accredian.com](https://enterprise.accredian.com/)**
> Submitted by: **Rahul Kumar**

---

## 🚀 Live Demo

| Environment | URL |
|---|---|
| Production (Vercel) | _Add after deploying to Vercel_ |
| GitHub Repository | [rahulkumar919/enterprise_project](https://github.com/rahulkumar919/enterprise_project) |

---

## 📋 Assignment Requirements Checklist

| Requirement | Status |
|---|---|
| Landing page — all sections | ✅ Done |
| Navigation menu & footer | ✅ Done |
| Fully responsive (mobile + desktop) | ✅ Done |
| Clean and structured UI | ✅ Done |
| Reusable components | ✅ Done |
| Smooth navigation between sections | ✅ Done |
| Next.js App Router | ✅ Done |
| Functional components + hooks only | ✅ Done |
| Tailwind CSS | ✅ Done |
| Deployment on Vercel (zero config) | ✅ Ready |
| **Bonus:** Lead capture form | ✅ Done |
| **Bonus:** Store data via API route | ✅ Done |

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js ≥ 18.17
- npm ≥ 9

### 1. Clone the repository
```bash
git clone https://github.com/rahulkumar919/enterprise_project.git
cd enterprise_project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment variables
No environment variables are required to run locally. The API stores leads in memory (see [API section](#-api-route) below).

Create a `.env.local` if you want to extend it in the future:
```bash
# .env.local — currently unused, ready for extension
# DATABASE_URL=your_database_url_here
# RESEND_API_KEY=your_email_api_key_here
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production
```bash
npm run build
npm run start
```

### 6. Deploy to Vercel
```bash
npx vercel --prod
```
No environment variables or build configuration changes are needed — it deploys as-is.

---

## 🏗️ Project Structure

```
accredian-enterprise/
│
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.ts          # POST + GET API route for lead capture
│   ├── globals.css               # Design system: tokens, keyframes, utilities
│   ├── layout.tsx                # Root layout: Navbar + Footer + BackToTop
│   └── page.tsx                  # Page assembly — 12 sections in reference order
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Fixed nav, scroll detection, active section, mobile drawer
│   │   └── Footer.tsx            # Site footer with links and disclaimer
│   ├── sections/
│   │   ├── Hero.tsx              # Hero with professional image + floating metric badges
│   │   ├── TrustBar.tsx          # Auto-scrolling marquee of partner logos
│   │   ├── Stats.tsx             # 3-col track record (10K+, 200+, 5K+)
│   │   ├── Clients.tsx           # 4-col client logo grid (Reliance, HCL, IBM etc.)
│   │   ├── AccredianEdge.tsx     # 4 feature cards + circular icon flow
│   │   ├── CAT.tsx               # Concept → Application → Tools overlapping circles
│   │   ├── ValueProps.tsx        # 6 value proposition cards
│   │   ├── HowItWorks.tsx        # 4-step horizontal process timeline
│   │   ├── FAQs.tsx              # Animated accordion (6 questions)
│   │   ├── Testimonials.tsx      # 3-card testimonials, mobile carousel
│   │   ├── LeadForm.tsx          # Form connected to /api/lead POST route
│   │   └── CTABanner.tsx         # Dark gradient CTA with animated blobs
│   └── ui/
│       ├── Button.tsx            # Reusable button (size, variant, polymorphic `as` prop)
│       ├── Card.tsx              # Reusable card with optional hover state
│       ├── Container.tsx         # Max-width layout wrapper
│       ├── SectionHeading.tsx    # Reusable heading with tag, title, highlight, subtitle
│       └── BackToTop.tsx         # Floating scroll-to-top button
│
├── lib/
│   ├── constants.ts              # All data: nav links, stats, testimonials, FAQs, etc.
│   ├── types.ts                  # TypeScript interfaces for all data shapes
│   └── utils.ts                  # Utility helpers (cn, etc.)
│
├── public/
│   └── hero-professionals.png    # AI-generated hero image (see AI Usage section)
│
├── .env.example                  # Template for future environment variables
└── README.md                     # This file
```

---

## 📡 API Route

**Endpoint:** `POST /api/lead`  
**Endpoint:** `GET /api/lead` (view all submissions)

### How it works now (mock)
Submissions are stored in a **server-side in-memory array** — data persists as long as the Node.js process is running. This is intentional for the assignment scope (no external DB required).

### POST request body
```json
{
  "name": "Rahul Kumar",
  "email": "rahul@company.com",
  "company": "Acme Corp",
  "teamSize": "51–200",
  "message": "We want to upskill our engineering team."
}
```

### POST response (201)
```json
{
  "success": true,
  "id": "a1b2c3d4-...",
  "message": "Lead received — thank you! We'll be in touch within 24 hours.",
  "submittedAt": "2024-07-21T14:30:00.000Z"
}
```

### How I'd swap in a real database
Replace the in-memory array in `app/api/lead/route.ts` with any of the following:

```ts
// Option A — PostgreSQL via Prisma (recommended for production)
import { prisma } from "@/lib/prisma";
await prisma.lead.create({ data: body });

// Option B — MongoDB via Mongoose
await Lead.create(body);

// Option C — Supabase (serverless, zero config)
await supabase.from("leads").insert([body]);

// Option D — SQLite via better-sqlite3 (for local/edge use)
db.prepare("INSERT INTO leads VALUES (?, ?, ?, ?, ?, ?, ?)").run(...);
```

The API is built with **server-side validation** so switching the storage layer requires zero changes to the validation logic or response format.

---

## 🧠 Approach Taken

### 1. Design Philosophy — Original, Not Copied
The assignment explicitly said: *"Focus on clarity and structure over pixel-perfect design"* and *"Do not copy templates directly."*

I treated the reference site as a **content blueprint**, not a visual template:
- Same **section structure** and navigation order (Home → Stats → Clients → Edge → CAT → How It Works → FAQs → Testimonials)
- Completely **original UI** — dark glassmorphism cards, gradient typography, animated floating badges, marquee trust bar, overlapping CAT circles
- Original **copy and data** — no text was copied from enterprise.accredian.com

### 2. Architecture Decisions

**Data-driven components:** Every section reads from `lib/constants.ts`. Want to add a new FAQ? Edit one array. Want to change a stat? One line. This reflects how production-grade marketing sites are maintained by non-developers.

**Polymorphic Button:** The `Button` component accepts an `as` prop (`"a" | "button"`), enabling semantic HTML (`<a>` for navigation, `<button>` for actions) from a single component — a pattern used by Radix UI and Headless UI.

**IntersectionObserver for active nav:** Rather than tracking scroll positions with pixel math (which breaks on resize), I used `IntersectionObserver` per section. This is more performant (no scroll event listeners doing layout reads) and automatically handles section height changes.

**Smooth-scroll without Next.js Link:** Used manual `scrollIntoView({ behavior: "smooth" })` for hash navigation because Next.js `<Link>` doesn't guarantee smooth behavior across all router modes. A conscious trade-off for UX consistency.

### 3. Performance Choices
- **`next/image`** for the hero photo — automatic lazy loading, WebP conversion, and size optimization
- **CSS-only animations** via `@keyframes` in `globals.css` — no animation library, no JS overhead
- **`use client` only where needed** — Navbar, Testimonials, FAQs, LeadForm. Hero, Stats, ValueProps, etc. are all server components (statically rendered)

### 4. Tailwind v4 Specifics
This project uses **Tailwind CSS v4** (not v3). Key differences applied:
- No `tailwind.config.ts` — all design tokens live in `@theme {}` inside `app/globals.css`
- Custom animations registered as CSS `@keyframes` + `@theme` animation values
- This is the **forward-compatible** approach for Next.js 15/16 projects

---

## 🤖 AI Usage Explanation

This section is fully transparent about where AI was used, as required by the assignment.

### Where AI helped me
| Area | How AI was used |
|---|---|
| **Component scaffolding** | Used AI assistance to generate boilerplate for Navbar IntersectionObserver logic and API route validation structure |
| **Hero illustration** | Used an AI image generation tool to create the `hero-professionals.png` — a professional enterprise learning image (no stock photo licensing issues) |
| **CSS animations** | Used AI to suggest keyframe values for the `blob`, `marquee`, and `float` animations |
| **Tailwind v4 `@theme` syntax** | Consulted AI to verify the correct `@theme` token syntax since v4 docs were sparse |

### What I wrote / modified manually
- All component architecture decisions (data-driven pattern, polymorphic Button, IntersectionObserver strategy)
- All original copy — every headline, sub-copy, FAQ answer, and testimonial quote
- The full design system (color palette, spacing tokens, glassmorphism utilities)
- The `lib/constants.ts` data structure and `lib/types.ts` TypeScript interfaces
- Build debugging (Tailwind v4 `@import` workaround for Google Fonts)
- The section ordering and layout composition in `app/page.tsx`
- All responsive layout decisions across 12 sections

**Summary:** AI was a pair programmer that helped me move faster on boilerplate and syntax lookups — not a replacement for architectural thinking or design decisions.

---

## 🔮 Improvements I Would Make With More Time

### Immediate (next sprint)
1. **Real database** — Swap in-memory store for **Supabase** (PostgreSQL) with a `leads` table and Row Level Security
2. **Email notification** — Trigger a **Resend** email to the sales team on every `/api/lead` POST
3. **Form validation** — Add **Zod** schema validation on both client (react-hook-form) and server for type-safe end-to-end validation
4. **Real partner logos** — Replace placeholder circles with actual SVG brand logos

### Short-term (next 2–4 weeks)
5. **Animations on scroll** — Integrate `IntersectionObserver` on every section to trigger `animate-fade-up` only when the section enters the viewport (currently animations play on load)
6. **Programs/Courses page** — Build a `/programs` route with a filterable course catalogue (by domain, level, format)
7. **Admin dashboard** — A protected `/admin/leads` page using Next.js middleware + JWT to view all submissions
8. **A/B test hero copy** — Use Vercel Edge Config to serve two different hero headlines and measure CTA conversion

### Long-term (production)
9. **CMS integration** — Move all content from `constants.ts` to **Contentful** or **Sanity** so marketing can update copy without a code deploy
10. **Analytics** — Integrate **PostHog** for session replay + funnel analysis on the lead form conversion path
11. **Accessibility audit** — Full WCAG 2.1 AA pass with a screen reader test on all interactive components
12. **i18n** — Add `next-intl` for English/Hindi/regional language support (important for India-focused enterprise market)
13. **Performance budget** — Set up `next/bundle-analyzer` and Lighthouse CI in GitHub Actions to prevent regressions

---

## 🧪 Testing Strategy (Proposed)

Currently no automated tests (scope constraint). With more time:

```
Unit tests:     Vitest + React Testing Library — Button, Card, API route
E2E tests:      Playwright — lead form submission, nav scroll, mobile drawer
Visual tests:   Chromatic — component snapshot diff on every PR
Load tests:     k6 — /api/lead endpoint at 100 concurrent users
```

---

## 📦 Tech Stack Summary

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Animations | Pure CSS `@keyframes` |
| Image | `next/image` (WebP, lazy) |
| API | Next.js Route Handler (`app/api/lead/route.ts`) |
| Storage | In-memory (production-ready swap points documented above) |
| Deployment | Vercel (zero config) |
| Version Control | GitHub |

---

## 📬 Submission Details

- **GitHub:** [https://github.com/rahulkumar919/enterprise_project](https://github.com/rahulkumar919/enterprise_project)
- **Live URL:** _(add Vercel URL after deployment)_
- **Submission Form:** [Google Form Link from assignment doc]

---

> **Note:** All statistics, testimonials, client logos, and partner names in this project are placeholder data created for demonstration purposes. No real companies, individuals, or proprietary information from Accredian have been reproduced.
