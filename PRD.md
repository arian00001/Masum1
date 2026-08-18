# Dev Ayan — Master PRD

> **Product Name:** Dev Ayan — Premium Portfolio
> **Owner:** Arian Ahamed Ayan
> **Platform:** Mobile-first web (iOS/Android via PWA), Base44
> **Stack:** React + Vite + Tailwind + Framer Motion + Base44 BaaS
> **Status:** In production — continuous enhancement
> **Last updated:** 2026-07-21

---

## 1. Vision

A premium, high-fidelity mobile portfolio that positions Arian Ahamed Ayan as a top-tier creative developer. The app blends a clean minimalist white/neumorphic aesthetic with cyberpunk neon accents, production-grade motion design, and an admin-editable CMS — all wrapped around an integrated AI advocate agent named **Max** who vouches for Ayan to every visitor.

**One-line pitch:** *An immersive, animated, AI-advocated portfolio that turns visitors into clients.*

---

## 2. Goals & Success Metrics

| Goal | Metric |
|------|--------|
| Showcase work with cinematic polish | Avg. session duration > 2 min, project-detail CTR > 35% |
| Convert visitors to leads | Contact-form submissions, "hire" intent via Max |
| Keep content evergreen without code | Admin save frequency, zero deploy needed for content edits |
| AI advocacy in every visit | Max chat sessions initiated > 25% of visits |
| Brand authority | Awards/press page views, resume/CV downloads |

**Tracking:** Google Analytics page views + project views (`src/lib/analytics.js`), custom events for key actions.

---

## 3. Target Audience

- **Primary:** Recruiters, hiring managers, agency leads evaluating Ayan.
- **Secondary:** Potential clients seeking freelance/contract creative-dev work.
- **Tertiary:** Fellow developers/designers (peer recognition, awards traffic).
- **Admin:** Ayan himself — sole content owner via the Admin panel.

---

## 4. Core Personas

1. **The Recruiter (60s scan):** Skims profile → featured projects → decides. Needs fast, scannable, impressive hero.
2. **The Client (considered):** Browses services, testimonials, awards, then contacts. Needs trust signals + clear CTA.
3. **Max the Advocate:** AI agent that answers "tell me about Ayan" on behalf of the visitor, pulls live portfolio data, and nudges toward hiring.
4. **Ayan (Admin):** Edits everything from a phone, no code, including media-by-link.

---

## 5. Feature Inventory

### 5.1 Entry Experience
- **Splash** (`/`) — animated logo reveal with a drawn "A", neon/conic glow, shimmer, auto-advance.
- **Welcome** (`/welcome`) — immersive entry with premium animated logo tile, brand headline, and CTA into the app.

### 5.2 Core Portfolio Pages
- **Home** (`/home`) — hero, stats (CountUp), featured projects carousel, skill highlights, experience timeline preview, gallery teaser, contact, premium footer logo.
- **Projects** (`/projects`) — searchable, category-filterable project grid.
- **Project Detail** (`/projects/:id`) — hero, overview, tech stack, media gallery, live/source links, bottom action bar.
- **Profile** (`/profile`) — avatar, bio, location, socials, experience preview, CV download.
- **Skills** (`/skills`) — radar chart, neumorphic icon+label grid with "puzzle" slide animation, proficiency bars.
- **Experience** (`/experience`) — vertical scroll-linked timeline with achievements.
- **Gallery** (`/gallery`) — certificates + visual grid with lightbox.
- **Services** (`/services`) — service offerings with features.
- **Testimonials** (`/testimonials`) — client quotes + ratings.
- **Awards** (`/awards`) — awards + press mentions.
- **Contact** (`/contact`) — contact details, inquiry form, socials.
- **Settings** (`/settings`) — appearance/motion/language toggles, admin entry.

### 5.3 AI Advocate — Max
- **Max page** (`/max`) — full chat UI with the AI advocate.
- **Floating ASK MAX button** — present on every page via `Layout`, opens Max.
- **Behavior:** Answers visitor questions about Ayan using live `SiteContent` (skills, projects, experience, awards) plus an embedded portfolio brief as fallback. Advocates for hiring, highlights relevant work, routes to contact.
- **Backend:** In-app agent config at `base44/agents/Max.jsonc`; needs `SiteContent: read` permission.

