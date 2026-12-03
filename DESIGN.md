# DESIGN.md — Projekts Vision Visual System

## 1. Visual Identity & Aesthetic Direction

Dark obsidian surfaces paired with pearl foreground typography and restrained lavender light accents. Emphasis comes from scale, weight, spacing, and crisp hairlines rather than decorative gradients or heavy boxes.

## 2. Color & Semantic Tokens (`app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--bg` | `#050507` | Primary page canvas |
| `--surface` | `#0c0c11` | Primary card & panel surface |
| `--surface-raised` | `#13131b` | Elevated interactive card / hover surface |
| `--border-subtle` (`--hairline`) | `rgba(255, 255, 255, 0.08)` | Default structural hairline |
| `--border-strong` (`--hairline-hover`) | `rgba(255, 255, 255, 0.18)` | Hover & active hairline |
| `--text` | `#F4F4F8` | Primary body & heading foreground |
| `--text-secondary` | `#C6C6D6` | Supporting prose on dark surfaces (`>= 10:1` on `#050507`) |
| `--muted` | `#9A9AAE` | Secondary metadata & labels (`~7.4:1` on `#050507`) |
| `--lavender` | `#A9A9BC` | Subdued UI accent & caret |
| `--lavender-hi` | `#EFE6FF` | High-brightness lavender highlight & inner glow core |
| `--halo` | `#B9A6FF` | Focus-visible ring (`2px solid var(--halo)`) & ambient halo |
| `--status-success` | `#34D399` | Positive / verified status (always paired with text/icon) |
| `--status-warning` | `#FBBF24` | Incomplete / caution status (always paired with text/icon) |
| `--status-error` | `#F87171` | Error / destructive status (always paired with text/icon) |

## 3. Typography & Measure

- **Font Family:** Self-hosted `Outfit` (`public/fonts/outfit-latin.woff2`, weights `400–700`, `font-display: swap`) with system sans fallback.
- **Body Measure:** `--measure-body: 68ch` (within `65–75ch`).
- **Tabular Numerals:** Pricing, counts, and metrics use `font-variant-numeric: tabular-nums`.
- **Headings:** Balanced wrapping (`text-wrap: balance`), clear scale steps, tight negative tracking (`>= -0.04em` floor), and more space above headings than below.

## 4. Layout, Responsive Breakpoints & Touch Targets

- **Container:** `--max-w: 1300px` with responsive inline padding (`clamp(20px, 4vw, 48px)`).
- **Touch Floor:** `--touch-min: 44px` enforced on navigation links, disclosure summaries, buttons, and interactive triggers.
- **Overflow Safety:** `overflow-x: clip` on `html` and `body`; grid children use `minmax(0, 1fr)` so `360px` and `390px` viewports have zero horizontal overflow.
- **Mobile Stacking:** Package comparison grids and ownership comparison columns stack vertically on mobile (`<= 960px` / `<= 840px`) — never horizontal-scroll for core comparisons.

## 5. Accessibility, Motion & Craft Floor

- **WCAG 2.2 AA Contrast:** Body text `>= 4.5:1`, large text & UI borders `>= 3:1`.
- **Keyboard & Focus:** Clear `:focus-visible` `2px solid var(--halo)` ring with `3px` offset; interactive disclosures (`<details>`/`<summary>`) work via click, Enter/Space, and Escape without hover-only dependencies.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables non-essential transitions and animations.
- **Craft Rules Enforced:**
  - Zero eyebrows/kickers above headings.
  - Zero gradient text or colored side-borders (`> 1px`).
  - Consistent SVG stroke icons (`1.6–1.75px` stroke, `aria-hidden="true"`). Never use emoji as UI icons.
  - Descriptive anchor labels everywhere (see `GENERIC_ANCHORS` in `scripts/audit-live-seo.mjs`).
  - Zero marketing clichés (`BANNED_PHRASES` in `scripts/check-seo-quality.mjs`) or unrequested developer jargon in buyer copy (`BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md` §5.1).
