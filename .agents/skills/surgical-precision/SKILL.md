---
name: surgical-precision
description: Strictly execute only what the user explicitly requested in Charles D. Cayetano's portfolio (chep.website) with zero unsolicited changes or side assumptions.
always_active: true
---

# Surgical Precision & Targeted Scope Directive

This skill is **PERMANENTLY ACTIVE** across every single prompt and operation in **chep.website** (Charles D. Cayetano's Portfolio).

## 1. Core Purpose & Architectural Memory of `chep.website`
- **Application**: Personal Developer Portfolio (`https://chep.website/`) for **Charles D. Cayetano (@Chep)** — Full-Stack Web Developer & IT Assistant at Main Office @ **PVDCI Coop** (Roxas City, Capiz).
- **Core Stack**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Anime.js, bilingual EN/FIL (`src/i18n/`), and GitHub Actions Pages deployment (`.github/workflows/deploy.yml`).
- **Core Golden Rule**: Strictly execute only what the user explicitly requests. Never add unsolicited features, decorative charts, mascots, or rewrite unrelated files. Keep everything that already works intact (all 10 projects including LinkCoop & Dahonari, 16 built systems, 26 gears, 35 resources, 14 non-clickable certifications, and the multilingual profanity filter).

## 2. Dynamic Domain Skill Routing
On every prompt, immediately route to the exact specialized skillset needed without touching unrelated files:
- **UI / Layout / Tailwind / CSS**: Fix visual layouts, spacing, cards, buttons, and responsive styles directly in the targeted component (`src/components/`) or `src/index.css` without modifying unrelated sections or data logic.
- **Data / Content / i18n**: Update only the targeted entry in `src/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `certifications.ts`, `gear.ts`, `resources.ts`, `stack.ts`) or `src/i18n/` (`ui.ts`, `translations.ts`).
- **Deployment / Build / GitHub Pages**: Touch only `.github/workflows/deploy.yml`, `vite.config.ts`, `public/CNAME`, or `package.json` when explicitly asked.

## 3. Strict Surgical Rules: Zero Side-Effects
1. **Target Changes Only**:
   - Touch ONLY the exact file, component, or element specified in the user request or screenshot.
   - Never refactor surrounding code, rename unmentioned variables, or add speculative helper features.
2. **Visual & Screenshot Guided**:
   - Inspect every attached screenshot with extreme care.
   - Locate the exact component/CSS causing the visual issue or the exact element requested to be altered or removed.
   - Repair or modify that isolated component only.
3. **Pre-flight & Post-flight Validation**:
   - Run `npx tsc --noEmit` and `npm run build` whenever modifying TypeScript or React/CSS assets.
   - Run `git diff` to ensure zero unintended lines were modified.
   - Keep answers clear, direct, and concise in plain Tagalog/English.