### 5.4 Admin CMS
- **Admin** (`/admin`) — admin-only, RLS-protected.
- **Editable sections:** Developer profile, contact + socials, stats, skills, projects, experience, certificates, gallery, services, testimonials, awards, press.
- **Media inputs:** `ImageInput` and `VideoInput` support both file upload **and** external URL entry.
- **Persistence:** Drafts merge with live `SiteContent` defaults; save writes to DB.
- **Bulk media download:** "DOWNLOAD ALL MEDIA" button collects all image/video URLs across content and downloads sequentially (`src/lib/downloadMedia.js`).

### 5.5 Documents & Downloads
- **Resume/CV PDF** — generated on-the-fly from content (`src/lib/resume.js`).
- **Certificate PDFs** — multi-page generation (`src/lib/certificate.js`).

### 5.6 System & Platform
- **Auth:** Base44-managed (email/password, Google OAuth, OTP, reset). Public visitors browse freely; admin gated.
- **Content layer:** `useSiteContent` hook merges DB overrides with static defaults (`src/lib/portfolioData.js`) so the app never breaks even with empty DB.
- **Analytics:** Google Analytics + custom page/project view events.
- **Design system:** Neumorphic (premium white) + cyberpunk neon (`#D8FF4F`) tokens in `src/index.css`; Tailwind config maps tokens.

---

## 6. Design System

- **Aesthetic:** Minimalist premium white surfaces with neumorphic shadows; cyberpunk neon accents (`#D8FF4F` / `#a8cc3b`) on key elements; monospace cyber font for labels/headings.
- **Motion:** Framer Motion throughout — staggered fades, scroll-driven reveals (TextReveal), count-ups (CountUp), marquees, magnetic buttons, conic-glow/shimmer logos, puzzle-slide skill tiles, scroll-linked timeline progress.
- **Components:** `ui/image` (Wix Media transform + WebP), `ui/CountUp`, `ui/TextReveal`, `ui/Marquee`, `ui/MagneticButton`, `ui/GlassCard`, `ui/NoiseOverlay`, neumorphic surfaces.
- **Responsiveness:** Mobile-first single-column; max-width container (`max-w-md`) on content pages; bottom nav for primary routes.

---

## 7. Data Model

### SiteContent (entity)
Single content blob, admin-only write (RLS `create/update/delete` → `role: admin`, read open).

| Field | Type | Purpose |
|-------|------|---------|
| `content` | object | All portfolio data (developer, contact, stats, skills, projects, experience, certificates, gallery, services, testimonials, awards, press) |

Built-ins: `id`, `created_date`, `updated_date`, `created_by_id`.

### User (built-in)
`id`, `email`, `full_name`, `role` (`admin`/`user`). Admin invites via `base44.users.inviteUser`.

---

## 8. Information Architecture / Routing

```
/                Splash (auto → /welcome)
/welcome         Welcome (CTA → /home)
(Layout-wrapped, BottomNav visible)
  /home          Home
  /projects      Projects list
  /projects/:id  Project detail
  /profile       Profile
  /skills        Skills
  /experience    Experience timeline
  /gallery       Gallery + certificates
  /services      Services
  /testimonials  Testimonials
  /awards        Awards + press
  /contact       Contact form
  /settings      Settings
  /admin         Admin CMS (admin only)
  /max           Max AI advocate chat
*                404
```

---

## 9. Non-Functional Requirements

- **Performance:** Lazy-loaded images, WebP re-encoding, responsive srcset, code-split routes. Animations GPU-accelerated; respect reduced-motion.
- **Reliability:** Content layer never breaks on empty DB (static defaults). Image component falls back on load error.
- **Security:** RLS on `SiteContent` (admin-only writes). Auth via Base44. Admin route guarded by role.
- **Accessibility:** Semantic structure, keyboard-navigable controls, sufficient contrast on text.
- **Maintainability:** Small focused component files (<50 lines where possible); shared UI primitives; centralized content + design tokens.

---

## 10. Open / Future Work

- [ ] Approve Max agent `SiteContent: read` permission (enables live-data advocacy).
- [ ] Finalize Google Analytics tracking code injection verification.
- [ ] Optional: Max WhatsApp/Telegram channel for off-site advocacy.
- [ ] Optional: project case-study long-form pages.
- [ ] Optional: dark-mode neumorphic variant toggle (tokens already defined).

---

## 11. Out of Scope

- E-commerce / checkout (not a storefront).
- Multi-user content authoring (single admin owner).
- Backend business logic beyond content + Max agent.
- Native app store builds beyond PWA packaging.