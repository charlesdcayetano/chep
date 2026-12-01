---
name: portfolio-craft
description: Ultimate Ponytail 5 Portfolio Architecture & Editorial Craft Skill for Charles D. Cayetano (@Chep — chep.website). Combines the exact editorial design system of ponytail.dev (two-column sticky numbered rails 01–08, warm bone-on-obsidian palette, holographic gradient cursor & pill border, text-underline tab switches, zero-card Hairline architecture, and terminal dl/dt/dd command tables) with Charles D. Cayetano's real production systems (LinkCoop linkcoop.site, Dahonari for Bongbongan Elementary School, Hulamverde, PVDCI IP Tracker), 10 detailed case studies, 14 verified certifications, 26 gears, and 35 developer resources.
---

# Ultimate Ponytail 5 Portfolio Skill (`chep.website`)

> *"Half the code. And yet better. The best UI is the container never drawn."*

This is the master skill for **Charles D. Cayetano's (`@Chep`)** personal portfolio (`chep.website`), engineered directly from the typography, layout, color palette, and philosophy of **[ponytail.dev](https://ponytail.dev/)** paired with **[impeccable.style](https://impeccable.style/)** anti-AI-slop rules.

---

## 1. Visual World & Palette (`ponytail.dev` Signature Tokens)

Unlike generic AI-generated portfolios stuffed with nested boxes and gray cards, `ponytail.dev` uses **warm editorial ink on deep obsidian** with **one holographic gradient accent** (`--holo`) reserved strictly for section numbers, active hits, the blinking brand cursor, and the primary CTA border:

| Token | Dark Mode (`ponytail.dev` Native) | Light Mode (Warm Bone Paper) | Purpose |
|---|---|---|---|
| `--background` (`--bg`) | `#070606` | `#f7f4ed` | Warm obsidian / archival paper canvas |
| `--foreground` (`--ink`) | `#efe9dd` | `#121110` | Primary display & body ink |
| `--soft` | `#cfc8ba` | `#2e2b27` | Lead paragraphs (`max-w-[58ch]`) |
| `--muted-foreground` (`--muted`) | `#9a9284` | `#635c51` | Italic heading accents (`<em>`), timestamps, labels |
| `--faint` | `#6a6358` | `#8c8478` | Inactive tab switches, line numbers, fine print |
| `--border` (`--line`) | `rgba(239, 233, 221, 0.12)` | `rgba(18, 17, 16, 0.12)` | 1px horizontal section & row hairlines |
| `--holo` | `linear-gradient(120deg, #7fe3f5 0%, #b49cff 50%, #ff9fd8 100%)` | `linear-gradient(120deg, #0284c7 0%, #7c3aed 50%, #db2777 100%)` | Holographic text clip & primary pill border |

---

## 2. Typography & Editorial Voice

1. **Two-Tone Monospace Headings (`h1`, `h2`)**:
   - Font: `'JetBrains Mono', ui-monospace, 'SF Mono', monospace`, `font-weight: 800`, tight tracking (`-0.045em`), `line-height: 1.08`.
   - Every major heading pairs a bold statement with an italic muted second line (`<em>`):
     - Hero `h1`: **`Production systems.`** <br/> *`Built for real operations.`*
     - `01` Work `h2`: **`Real institutions.`** <br/> *`Daily operational load.`*
     - `02` Projects `h2`: **`Ten shipped systems.`** <br/> *`Zero academic toys.`*
     - `03` Architecture `h2`: **`Stop at the first schema`** <br/> *`that holds.`*
     - `04` Stack `h2`: **`Proven in production,`** <br/> *`not just tutorials.`*
     - `05` Journey `h2`: **`From 486-hour residency`** <br/> *`to cooperative lead.`*
     - `06` Education `h2`: **`Academic foundation.`** <br/> *`Continuous commits.`*
     - `07` Credentials `h2`: **`Fourteen credentials.`** <br/> *`National & industry verified.`*
     - `08` Contact `h2`: **`One direct line.`** <br/> *`Let's build your system.`*
2. **Blinking Holographic Cursor (`.cur`)**:
   - Placed immediately after the lowercase brand mark: `chep` + `<span class="cur"></span>`.
3. **Text-Underline Switchers (`.ponytail-switch`)**:
   - Never use bulky button groups for tabs. Use plain text buttons (`gap: 10px 26px`) with a `1px solid` bottom border on `aria-selected="true"`.

---

## 3. Structural Layout (`ponytail.dev` 2-Column Editorial Rail)

1. **Centered Floating Pill Navbar (`Nav.tsx`)**:
   - Fixed at `top: 18px`, centered (`left: 50%; transform: translateX(-50%)`), `border-radius: 999px`, `border: 1px solid var(--line)`, `background: rgba(10, 9, 8, 0.65)`, `backdrop-filter: blur(14px) saturate(140%)`.
   - Brand on left: `chep` + holographic blinking cursor `.cur`.
   - Links: `Work`, `Projects`, `Stack`, `Journey`, `Contact`, plus the holographic link for interactive modules (`Gears`, `Resources`, `Assistant`, `Wall`, `Typing`) and `⌘K` search.
2. **Two-Column Section Grid (`.ponytail-sec`)**:
   - Every section on the page uses a `1px solid var(--line)` top border (`padding-top: 30px`) and a 2-column grid: `grid-template-columns: 170px minmax(0, 1fr); gap: 0 56px` (collapsing to 1 column below `900px`).
   - **Left Column (`.ponytail-sh`)**: `position: sticky; top: 96px`, monospace uppercase (`12px`, `letter-spacing: 0.18em`), with a holographic bold section number (`01` through `08`) stacked above the section name.
   - **Right Column**: The typographic heading (`h2` + `<em>`), lead paragraph (`.lead`), and hairline-divided rows or split-pane code/case-study viewer.
3. **Numbered Ladder Lists (`.ponytail-ladder`)**:
   - 3-column hairline rows (`grid-template-columns: 56px 1fr auto; padding: 17px 0; border-top: 1px solid var(--line)`) with monospace index (`01`, `02`...), primary title/claim, and right-aligned monospace outcome/stack.
4. **Split-Pane Code & Case-Study Reviewer (`.ponytail-rv`)**:
   - Modeled after `ponytail.dev` Section `05 Review`: a single `1px solid var(--line)` container (`border-radius: 18px`) split 50/50 into a left preview/architecture pane and a right interactive findings/projects list.
5. **Footer Signature (`Footer.tsx`)**:
   - Large monospace brand mark (`chep` + `.cur`), italic monospace motto (`"b u, b ur self — The best system is the one staff can run without a manual."`), and a clean horizontal row of plain text links.

---

## 4. Anti-AI-Slop Rules (Ponytail + Impeccable Enforcement)

- **Zero Nested Cards**: Dividers (`1px solid var(--line)`) separate items; never wrap a card inside another card.
- **Zero Fake Graphs or Mascots**: No decorative bar charts without real data, no cursor-tracking eyes, no `page-mascot`.
- **Preserve All Real Portfolio Data & Features**:
  - **10 Projects** in `src/data/projects.ts` (including **LinkCoop** at `https://linkcoop.site` and **Dahonari** for Bongbongan Elementary School) + **16 Built Systems** in `src/data/resources.ts`.
  - **26 Hardware & Software Gears** in `src/data/gear.ts`.
  - **14 Verified Certifications** in `src/data/certifications.ts` (strictly non-clickable `cursor-default`).
  - **Multilingual Profanity Filter** (`src/utils/profanityFilter.ts`) active on all chat/assistant inputs.
