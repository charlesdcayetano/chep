---
name: kroszborg-portfolio
description: Dedicated content, section-order, and copy-architecture skill modeled on kroszborg.co for Charles D. Cayetano's portfolio (chep.website). Replicates kroszborg.co's proven developer-portfolio content flow and outcome-led structure while strictly preserving Charles D. Cayetano's unique Black & White editorial theme (Plus Jakarta Sans + IBM Plex Mono, zero AI-slop icons, zero color clutter) and 100% real data.
---

# Kroszborg Content & Structure Skill (`chep.website`)

> **Core Rule**: Borrow the **section flow, content rhythm, and outcome-led writing** of [`kroszborg.co`](https://www.kroszborg.co/), **NEVER** copy another person's text, employers, or projects, and **NEVER** change `chep.website`'s unique Black & White editorial theme.

---

## 1. Theme Lock (Do NOT Change the Theme)

Always preserve Charles D. Cayetano's unique Black & White visual identity in `src/index.css`, `index.html`, and `tailwind.config.js`:
- **Palette**: Pure monochrome Light (`#ffffff` bg / `#0a0a0a` fg / `#e5e5e5` border) and Dark (`#0a0a0a` bg / `#fafafa` fg / `#262626` border). Zero neon gradients, zero colored accents, zero background dot/grid noise.
- **Typography**: `Plus Jakarta Sans` (display & body) + `IBM Plex Mono` (dates, email, and tabular numbers only).
- **Layout Container**: Centered single-column `max-w-[740px]` with generous padding (`px-6 sm:px-8 pt-28 pb-24`) and `space-y-24` between sections.
- **Anti-AI-Slop**: Zero decorative icons next to headings or buttons (use clean typography and minimal arrows `↗`, `→`, `↓`, `↑`), zero nested cards, zero fake charts, zero mascots, zero floating chat widgets.

---

## 2. Exact `kroszborg.co` Content Flow Mapped to `chep.website`

When building, auditing, or updating any section of `chep.website`, follow this exact 10-part content sequence:

### 1. Top Navigation (`src/components/Nav.tsx`)
- **Left**: `Charles D. Cayetano` (plain text, back-to-top).
- **Center**: 4 clean section links — `Work`, `Projects`, `About`, `Contact`.
- **Right**: `LanguageToggle` (`EN` / `FIL`) + `ThemeToggle` (Light / Dark).
- **Keep Removed**: No Gears/Resources/Ask AI/Wall/Typing dock, no `Ctrl+K` button, no `SoundToggle`.

### 2. Hero / Introduction (`src/components/ProfileHeader.tsx`)
- **Identity Row**: Grayscale circular portrait (`/images/Portfolio.webp`), `<h1>` **Charles D. Cayetano**, role & location (`IT Assistant at Main Office at PVDCI Coop · Roxas City, Capiz`).
- **Proof Paragraph**: 2 plain, human sentences naming real production systems:
  - **LinkCoop** (`https://linkcoop.site`) — ISP subscriber billing portal.
  - **Dahonari** — paperless lesson plan system for **Bongbongan Elementary School**.
  - **Hulamverde** — cooperative loan accounting system.
- **Action Row**: Primary solid pill (`Email me`), secondary text link (`View projects ↓`), and plain right-aligned links (`GitHub ↗`, `LinkedIn ↗`).

### 3. Experience / Career Timeline (`src/components/Experience.tsx`)
- **Structure**: Hairline-divided expandable rows (`divide-y divide-border`, no boxy cards).
- **Order**:
  1. **IT Assistant at Main Office** — PVDCI Coop (`Nov 2025 — Present`)
  2. **Freelance Full-Stack Developer** — Independent Practice (`2025 — Present`)
  3. **IT Intern — Public Health Operations** — Bailan District Hospital · DOLE GIP (`2025`)
  4. **Python Level III Developer Residency** — Digital Business Training Center (`2025`, **486-hour** residency)
- **Copy Rule**: Start every bullet with what was built/maintained, bold verifiable numbers and domains (`486-hour`, `linkcoop.site`), and end with the stack line (`Laravel 11 · PHP 8.2 · MySQL · Tailwind CSS · JavaScript`).

### 4. Selected Projects (`src/components/Projects.tsx`)
- **Header**: `Selected Projects` + text-underline category filters (`All`, `Systems & Billing`, `SaaS & Web`, `GovTech & Civic`).
- **Grid**: Airy 2-column grid (`grid-cols-1 sm:grid-cols-2 gap-8`) covering all **10** shipped systems in `src/data/projects.ts` (ordered by relevance: `01` **LinkCoop**, `02` **Dahonari**, `03` **PVDCI Web Servicing**, etc.).
- **Each Project Item**: Grayscale 16:10 thumbnail (clickable to open `ProjectModal`), title + status (`Live` / `Open source` / `Internal`), 2–3 line human description, monospace stack line, and `Live site ↗` / `Source ↗` / `Case study →` links.

### 5. About (`src/components/About.tsx`)
- **Voice**: Short, grounded, human 2-paragraph bio — PVDCI Coop daily work (LinkCoop, Hulamverde, CIC monthly credit reporting, branch networks) + Dahonari for Bongbongan Elementary School. No corporate buzzwords.

### 6. Skills & Tech Stack (`src/components/Skills.tsx`)
- **Structure**: Clean `dl / dt / dd` hairline table (`divide-y divide-border`) grouped by real categories from `src/data/stack.ts` (Frontend & UI, Backend & Database, Tools & Design, Automation & Deployment, Python, AI-Assisted Development).

### 7. Timeline & Setup (`src/components/InteractiveBento.tsx`)
- **Header**: `Timeline & Setup` + right-aligned links to subpages (`Gears (26) ↗`, `Resources (35) ↗`).
- **Rows**: 2-column hairline rows (`date` on left, `title + concise description` on right) for key milestones.

### 8. Education & GitHub Activity (`src/components/Education.tsx`, `src/components/GithubActivity.tsx`)
- **Education**: **Bachelor of Science in Information Technology** — Filamer Christian University (`Class of 2025`) + additional training line (Python Level III, Vue.js bootcamp, DICT ICT Proficiency Diagnostic Exam, Microsoft cybersecurity).
- **GitHub Activity**: Live monochrome contribution chart (`ghchart.rshah.org/000000/charlesdcayetano`, `grayscale dark:invert`) with `@charlesdcayetano ↗`.

### 9. 14 Verified Certifications (`src/components/Certifications.tsx`)
- **Structure**: Hairline list (`divide-y divide-border`) showing first 6 by default with `Show all 14 certifications` toggle.
- **Strict Rule**: All certification rows are **strictly non-clickable** (`cursor-default select-none`).

### 10. Contact & Footer (`src/components/Contact.tsx`, `src/components/Footer.tsx`)
- **Contact**: Plain 1-sentence invitation + `Email me` pill button + clickable email address (`charlescayetano12@gmail.com`) that copies to clipboard + plain social links (`GitHub ↗`, `LinkedIn ↗`, `Facebook ↗`, `X ↗`).
- **Footer**: Single compact row (`© 2026 Charles D. Cayetano · Philippines · GMT+8` on left, `Back to top ↑` on right).

---

## 3. Verification Checklist Before Finishing Any Edit

1. Did we preserve the exact Black & White theme (`#ffffff` / `#0a0a0a`, `Plus Jakarta Sans` + `IBM Plex Mono`)?
2. Are all 10 projects (including **LinkCoop** & **Dahonari**), 14 non-clickable certifications, 26 gears, and 35 resources intact?
3. Are both English (`EN`) and Filipino (`FIL`) translations working cleanly?
4. Do `npx tsc --noEmit` and `npm run build` pass with **0 errors**?
