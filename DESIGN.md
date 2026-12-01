# DESIGN.md — Ponytail 5 Editorial Design System (`chep.website`)

## 1. Visual World & Reference
- **Primary Reference**: **[ponytail.dev](https://ponytail.dev/)** (*Ponytail 5: Half the code. And yet better.*) combined with **[impeccable.style](https://impeccable.style/)** anti-AI-slop craft rules.
- **Aesthetic Philosophy**: Editorial monospace authority, warm bone ink (`#efe9dd`) on deep obsidian (`#070606`) in Dark Mode (and crisp obsidian ink `#121110` on archival warm paper `#f7f4ed` in Light Mode), two-column sticky numbered section rails (`01`–`08`), `1px` hairline row dividers instead of bloated card grids, and a single holographic gradient accent (`--holo: linear-gradient(120deg, #7fe3f5 0%, #b49cff 50%, #ff9fd8 100%)`).

## 2. Color & Holographic Tokens (`src/index.css`)

| Variable | Dark Mode (`ponytail.dev` Default) | Light Mode (Archival Warm Bone) | Usage |
|---|---|---|---|
| `--background` | `#070606` | `#f7f4ed` | Page background canvas |
| `--foreground` | `#efe9dd` | `#121110` | Primary headings & high-contrast ink |
| `--soft` | `#cfc8ba` | `#2e2b27` | Lead copy & primary descriptions |
| `--muted-foreground` | `#9a9284` | `#635c51` | Italic `<em>` headline counterpoints & secondary text |
| `--faint` | `#6a6358` | `#8c8478` | Inactive text tabs, line numbers, fine print |
| `--border` | `rgba(239, 233, 221, 0.12)` | `rgba(18, 17, 16, 0.12)` | `1px solid` section & ladder hairlines |
| `--holo` | `linear-gradient(120deg, #7fe3f5 0%, #b49cff 50%, #ff9fd8 100%)` | `linear-gradient(120deg, #0284c7 0%, #7c3aed 50%, #db2777 100%)` | `.holo` text clip, `.cur` blinking cursor, `.ponytail-pill` border |

## 3. Typography & Layout Rules
- **Display & Section Headings (`h1`, `h2`)**: `'JetBrains Mono', ui-monospace, 'SF Mono', monospace`, weight `800`, tracking `-0.045em`, line-height `1.08`, with italic `<em>` second line in `var(--muted-foreground)`.
- **Body Copy**: `system-ui, -apple-system, 'Inter', sans-serif`, `17px` base rhythm, constrained to `58ch` max measure.
- **Two-Column Section Rail (`.ponytail-sec`)**:
  - `border-top: 1px solid var(--border); padding-top: 30px;`
  - Desktop grid: `170px minmax(0, 1fr)` with `56px` column gap.
  - Sticky left rail (`.ponytail-sh`): `position: sticky; top: 96px; font-family: var(--mono); font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase;` with `.holo` section number (`01`–`08`).
- **Text-Underline Switchers (`.ponytail-switch`)**: Plain text buttons with bottom `1px` border on `aria-selected="true"`.
