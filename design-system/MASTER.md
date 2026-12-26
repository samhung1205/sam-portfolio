# Design System — Sam Hung Personal Portfolio

**Status:** Authoritative production design system (Preserve-and-Polish redesign)
**Last reviewed:** 2026-12-26 (site redesign; see `docs/reports/2026-12-26-redesign.md`)
**Supersedes:** the original `MASTER.md` tracked as the legacy baseline at commit `2aa3e99` (still available in Git history — this rewrite does not delete that history, only the working content of this file)

> Two label types are used throughout this document:
> - **[RULE]** — a design decision. Not automatically checked; enforced by review and by following this document.
> - **[CI]** — mechanically enforced today by `npm run verify` (`scripts/verify.mjs` + `scripts/lib/checks.mjs`). If a `[CI]` line and the actual check ever disagree, the check is correct until this doc is updated — file that as a doc bug, not a code bug.
>
> This document does not use "Phase 1/2/3" to describe rollout stages — that language collided with this project's own numbered work phases in earlier drafts. Where a rollout order is needed, this doc says **Now** (already true or already CI-enforced), **Planned** (specified, not yet implemented), or **Deferred** (explicitly not scheduled).

---

## 1. Product / Design Principles

This is a personal site for one person with four kinds of service (websites and tools, data analysis, AI and image recognition, maths tutoring). It is read by people who may want to hire, commission or study with Sam, and by recruiters. Plain-language copy comes first; technical depth lives on the Research, Resume and case-study pages.

**[RULE] Identity anchor.** *Preserve-and-Polish.* The site must remain recognizably the current portfolio — same graphite and copper palette, same card style and motion, same portrait-led identity — refined in execution, not replaced in concept. This document is not a request for a new visual language.

**[RULE] What this site is not.** Not an AI SaaS landing page, not an editorial/publication design, not brutalist, not a design-agency portfolio, not a cyberpunk/futuristic interface. If a proposed change's justification is "this is how AI/tech products look," that is disqualifying, not persuasive.

**[RULE] Evidence over decoration.** Technical credibility comes from real projects, real screenshots, architecture diagrams, results, and writing — never from decorative circuitry, gradients, particles, or generic AI iconography standing in for content that doesn't exist yet.

### 1.1 Implementation Constraints

**[RULE]** This design system must be implemented within the existing architecture, not alongside a new one:

- Static HTML/CSS/JavaScript. No framework migration as part of this redesign.
- The shared `_src/` layout/build system remains authoritative — generated pages are never hand-edited.
- The Notion → article pipeline (`scripts/sync-notion.mjs`) must remain compatible.
- Existing CI/verification gates (`npm run verify`) must continue to pass throughout implementation, not just at the end.

This is a boundary, not an engineering plan — see §19 for the specific files this revision touches.

---

## 2. Visual Identity

**[RULE] Character.** Clean, confident, quietly technical. Modern software-engineer portfolio — not a student assignment, not a marketing microsite.

**[RULE] Retired as the site's identity label.** *"Bento Personal Brand"* is retired. Bento-style grouping may still appear where content genuinely has mixed weights (see §11), but it is no longer the name of the design direction, and nothing should be built specifically to *be* a bento layout.

