---
name: kroszborg-portfolio
description: Ultimate Kroszborg Portfolio Skill for Charles D. Cayetano (chep.website). Replicates every core detail of kroszborg.co — silky scroll-linked progress bar, blur-fade viewport reveals, Framer Motion spring layoutId navigation & filter indicators, smooth height-animated experience accordions, tactile project card micro-interactions, and outcome-led 10-section content architecture — while strictly preserving Charles D. Cayetano's unique Black & White theme (Plus Jakarta Sans + IBM Plex Mono) and 100% real data.
---

# Ultimate Kroszborg Portfolio Skill (`chep.website`)

> **Core Rule**: Combine every **animation, smoothness curve, micro-interaction, and outcome-led content pattern** of [`kroszborg.co`](https://www.kroszborg.co/) with **Charles D. Cayetano's (`@Chep`)** real production systems and pure **Black & White** editorial theme.

---

## 1. Motion & Smoothness Engine (`kroszborg.co` Choreography)

Every transition uses Framer Motion spring physics and Apple/Kroszborg exponential ease-out curves (`[0.22, 1, 0.36, 1]`), with full `prefers-reduced-motion` safety:

1. **Top Reading Progress Bar (`ScrollProgress` in `src/components/MotionReveal.tsx`)**:
   - Fixed `2px` monochrome bar at `top: 0` driven by `useScroll()` + `useSpring({ stiffness: 220, damping: 32, restDelta: 0.001 })`.
2. **Blur-Fade Viewport Reveals (`MotionReveal` in `src/components/MotionReveal.tsx`)**:
   - Signature `kroszborg.co` entrance: `initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}` → `whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}` with `duration: 0.55`, `ease: [0.22, 1, 0.36, 1]`, `viewport={{ once: true, amount: 0.12 }}`.
3. **Gliding `layoutId` Navigation Indicator (`src/components/Nav.tsx`)**:
   - Active section underline glides smoothly across `Work`, `Projects`, `About`, `Contact` using `<motion.span layoutId="krosz-nav-underline" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />`.
4. **Silky Height-Animated Experience Accordions (`src/components/Experience.tsx`)**:
   - Uses `<AnimatePresence initial={false}>` with `height: 0 → 'auto'` and `opacity: 0 → 1` (`duration: 0.28, ease: [0.22, 1, 0.36, 1]`) so expanding/collapsing roles feels effortless.
5. **Layout-Animated Project Grid & Sliding Filter Tabs (`src/components/Projects.tsx`)**:
   - Category tabs (`All`, `Systems & Billing`, `SaaS & Web`, `GovTech & Civic`) use `layoutId="krosz-project-tab"`.
   - Project cards use `motion.article layout` + `whileHover={{ y: -4 }}` with spring settling (`stiffness: 320, damping: 28`).

---

## 2. Theme Lock (Strict Black & White Editorial Identity)

- **Palette**: Pure Light (`#ffffff` bg / `#0a0a0a` fg / `#e5e5e5` border) & Pure Dark (`#0a0a0a` bg / `#fafafa` fg / `#262626` border). Zero neon gradients, zero colored accents, zero background dot noise.
- **Typography**: `Plus Jakarta Sans` (display & body) + `IBM Plex Mono` (dates, email, tabular numerals only).
- **Layout Container**: Centered single-column `max-w-[740px]` (`px-6 sm:px-8 pt-28 pb-24`, `space-y-24`).
- **Anti-AI-Slop**: Zero decorative icons next to headings/buttons, zero nested cards, zero fake charts, zero mascots, zero floating chat widgets.

---

## 3. Exact 10-Section `kroszborg.co` Content Architecture

1. **Top Bar (`Nav.tsx`)**: `Charles D. Cayetano` + 4 gliding links (`Work`, `Projects`, `About`, `Contact`) + `LanguageToggle` + `ThemeToggle`.
2. **Hero (`ProfileHeader.tsx`)**: Staggered blur-fade reveal — Grayscale circular portrait, `Charles D. Cayetano`, **`IT Assistant - Software Developer`** at **PVDCI Coop · Roxas City, Capiz**, 2-sentence proof paragraph (**LinkCoop `linkcoop.site`**, **Dahonari** for Bongbongan Elementary School, **Hulamverde**), `Email me` pill, `View projects ↓`, and `GitHub ↗` / `LinkedIn ↗`.
3. **Experience (`Experience.tsx`)**: Smooth spring-animated expandable rows (`PVDCI Coop`, `Independent Practice`, `Bailan District Hospital`, `DBTC 486-hour Python III Residency`) with bolded verifiable numbers.
4. **Selected Projects (`Projects.tsx`)**: Sliding filter tabs + layout-animated 2-column grid of all **10** shipped systems with `ProjectModal`.
5. **About (`About.tsx`)**: Grounded 2-paragraph human narrative (PVDCI Coop + Dahonari).
6. **Skills & Tech Stack (`Skills.tsx`)**: Clean `dl / dt / dd` hairline table.
7. **Timeline & Setup (`InteractiveBento.tsx`)**: Chronological milestones + `Gears (26) ↗` & `Resources (35) ↗`.
8. **Education & GitHub Activity (`Education.tsx`, `GithubActivity.tsx`)**: Filamer Christian University BSIT (2025) + live monochrome GitHub chart.
9. **14 Verified Certifications (`Certifications.tsx`)**: Strictly non-clickable (`cursor-default select-none`) list with `Show all 14` toggle.
10. **Contact & Footer (`Contact.tsx`, `Footer.tsx`)**: Direct `Email me` pill, one-click copy email, plain social links, and compact single-row footer.

---

## 4. Verification Checklist
1. `npx tsc --noEmit` and `npm run build` pass with **0 errors**.
2. Smoothness & animations respect `prefers-reduced-motion`.
3. All 10 projects, 14 non-clickable certifications, 26 gears, 35 resources, and EN/FIL translations remain intact.