**[RULE] Anti-patterns — explicit, permanent.**
- No deep-navy or dark-blue identity.
- No blue → indigo → cyan (or purple) gradient system.
- No neon accents, no glow-heavy surfaces (`box-shadow` blur used for depth is fine; blur used to simulate light-emission is not).
- No glassmorphism as a dominant treatment (the portrait badge's `backdrop-filter` is a narrow, justified exception — see §10 — not a precedent).
- No decorative neural-network / circuit-board / particle motifs. **Exception:** the logo's own line-and-node shape, used beside the hero portrait (§8.1), as one thin line in the About header, and in the four service icons. Do not repeat it elsewhere.
- No English eyebrow labels, technology tag rows, status badges or job titles in the page copy.
- No warm-paper / cream editorial palette (this was evaluated and explicitly rejected during design-direction exploration).
- No card-everything layout, no excessive pill badges, no fake-terminal decoration.

---

## 3. Color Tokens

Light-first. **[RULE] Dark mode is Deferred** — no production dark palette is defined by this document. Do not design new components around an assumed dark variant. When dark mode is scheduled, it gets its own design pass and its own contrast-pair audit; it does not inherit assumptions from this section.

### 3.1 Neutral system

| Token | Value | Usage |
|---|---:|---|
| `--color-bg` | `#FAFAFA` | Page background |
| `--color-bg-alt` | `#F4F4F5` | Alternating section band |
| `--color-surface` | `#FFFFFF` | Cards, nav, form fields |
| `--color-border` | `#E4E4E7` | Default hairline border |
| `--color-text` | `#18181B` | Primary text |
| `--color-text-muted` | `#52525B` | Secondary text |
| `--color-text-dim` | `#6A6A70` | Tertiary / de-emphasized text |

**[RULE] No blue-tinted neutrals.** The previous system's border (`#D8E2F0`) and alt-background (`#EEF4FF`) carried a blue cast into what should have been neutral gray — this was a primary source of the site reading as a generic AI/SaaS template. Every neutral token above is genuinely achromatic or near-achromatic. This is a hard constraint, not a preference: a future accent change must not re-introduce hue into `--color-bg`, `--color-bg-alt`, or `--color-border`.

### 3.2 Brand accent — Muted Copper

| Token | Value | Usage |
|---|---:|---|
| `--color-primary` | `#9C5A3C` | Interactive default: primary button fill, active nav state, links |
| `--color-primary-hover` | `#7A4429` | Hover / pressed state; also used as `--color-accent-text` (small accent text — eyebrows, icons — where a stronger, AA-safer copper is needed) |

**[RULE] Copper is a role, not a surface fill.** Copper is for things the user can act on or that deserve one point of emphasis — buttons, active states, icon accents, the one metric on a case-study page. **Large surfaces (page background, section bands, card fills) must never carry a copper tint.** This mirrors §3.1: an accent hue leaking into the neutral system is the exact failure mode being corrected.

**[RULE] Retired token.** The previous three-hue system (`--color-primary` blue / `--color-primary-2` indigo / `--color-accent` cyan) is retired. There is one accent family now (copper, two weights). See §19 for the exact CSS-variable migration this implies — this is a **Planned**, not yet implemented, change.

### 3.2.1 Line, tint and ink (2026-12)

| Token | Value | Usage |
|---|---:|---|
| `--color-line` | `#C98A6B` | Logo line beside the portrait, service icons, focus ring on ink |
| `--color-tint` | `#EAD9CF` | The single plate behind the hero portrait |
| `--color-ink` | `#18181B` | Dark bands: home services, home contact, closing CTA, footer |
| `--color-ink-raised` / `--color-ink-border` | `#232327` / `#3F3F46` | Hover fill and dividers on ink |
| `--color-on-ink` / `--color-on-ink-muted` / `--color-on-ink-accent` | `#FAFAFA` / `#C4C4CA` / `#E3A98C` | Text, secondary text, links on ink |

**[RULE]** Ink bands are part of the light theme, not a dark mode. `--color-primary` text does not pass on ink; use `--color-on-ink-accent`.

### 3.3 Status colors

| Token | Value | Usage |
|---|---:|---|
| `--color-success` | `#059669` | "Completed" status |
| `--color-warning` | `#A16207` | "In progress" status — **revised** from `#D97706` |

**2026-12:** no page shows a status, so the `.status` pill and its `--status-*` tokens are gone. The two colors stay reserved for this meaning.

**[RULE] Brand accent and semantic warning are not interchangeable, and must stay visually distinguishable.**

- **Muted Copper** (`--color-primary` / `--color-primary-hover`) = interaction and brand emphasis. Buttons, links, active states, icon accents.
- **Warning** (`--color-warning`) = status only — exclusively the "in progress" project/research badge. Never used for anything interactive or brand-related.

The two families were previously close enough (`#9C5A3C` vs. `#D97706`) that a status badge next to a copper-accented element could misread as related. `--color-warning` is revised to `#A16207` — 16° further around the hue wheel from copper than the legacy value, while still passing AA (4.72:1 on `--color-bg`, 4.92:1 as white-on-fill). Do not tune this value back toward copper for stylistic consistency; the distance is the point.

### 3.4 Contrast

**[CI]** All pairs below are enforced by `checkContrast` against `_src/config/contrast.json` (WCAG 2.1 SC 1.4.3 — 4.5:1 normal text, 3.0:1 large text/UI). Ratios shown are against the new tokens; they must be re-verified by the CI gate once the tokens are implemented, not assumed from this table.

| Foreground | Background | Ratio | Threshold |
|---|---|---:|---:|
| `--color-text` | `--color-bg` | 16.97:1 | 4.5 |
| `--color-text-muted` | `--color-bg` | 7.41:1 | 4.5 |
| `--color-text-dim` | `--color-bg` | 4.63:1 | 4.5 |
| `--color-primary` (as text) | `--color-bg` | 4.81:1 | 4.5 |
| `--color-primary-hover` (as text/accent) | `--color-bg` | 6.83:1 | 4.5 |
| `--color-primary` (white text on fill) | — | 5.02:1 | 4.5 |

**[RULE] Non-text UI boundaries** (inputs, focusable card borders) need 3:1, not the decorative hairline `--color-border` (which measures ≈1.3:1 against white — fine for a quiet divider, not sufficient where a boundary is load-bearing). Use `rgb(var(--c-text-rgb) / 0.35)` or equivalent (~`#8A8A8F`, 3.4:1) for any border that must be perceivable as a boundary, e.g. focus rings, form inputs, interactive card edges.

---

## 4. Typography

**[RULE] Keep the current font stack.** Inter (UI/body), Archivo (display headings, used selectively), Noto Sans TC (CJK), JetBrains Mono (technical/data contexts only — figures, code, tags). **Do not change fonts to chase a detector's "overused font" warning** — Inter's ubiquity is a real signal worth knowing about, but the type-scale problem below is what actually made the site read generic, and fixing the scale is the higher-leverage, lower-risk fix. (This exception is recorded in `.impeccable/config.json` as a sanctioned ignore.)

```css
--font-heading: "Archivo", "Noto Sans TC", sans-serif;
--font-sans: "Inter", "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-mono: "JetBrains Mono", "Fira Code", monospace;
```

### 4.1 Type scale

**[RULE] The core defect being fixed:** in the legacy implementation, 12px text was used 44 times and 16px only 5 times — the dominant reading size on the page was a label size. The scale below fixes this directly.

| Token | Size | Role |
|---|---:|---|
| `--fs-xs` | `0.8125rem` (13px) | Labels, metadata, tags — **not** body text |
| `--fs-sm` | `0.875rem` (14px) | Secondary UI text |
| `--fs-base` | `1rem` (16px) | **Default body text** — normal reading copy belongs here |
| `--fs-md` | `1.125rem` (18px) | Lead paragraphs, card summaries |
| `--fs-lg` | `1.25rem` (20px) | Card titles |
| `--fs-xl` | `1.5rem` (24px) | Small section headings |
| `--fs-h3` | `1.75rem` (28px) | **New — the missing middle heading level**, for sub-section headings that need more weight than 24px but shouldn't compete with a page's main H2 |
| `--fs-2xl` | `2rem` (32px) | — |
| `--fs-3xl` | `2.5rem` (40px) | Section H2 |
| `--fs-4xl` | `3.25rem` (52px) | Page-level H1 (non-hero) |

**[RULE] Sizes in use since 2026-12:** hero 54px, page H1 40px, section H2 28px, feature-card title 24px, other card and service titles 19–20px. On phones H1 is 32px and H2 26px.

Hero H1 keeps its own fluid `clamp()` rule (see §8), since it needs to respond to both viewport width and the hero's fixed-height budget — a fixed step in this table can't do that.

**[RULE] `--fs-xs` moved from 12px to 13px.** This is a value change, not a rename — every existing `var(--fs-xs)` reference is unaffected structurally. It clears the 11px WCAG-adjacent floor with margin and was the single edit that resolved ~44 undersized-text instances at once.

**[RULE] 12px-scale text is for genuine metadata only** — timestamps, fine print, dense table cells where 13px would visibly crowd. It must never be the site's dominant text size again.

### 4.2 Heading hierarchy

**[RULE] Semantic order is required.** No skipping levels (the legacy site skipped H2 → H4 in the bento/feature grid). Visual size is controlled by the type-scale tokens above, independent of semantic level — a visually small H3 is fine; a semantically-skipped H4 is not.

**[CI]** `checkStructuralHtml` verifies each page has exactly one `<h1>` and a present `<main>`; it does not currently walk full heading order for skips. Full no-skip enforcement is **Planned**, not yet a CI gate — see §19.

### 4.3 Line length / rhythm

**[RULE]** Reading-width text (card summaries, paragraphs) is capped at ~62–65ch. Line-height: 1.65 body / 1.55 card text / 1.1–1.2 headings — unchanged from the legacy spec, still correct.

---

## 5. Spacing / Layout

Unchanged from the legacy system — this part was already sound.

| Token | Value |
|---|---:|
| `--space-1` … `--space-9` | `0.25rem` → `6rem`, 4px-based |

- Container: `1120px`–`1200px` max-width.
- Desktop section padding: `80–112px` vertical. **[RULE]** use one consistent value per template, not the legacy's unexplained 64/96/96/96 mix.
- Mobile section padding: `48–64px`.
- Card gap: `20–28px`.

---

## 6. Radius / Border / Shadow

| Token | Value | Usage |
|---|---:|---|
| `--radius-sm` | `8px` | Small controls, tags |
| `--radius-md` | `10px` | Buttons, inputs, Tier-3 fallback tiles |
| `--radius-lg` | `16px` | Standard (Tier-2) cards, credential blocks |
| `--radius-xl` | `20–22px` | Featured (Tier-1) card, portrait frame |

```css
--shadow-sm: 0 1px 2px rgb(var(--c-text-rgb) / 0.06);
--shadow-md: 0 12px 30px rgb(var(--c-text-rgb) / 0.08);
```

**[RULE] `--shadow-lg` and `--shadow-glow` are retired.** The legacy 24px/60px-blur shadow and the copper-tinted glow shadow are both gone. The portrait frame's shadow is reduced to `0 18px 44px rgb(var(--c-text-rgb) / 0.10)` — present but quiet.

**[RULE] Elevation communicates hierarchy, not decoration.** Exactly one shadow weight differentiates Tier-1 from Tier-2/3 (see §11) — not a shadow-per-hover-state system. Hover-lift is limited to linked project cards (see §16).

---

## 7. Navigation

**[RULE] Four items:** 服務 (`services.html`), 作品 (`projects.html`), 關於 (`about.html`), 聯絡 (`index.html#contact`). They come from `_src/config/nav.json`.

**[RULE] Pages outside the menu keep their URLs and need a visible way in:**

| Page | Entry points | Menu item marked active |
|---|---|---|
| Research | tab on 作品, footer, relevant links | 作品 |
| Case studies | project cards | 作品 |
| Resume | hero button, 關於, footer | 關於 |
| Articles | footer link, added to `nav.json` once an article is published | 關於 |

**[RULE] No hamburger.** All four items stay visible at every width down to 320px and must stay on one line (`white-space: nowrap`). From 768px 聯絡 is the filled copper button; below that it is a plain item so the row fits.

**[RULE]** Sticky top, 64px high, light surface, visible active state plus `aria-current`, visible focus, ≥44px targets, and a skip link as the first focusable element.

**[CI]** `checkNavConfig`, `checkSharedShellIntegrity` and `checkShellFreshness` keep every page's menu in step with `nav.json` and the shared partials.

---

## 8. Hero

**[RULE] Content:** greeting with name, one-line positioning, one line of background, two buttons (與我聯絡 / 我的履歷), portrait. No eyebrow, job title, availability bar or credential pills.

### 8.1 Portrait

**[RULE]** The frame comes from the logo: a rounded rectangle with 30° cuts at top right and bottom left, a white border, one soft shadow, one tinted plate behind it, and one copper line with two nodes that follows the cut edge. The line enters from the left edge of the page and meets the lower-left cut.

- Drawn as one SVG on a 520×640 grid; the photo is an `<img>` clipped with `clip-path: url(#portrait-clip)`, so alt text, `srcset` and lazy decoding still work.
- Change the shape in `_src/pages/index.html` (frame path and `#portrait-clip` must match), sizes in `.portrait*` in `css/style.css`.
- The About page has no photo. It shows the original "At a Glance" table (`.profile-snapshot`); separators stay at the end of a line when items wrap. One 3px copper line with a single node (`.about-hero__line`) runs from the left page edge to the table; hidden below 768px. No plate and no second line. The angled frame is for the hero and share image only.

### 8.2 Viewport behaviour

**[RULE] The hero ends exactly at the bottom of the first screen on every size.** The height is `100svh - var(--nav-h)`; the portrait scales inside the remaining space with container query units. The services band must not show before scrolling.

- Landscape: text left, portrait right. From 1600px wide and 950px tall the portrait column widens.
- Portrait orientation up to 1099px: text on top, portrait below.

### 8.3 Inner page heroes (2026-12-27)

- **Work and Research** are two tabs of one page family and share `.page-hero--works`: same height at every width, tabs pinned to the bottom, `research_bg.webp` on the right only (hidden at ≤720px). The height is `--works-hero-h`, taken from Research, the longer text. Re-measure both pages after changing either text.
- **Services** has four cards (`.service-jump`, icon directly above title, no arrow) that jump to each section: 4 in a row from 1024px, 2×2 with descriptions from 640px, 2×2 with title only on phones.
- **Tutoring** puts the tangent drawing and the teaching background in one ink card (`.tutor-card`); the award comes first in the accent colour. **Terms** are two equal cards (`.term-card`: freelance, tutoring) with the same rows — cost, time, what to write — and one mail button each; one column below 768px.
- **Long lists and prose** on Resume and Research use `.split--aside`: heading on the left, content on the right from 900px, stacked below that.
- Checked at 24 sizes from 320×480 to 2560×1440 on 2026-12-26: 0px difference.

---

## 9. Buttons / CTA

| Style | Fill | Border | Text |
|---|---|---|---|
| Primary | `--color-primary` solid | none | white, weight 600 |
| Secondary (ghost) | transparent | `--color-border` | `--color-text` |
| Tertiary (text) | none | none | `--color-text-dim`, weight 500, no icon |

**[RULE]** Min-height 44px, `--radius-md`. **No gradient fills** (legacy primary button was a blue→indigo gradient; retired along with the rest of the gradient system). Hover: color change only — **no `translateY` lift, no glow shadow** on buttons (see §16).

---

## 10. Credentials (Proof Pills)

**Status 2026-12: the pill treatment is not used on any page.** Credentials are plain text on Home, About and Resume. The rules below apply only if pills return.

**[RULE] Preserve all real credential content** (location, degree, award, availability status) — this is genuine, earned content and none of it is decorative.

**[RULE] Quiet visual treatment.** Transparent fill, hairline neutral border (not `--color-border`'s full-strength card treatment), `--radius-sm`, no shadow, `--fs-sm` text in `--color-text`. Copper is used **only** on the pill's icon, never as a fill or border color for the pill itself — this is what separates a credential chip from a generic SaaS feature-pill.

---

## 11. Project System

**Status 2026-12.** Two card forms are in use, both keeping the original border, radius, shadow and thumbnail style:

- **Feature card** (`.project-feature`): image left, text right. Used for 順路 on Home, and for 網站與工具 and 競賽 on 作品.
- **Card** (`.card.project-card`): 16:9 image on top. Used for the other three on Home and for 研究 on 作品.

Each card has kind, title, one or two plain sentences, and one main link; 作品 adds Sam's role and one secondary link. No technology tags or status badges. On Home the whole card is clickable through `.is-linked`; the link itself stays the only focus stop. From 768 to 1023px the CareerHack card spans the row. Personal tools without public access show text only.

The tier table below is the earlier specification and still explains how weight is expressed.

**[RULE] Three intentional tiers**, differentiated by spacing, border weight, radius, elevation, and content density — never by decoration alone.

| | Tier 1 — Featured Case Study | Tier 2 — Standard / Documented | Tier 3 — Index / Supporting |
|---|---|---|---|
| Border | `rgb(var(--c-text-rgb)/0.10)` | `--color-border` | none (flat fill or table row) |
| Radius | `--radius-xl` | `--radius-lg` | `--radius-md` |
| Shadow | `--shadow-md` (the only elevated tier) | none | none |
| Content | thumbnail, title, one outcome sentence, verified metric *if it exists*, short role/stack line, "View Case Study" CTA | title, summary, role, highlights, tags, links | name, stack, year, link |
| Count | 1–2 projects max | remaining featured-page projects | everything else |

**[RULE] Featured-card content is intentionally shallow.** Problem / Approach / Architecture / Results / Trade-offs belong on the **Case Study detail page**, not the homepage card. A prototype that put full narrative content into a wider Tier-1 card was explicitly rejected — "featured" means *scan-friendly and pointing somewhere deeper*, not *a bigger card with more text in it*.

**[RULE] Only the strongest 1–2 projects get a full Case Study page.** Everything else stays at Tier 2/3 depth. Do not build case-study infrastructure for every project.

**[RULE] Card height remains content-driven; never encode fixed production heights.** The two Home Tier-1 cards are one deliberate comparison pair, so their outer surfaces stretch to equal height while they share a row and their CTAs align at the bottom. This is grid alignment, not a fixed pixel height. Once the layout becomes single-column, each card returns to its natural content height. Other project tiers remain natural-height.

---

## 12. Project Imagery

**2026-12:** CareerHack uses the team award photo, cropped to 16:9 (`previews/CareerHack.webp`). The earlier "C → Rust" type image is retired.

**[RULE] Two legitimate states only.**

**A — Real artifact available.** Screenshot, architecture diagram, evaluation/result plot — `object-fit: cover`, real evidence. Always replaces the fallback the moment a real artifact exists.

**B — Artifact not yet available.** A **finished neutral fallback**: solid tinted fill (`rgb(var(--c-text-rgb) / 0.045)`), a real hairline solid border (not dashed), centered on the project's existing `slug`/short identifier at reduced opacity. This is a monogram-tile pattern (the same family used by GitHub/Vercel for repos without a preview image) — a deliberately finished system, not a placeholder apologizing for itself.

**[RULE] Explicitly forbidden for state B:** "待補" or any equivalent apology text, dashed/unfinished-looking borders, fabricated screenshots, blue/cyan gradients, radial glow. All five were present in the legacy implementation and are retired.

---

## 13. Skills

**[RULE] Percentage skill bars are permanently removed.** No proficiency percentages, no animated fill bars, no invented scores of any kind — a self-rated "90%" is not evidence and does not become evidence by being decorated.

**[RULE] Replacement: evidence-oriented groups.**

```
AI & Machine Learning     → PyTorch/scikit-learn, LangChain/LangGraph, RAG/Tool Calling, YOLO/CV
Software & Systems        → Python, TypeScript/JS, Git, FastAPI/Flask, Docker
Statistics & Data         → Experimental Design, Statistical Modeling, Optimization, Data Analysis
```

Each group may close with a plain-text line connecting it to real, named projects/experience — e.g. *"實際運用於：YOLO System、SDDE 資料工程工作台."* **[RULE]** Skills are chips inside a grouped block, not individually large badges — the group is the visual unit, not the individual skill.

---

## 14. Articles

**[RULE] Preserve the working Notion → static-HTML pipeline** (`scripts/sync-notion.mjs`, `_src/`, `articles/`). This infrastructure is sound and out of scope for this revision.

**[RULE] Reading surface — professional, not editorial.** This project explicitly evaluated and rejected a magazine/academic-publication visual identity for the whole site (Field Notes direction). Articles get a clean, competent reading surface consistent with the rest of the site's system — not a separate visual language.

Requirements:
- Readable measure (~65–70ch), `--fs-base` (16px) body minimum.
- Robust inline-code and long-URL wrapping (`overflow-wrap`) — **[CI]** `checkArticleRobustness` already guards a specific mobile line-wrap regression here; keep it green.
- Block code: horizontally scrollable, never causes page-level horizontal overflow.
- Clear, non-skipped heading hierarchy (§4.2).
- Useful metadata (date, reading context) without inventing metrics that don't exist (no fake "5 min read" precision if it isn't computed from real content).
- Keyboard-accessible prev/next or index navigation.

---

## 15. Contact

**[RULE]** 聯絡 always leads to the contact band on Home (`index.html#contact`), where the address is visible text and three common reasons for writing open a mail with a matching subject.

- Service pages use `mailto:` links with a subject for that service.
- Services, Work, Research, About and Resume all end with the same dark `.cta-band`. On Resume it carries `#contact`, with GitHub and LinkedIn beside the mail button.
- There is no contact form. Do not add one without a working backend.

**[CI]** `checkStructuralHtml` verifies internal links; it cannot verify the address itself.

---

## 16. Motion

**[RULE] Quiet and functional.** Kept from the original site by request (2026-12):

- Cards below the first screen fade in once while scrolling. Content is visible by default; `js/main.js` adds `is-armed` only to `.reveal` items that start below the fold, then removes it. No JavaScript, reduced motion, or printing means everything is simply visible.
- Linked project cards lift 4px and their image scales to 1.02 on hover, on devices with hover only.
- The hero and page headers never fade in.

**[RULE] Explicitly retired:**
- Scroll-reveal as a dependency for seeing content (`.reveal { opacity: 0 }` with no `<noscript>` fallback — confirmed during audit: with JS disabled, all 14 reveal-gated elements on the homepage stay invisible. This is a real defect, not a style preference, and must be fixed regardless of the motion-philosophy decision: either remove scroll-reveal entirely, or ship a `<noscript>` rule forcing `opacity:1`.)
- Hover-lift on buttons and on cards that are not links.
- Parallax.
- Animated percentage bars (moot once §13 ships, but stated explicitly).
- Animating layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`) for any reason — animate `transform`/`opacity` only.

**[CI]** `prefers-reduced-motion: reduce` support is required and already present in the legacy CSS (`scroll-behavior: auto` override) — preserve it through this revision.

**[RULE] Core content must survive JavaScript failure.** This is the same principle behind the scroll-reveal fix above, stated as a general requirement: nothing essential to reading the page may depend on JS execution succeeding.

---

## 17. Responsive Contract

**[RULE] Replace the legacy's three uncoordinated breakpoints** (900px / 820px / 720px, each governing different, unrelated concerns with no documented relationship) **with one explicit structural boundary plus a documented height refinement layer.**

### 17.0 Bands in use since 2026-12

| Range | Layout |
|---|---|
| ≥1024px | Desktop layout; services in 4 columns, Home cards in 3 |
| 768–1023px | Services 2×2, Home cards in 2, CareerHack spans the row; hero follows orientation (§8.2) |
| ≤767px | Single column; menu items stay visible, 聯絡 loses its button fill |

No page may scroll sideways at 320px or wider. Sections 17.1–17.3 describe the previous six-item layout and are kept as history.

### 17.1 Width bands

| Band | Range | Hero | Project grid | Nav |
|---|---|---|---|---|
| **Desktop** | ≥1201px | Two-column, full portrait scale | 3-column (Tier-1 spans 2) | Inline |
| **Laptop / Tablet** | 901–1200px | Two-column, same structure, spacing/portrait may scale down at short heights (§17.2) | 2–3 column depending on fit | All 6 destinations preserved; Contact collapses labelled → icon-only if crowded (§7) |
| **Mobile** | ≤900px | Single column, portrait full-width capped ~400px, viewport-fill constraint released | Single column, tiers stack top-to-bottom in priority order | Collapsed, icon-only Contact |

The 900/901px boundary is not arbitrary — it's the one breakpoint actually validated during prototyping (hero collapse, project-grid collapse, and touch-target audit were all tested at exactly this boundary and confirmed clean at both 1440×900 and 375×812).

### 17.2 Height refinement (laptop/desktop only)

Two existing height-based rules already live in production CSS at `min-width:901px and max-height:820px` / `max-height:700px`, scaling the hero's portrait and spacing down for short-viewport laptops (e.g. 1366×768). **These are kept and extended, not replaced** — validated exact at 1366×768 (704px hero, 0px overhang). **[RULE — implementation note]** both existing rules currently reference `.hero-mini-grid`/`.mini-card`, which are dead once §8's mini-card removal ships; that dead CSS must be cleaned up as part of the same change, not left in place.

### 17.3 What is explicitly retired

The separate 820px nav-only and 720px type/hero-polish breakpoints are folded into the 900px structural boundary **unless** implementation testing shows the nav (now wider, with the new Contact pill) no longer fits down to 900px. This is not an unresolved design decision — §7 already specifies the required fallback behavior (labelled → icon-only Contact) precisely so the nav can degrade gracefully at whatever width it actually breaks, without that width needing to be known in advance.

---

## 18. Accessibility

**[RULE] Baseline (all of the below, no exceptions without a written, reviewed reason):**

- WCAG AA contrast — 4.5:1 normal text, 3.0:1 large text/UI (§3.4).
- Small icons are inline SVG from `scripts/lib/icons.mjs` (`.icon`): they inherit text size and color and are `aria-hidden`; no external icon library.
- ≥44×44px interactive targets, everywhere, including footer/social icons and card footer links (the legacy site shipped several at 20–32px; all confirmed fixed in prototype).
- Valid `aria-controls`/`id` relationships on toggles.
- Visible `:focus-visible` on every interactive element.
- `prefers-reduced-motion` respected.
- Semantically correct, non-skipped heading hierarchy.
- No horizontal page overflow at any supported viewport.
- Meaningful `alt` text on informative images (decorative images — e.g. the monogram fallback tiles — use `aria-hidden` or empty `alt`, matching current `.card__thumb` practice).
- Full keyboard operability, including the mobile menu and the new nav Contact action.

### 18.1 [CI] enforcement map — what is actually mechanically checked today

| Requirement | Enforced by |
|---|---|
| Structural HTML (title/description/`<main>`/single `<h1>`/`aria-controls`/internal links resolve) | `checkStructuralHtml` |
| Nav matches `nav.json` | `checkNavConfig` |
| One shared nav/shell source (no drift between pages) | `checkSharedShellIntegrity` |
| Generated pages (incl. Notion-synced articles) use the current shared shell, not a stale one | `checkShellFreshness` |
| No unexplained hardcoded color literals (must be a token, or a documented exception in `COLOR_EXCEPTIONS`) | `checkColorTokenDiscipline` |
| WCAG contrast on the declared pairs | `checkContrast` against `_src/config/contrast.json` |
| Article mobile line-wrap regression | `checkArticleRobustness` |
| Build output matches `_src/pages/*.html` source | `build.mjs --check` |

Everything else in this document (touch-target size, heading-skip detection, motion rules, focus-visible presence, alt-text quality) is currently a **[RULE]** — real, required, but caught by review, not by `npm run verify`. Closing that gap is listed in §20.

---

## 19. Known Conflicts With Current Code/Config

> **2026-12-26:** items 1–7 below are resolved or no longer apply. The logo is still a raster image (`logo.webp`); a vector file is still wanted. Style rules that no page used (eyebrow, status pill, bento, feature, form, CTA panel, live dot and related tokens) were deleted on 2026-12-26; restore them from Git history if one is needed again.

This section exists so implementation doesn't silently drift from this document. Nothing below is a design ambiguity — these are places where **today's code still reflects the old system** and must change to match what §3–§17 specify.

1. **`css/style.css` `:root` still defines the retired blue/indigo/cyan triad** (`--color-primary: #2563EB`, `--color-primary-2: #4F46E5`, `--color-accent: #0891B2`) and the blue-tinted neutrals (`--color-bg-alt: #EEF4FF`, `--color-border: #D8E2F0`). These need updating to §3's values.
2. **`--color-accent` as an independent hue is retired**, but `--c-accent-rgb` is referenced directly in several gradient/glow declarations throughout `style.css` (hero glow, card-thumb radial glow, bento gradients, CTA-panel gradient) — all of which are separately retired by §2/§12/§16. Removing the gradients removes most of these references; any that remain should alias to `--color-primary-hover`, not be left pointing at a hue that no longer exists in the palette.
3. **`_src/config/contrast.json`'s declared pairs reference `--color-accent-text` and `--color-primary-2` by name** — both token *names* are kept (§3.2 aliases `--color-primary-hover` to the accent-text role), but their *values* change. The CI gate must be re-run after the token update, not assumed to still pass from this document's math alone.
4. **`js/main.js`'s `projectCardHTML()` and skills-rendering functions** generate the legacy card structure (highlights + dual GitHub/Demo links on every tier, percentage-bar skill markup) — both need rewriting to match §11 (tier-differentiated content) and §13 (grouped skills, no bars). A prototype-only client-side DOM patch was used during design-lock prototyping to *demonstrate* the target structure; that patch is not production code and must not ship.
5. **`_src/config/nav.json`'s `brand` object has no field for a persistent Contact action or a populated wordmark** — `.nav__brand-text` currently renders empty in production (a known, pre-existing gap); §7 depends on this being addressed.
6. **`assets/images/logo.png`** is a raster PNG with the wordmark baked into the image and a blue/gradient rainbow-copper treatment — needs a real SVG replacing it, with the wordmark separated out into the existing `.nav__brand-text` slot (see the asset requirement immediately below).
7. **Two existing `@media (max-width: 900px)` blocks** already exist independently in `style.css` for unrelated concerns (`.page-hero` treatment) — §17's consolidation should merge into this existing boundary, not add a third one.

**Asset requirement (not a token, a deliverable):** production logo must be vector/SVG, symbol in `--color-primary` (copper), "SAM" wordmark in `--color-text` (graphite), no pale/washed-out wordmark treatment. The design-lock prototype SVG is a structural stand-in, not final art — do not ship it as-is without a design pass.

---

## 20. Known / Deferred Work

**Deferred (explicitly out of scope for this revision):**
- Dark mode — no palette defined; scheduled as its own future design task with its own contrast audit.
- Full no-skip heading-order CI gate (currently a `[RULE]` only — see §18.1).
- Touch-target-size and motion-property CI gates (same — currently review-only).

**Blocking real implementation, not a design question:**
- At least one real project artifact (screenshot/diagram/plot) needs to exist before §12's State A can be verified end-to-end rather than just specified.
- Real vector logo art (§19).

**Master's thesis information architecture (documented here, implemented in the Research phase):**
- The thesis is a **Research** artifact, never an Article. Articles are technical writing; the thesis is primary research output and is delivered mainly as a PDF.
- Planned page: `research/master-thesis.html` — a recruiter-readable Research Overview that stands on its own, with the PDF as the deeper artifact behind a *View Full Thesis PDF* CTA. A reader must never be forced to open the PDF just to understand the work.
- Planned section order: title → research overview → research problem → key contributions → methodology / system overview → architecture & model figures → verified evaluation results → related engineering tools → PDF CTA.
- *Related engineering tools* links out to the two Tier-1 projects (`Yolo-System`, `DetectionData_Engine`), which are the thesis's engineering artifacts. This is the only sanctioned cross-link between Research and Projects.
- Evaluation numbers on that page are subject to the same no-fabrication rule as §11: omit the slot rather than invent a figure.
- Case-study scope is separate from featured status: **Featured Project ≠ Case Study.** `DetectionData_Engine` stays a Featured Project unless and until a case study is explicitly commissioned.
- **Case-study route convention (shipped):** `case-studies/<slug>.html`, authored in `_src/pages/case-studies/` and generated by `build.mjs`, which now walks `_src/pages/` recursively and derives `pathPrefix` from directory depth. No router, no framework. `Yolo-System` is the first one; the thesis (research) is the other planned one.
- **[RULE] A case-study link appears only when a real page exists.** Links are the `links` array on the project record in `js/data.js`; the first is the main link.

**Content, not layout:**
- Whether a verified metric exists for the current Tier-1 featured project. §11 explicitly allows the metric line to be omitted rather than fabricated — do not invent a number to fill the slot.
