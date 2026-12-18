# DESIGN.md · Direction A, "Control Plane"

How the site should look and behave, and why. Read with `docs/PROMPT.md` (behaviour, content) and
`docs/referencias/paginas/*.png` (layout). Priority on conflict: **images for layout, PROMPT.md for
behaviour and content, this file for everything they leave open.**

Sources applied here: `design-taste-frontend` (tasteskill 2.5, aesthetic direction and anti-template
rules) and `web-design-guidelines` (Vercel Web Interface Guidelines, checklist per section). Sections
6 and 7 list where those skills disagree with the brief and how each case is resolved.

---

## 1. The idea in one paragraph

Lucas worked on identity, access and organization hierarchies. The site behaves like the admin
console of that world: an org graph you can merge and split, a "View as" switch that rewrites the
pitch per role (an RBAC joke), a ⌘K palette, and a contact form shaped like an access request. The
metaphor lives in **interactions and metadata**, never in decoration: no fake terminals for
atmosphere, no glowing grids, no hacker green. A recruiter should read it as a clean engineering
portfolio in 10 seconds; an engineer should notice the details in 2 minutes.

## 2. Why it will not look like a template

tasteskill's core test is "made for this client, not from a template". Concretely, for this site:

| Template habit                                 | What we do instead                                                                                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero with avatar, "Hi, I'm…", typing effect    | No photo. H1 states the job in plain words; the visual is the OrgGraph, a working toy of the real work.                                      |
| Three icon cards "Frontend / Backend / DevOps" | Stack is four layered groups whose chips **light up the cases that used them** (cross-highlight). The stack proves itself.                   |
| Gradient blobs, glassmorphism, neon glow       | Flat dark surfaces, 1px lines, one orange accent. The only gradient is the 7% cursor spotlight on the page background.                       |
| Skill bars and percentages                     | Real CV numbers in context (2,482 responses, 86.87% → 89.70%). Nothing self-rated.                                                           |
| Generic project cards with "View project"      | Each case has a mono eyebrow (`04 · authorization design`), a plain title and a stack line; it links to a case page with a demo you can use. |
| Lorem-ish adjectives                           | Copy rules in §5: category first, one hard fact on the first screen, no banned words.                                                        |
| Tilt cards, carousels, marquees                | Removed (the 2023 site used vanilla-tilt). Hover is a 3px lift and a border step, nothing else.                                              |
| Emoji or drawn icons                           | `lucide-react` line icons only for UI affordances (copy, arrow, search, menu). Flags are inline SVG beside the code, never alone.            |

**Kind (tasteskill §1):** software (`site-kind: software`). This allows a dark page, a CSS ground
(the dot grid inside the graph panel), one count and UI fragments as the primary visual. It does
not need photographs: the "real thing" on every screen is UI the visitor can operate (graph, demos,
palette) plus the real FUTFuture screenshot and the Eloah Moreira image.

**What we take from the skill's tooling:** its rules and checklists. **What we do not take:**
`starter.html`, `system.css`, and the palette/hero dealers. The palette, type and hero are already
fixed by the approved mockup, and the stack is React, not a static starter. The skill's checkers
(`consistency.mjs`, `check.mjs`, `perf.mjs`) may be run on `dist/` in phase 7–8. Expected and
accepted failures are listed in §7.

## 3. Tokens

Exact values from the mockup. They are defined once in `src/styles/tokens.css` under `@theme` and
used only through Tailwind utilities or `var(--*)`.

### Colour

| Token                | Value     | Use                                                                         |
| -------------------- | --------- | --------------------------------------------------------------------------- |
| `--bg`               | `#0B0D11` | page background, input fill inside cards                                    |
| `--surface`          | `#10131A` | cards, panels, palette                                                      |
| `--surface-2`        | `#12151B` | nested blocks (code block, stat cards)                                      |
| `--surface-hover`    | `#151920` | hovered card, active palette row, selected list row                         |
| `--line`             | `#1E222A` | dividers, card borders                                                      |
| `--line-strong`      | `#242932` | hovered card border, chip borders                                           |
| `--line-input`       | `#2C313B` | inputs, select, textarea, dashed email chip                                 |
| `--text`             | `#ECEEF2` | headings, primary text                                                      |
| `--text-2`           | `#C9CED6` | body copy on cards, timeline titles                                         |
| `--muted`            | `#A0A7B4` | secondary body, ledes                                                       |
| `--dim`              | `#7C8493` | mono metadata, eyebrows, captions (lightest grey allowed for small text)    |
| `--accent`           | `#FF9F45` | primary button fill, section eyebrows, active states, links in accent       |
| `--accent-ink`       | `#1A0F05` | text on `--accent`                                                          |
| `--accent-soft`      | `#2A1C0E` | tag fill (`owner · end to end`), selected segmented background on light use |
| `--accent-soft-text` | `#FFB877` | text on `--accent-soft`                                                     |
| `--info`             | `#7DB8FF` | code tokens (`task.completed`), informational status only                   |

**Measured contrast (WCAG 2.x):**

| Text token       | on bg | on surface | on surface-2 | on surface-hover |
| ---------------- | ----- | ---------- | ------------ | ---------------- |
| text             | 16.74 | 16.00      | 15.74        | 15.17            |
| text-2           | 12.30 | 11.75      | 11.56        | 11.15            |
| muted            | 8.04  | 7.68       | 7.56         | 7.28             |
| dim              | 5.17  | 4.94       | 4.86         | 4.68             |
| accent           | 9.54  | 9.11       | 8.96         | 8.64             |
| accent-soft-text | 11.46 | 10.95      | 10.77        | 10.38            |
| info             | 9.42  | 9.00       | 8.85         | 8.54             |

`accent-ink` on `accent`: 9.24 · `accent-soft-text` on `accent-soft`: 9.74.

Rules that follow from the numbers:

- **Never put `--dim` on `--accent-soft`** (4.39, fails). Tags on accent-soft use `--accent-soft-text`.
- Nothing darker than `--dim` carries text. Disabled/locked fields keep `--muted` text plus a lock cue,
  not a lighter grey.
- **Known risk:** `--line-input` vs `--surface` is 1.42:1, under the 3:1 non-text target (WCAG 1.4.11).
  Mitigation: every field has a visible label above it, a `--bg` fill that differs from the card,
  and a focus state with the 2px accent ring. If the phase 8 review flags it, raise the border on
  inputs only (not the token) and tell Lucas.

### Graph tokens (sampled from 01-main.png)

The OrgGraph uses five colours that are not in the brief's list but are in the approved mockup.
They exist only as `graph-*` / `accent-line` tokens and are not used outside the graph.

| Token                     | Value     | Use                                 |
| ------------------------- | --------- | ----------------------------------- |
| `--color-graph-root`      | `#1A1E26` | org node fill, merge button fill    |
| `--color-graph-root-line` | `#464D5B` | org node border                     |
| `--color-graph-role-line` | `#2A2E38` | role node border                    |
| `--color-graph-edge`      | `#3A404B` | edges                               |
| `--color-graph-dot`       | `#1F242D` | canvas dot grid (2px every 20px)    |
| `--color-accent-line`     | `#3A2A1A` | accent-tinted border (merge button) |

Node levels: org = graph-root fill + bright text; unit = surface-2 + line + muted text;
role = surface-2 + role-line + dim text. Labels are Geist Mono ~11.5px with 10px padding at the
572px panel, scaled with the panel (`cqw`) and floored at 11px on phones.

### Type

| Role                  | Font       | Size / line-height     | Tracking | Weight  |
| --------------------- | ---------- | ---------------------- | -------- | ------- |
| H1 (home)             | Geist      | 60 / 1.03 (mobile ~40) | -0.035em | 600     |
| H1 (case study)       | Geist      | 60 / 1.03              | -0.035em | 600     |
| H2                    | Geist      | 44 / 1.08 (mobile ~32) | -0.03em  | 600     |
| H3 / card title       | Geist      | 22–24 / 1.2            | -0.015em | 600     |
| Lede                  | Geist      | 18–19 / 1.55           | 0        | 400     |
| Body                  | Geist      | 16 / 1.55              | 0        | 400     |
| Small body            | Geist      | 14–15 / 1.5            | 0        | 400     |
| Eyebrow / meta / code | Geist Mono | 12–13 / 1.4            | 0.02em   | 400–500 |

- Self-hosted via `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Preload the
  Geist latin woff2 used by the H1; `font-display: swap`.
- Headings use `text-wrap: balance`; body paragraphs `text-wrap: pretty`; max measure ~68ch.
- Numbers in the impact strip, stat cards and timeline years use `font-variant-numeric: tabular-nums`.
- Mono eyebrows are written in lower case in the source (`01 / selected work`). The few upper-case
  labels in the mockup (`VIEW AS`, palette group names) are set with `text-transform` on lower/sentence-case
  source text so screen readers do not spell them.

### Space, radius, layout

- Container: `max-width: 1200px`, side padding 40px (20px under 640px). One container class for
  every section, so left and right content edges match everywhere (tasteskill house rule 4).
- 8px base grid. Section vertical padding ~120px desktop / ~72px mobile, as in the mockup.
- Radius scale: 8 (chips, inputs, buttons), 10 (small panels, stat cards, list rows), 16 (cards),
  18 (feature panels, graph panel, palette dialog). No other radii.
- Borders are 1px `--line`; hovered card `--line-strong`. No shadows except the palette dialog and
  toasts (soft, large blur, low alpha).

## 4. Components (one family each)

One button pair, one card style, one chip style, one link look (tasteskill "one system").

- **Button / primary:** accent fill, accent-ink text, 44px min height, radius 8, arrow icon right.
- **Button / secondary:** `--surface` fill, `--line-strong` border, `--text`.
- **Email chip:** mono, dashed `--line-input` border, copy icon; click copies and shows a toast.
- **Chip:** pill, `--line-strong` border, `--text-2`; stack chips are buttons (focusable) because they
  drive the cross-highlight.
- **Tag:** small mono label; `accent` variant uses accent-soft + accent-soft-text; neutral uses surface-2 + muted.
- **Card:** `--surface`, 1px `--line`, radius 16, padding 24–28. Linked cards lift 3px, border to
  `--line-strong`, fill to `--surface-hover`.
- **Segmented control:** for View as and the cross-org demo; `aria-pressed`, selected = accent fill.
- **SectionHeader:** mono eyebrow in accent (`NN / name`) + H2 + optional right-aligned muted note.
- **Toast:** bottom-centre, surface + line-strong, mono status line, `aria-live="polite"`, auto-dismiss 2.5s.
- **Code block:** `--surface-2`, mono 13px, comment lines in `--dim`, keys in `--info`, values in `--accent`.

## 5. Copy rules (tasteskill `copy.md` adapted to a personal site)

- The H1 names the category in plain words: "Full-stack engineer." Then what he does.
- One hard fact on the first screen: "2M+ organizations" in the sub-line, and the impact strip below.
- Every heading has a noun that names a thing ("Tools, by layer.", "Products I design, build and ship on my own.").
- Buttons: verb + object ("See the work", "Download CV", "Request access", "Read the case"). Never
  "Learn more", "Discover", "Click here".
- At most two hero buttons plus the email chip.
- Numbers sit in sentences with their unit and stay uneven where real (2,482; 96.3%; ~184).
- Banned: the PROMPT.md list plus the skill's list (robust, powerful, unlock, elevate, supercharge,
  reimagine, next-generation, game-changing, effortless), metaphors in headings, exclamation marks.
- **No em dash in any language.** Year ranges take an en dash (`2024–2026`).
- Ellipsis is the single character `…` ("Type a command or search…", "polling…").
- Brand names, code tokens and identifiers get `translate="no"` (FUTFuture, Agoryn, `org_unit_id`, `merge(rota → nova)`).

## 6. Motion

Tokens (from tasteskill `motion.md`, tuned to the brief):

| Token        | Value                      | Use                                        |
| ------------ | -------------------------- | ------------------------------------------ |
| `--m-in`     | 140ms                      | hover in, colour/border steps              |
| `--m-out`    | 200ms                      | hover out                                  |
| `--m-press`  | 90ms                       | button press (1px down, scale .985)        |
| `--m-panel`  | 200ms                      | palette open, menu sheet, toast            |
| `--m-reveal` | 450ms                      | scroll reveal (fade + 12px), stagger 60ms  |
| `--m-swap`   | 220ms                      | View as text crossfade, language crossfade |
| ease         | `cubic-bezier(.2,.8,.2,1)` | every UI step; no bounce or overshoot      |

What moves and why:

- **Hover layer:** buttons step 1px and press; cards lift 3px; links draw an underline; arrows nudge 3px.
  Fine pointer only; every hover has a matching `:focus-visible` state.
- **OrgGraph:** the one "story" loop on the page, but it only runs on click (merge/split), not by
  time. Node travel 600–700ms ease-in-out, new edge draws with `pathLength`, status line
  `idle · 2 roots → MERGE · RUNNING (polling…) → MERGE · COMPLETED` over ~900ms.
- **Count-up** in the impact strip, once, on first view (brief). Final figures are in the HTML and
  the width is reserved (tabular nums) so nothing shifts.
- **Scroll reveal** (brief): fade + 12px, 60ms stagger, once. Content is visible in the HTML; the
  initial hidden state is applied only after hydration, so no-JS and crawlers see everything.
- **Timeline** line scales with scroll (`useScroll` + `scaleY`).
- **Spotlight:** radial accent at 7% following the cursor on the page background, rAF throttled,
  off on touch and reduced motion.
- **Lenis** smooth scroll, off under reduced motion; anchor jumps respect the sticky header (`scroll-margin-top`).
- Only `transform` and `opacity` animate. Never `transition: all`. Never animate height.

**Reduced motion:** no Lenis, no spotlight, no count-up, no pulse, no reveal travel; opacity-only
transitions ≤ 150ms; the graph jumps to its end state with the status text still updating.

**Skill vs brief, motion conflicts (brief wins, limits from the skill kept):**

| tasteskill says                     | Brief says                  | Resolution                                                                                                  |
| ----------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------- |
| No scroll reveal on any card or row | Scroll reveal, 60ms stagger | Follow the brief. Keep it subtle: 12px, once, never on the hero, never re-trigger, never longer than 450ms. |
| No smooth-scroll library            | Lenis                       | Follow the brief; off under reduced motion; never hijack keyboard or anchor scrolling.                      |
| Count only on load in the hero      | Count-up on viewport entry  | Follow the brief; once per page load; final figure in the DOM.                                              |
| No lone pulsing dot                 | Pulsing dot in the eyebrow  | Follow the brief; it is a status signal (open to work); stops under reduced motion.                         |
| Lift 2px                            | Lift 3px                    | 3px (brief).                                                                                                |
| No scroll-linked progress lines     | Timeline draws on scroll    | Follow the brief; decorative line only, text never depends on it.                                           |

## 7. Layout

- The four PNGs are the contract. Desktop width 1440 with the 1200 container; mobile 390.
- tasteskill's "one section per screen at 100svh" does **not** apply: the approved mockup is a
  continuous flow with ~120px between sections. Images win.
- The hero is a 2-column split (copy 6 cols, graph panel 6 cols) whose bottom aligns with the CTA row;
  the impact strip starts right under it.
- Equal left and right edges for every section (one container). Grids: work 3 columns, projects
  1 full + 2 halves, stack 3 + 1, principles 4, contact 2.
- Mobile (`04-mobile.png`): one column, full-width buttons, the segmented control spans the width,
  impact strip becomes 2×2, work cards collapse to a list with "+3 more cases", sticky bottom bar
  with "Get in touch" and a search button.
- **Hero decisions (phase 2):**
  - The three "View as" sub-lines share one grid cell, so switching never moves the CTAs. On
    phones this leaves ~30px more space under the default (recruiter) line than 04-mobile.png;
    stability won over the extra gap.
  - The graph's units are spaced by label width (x 88 / 220 / 355.5 / 487.5): every pair of full
    labels keeps a 14-unit gap, ≥11px from 1024 to 1440px; nodes move ≤12 units from the mockup.
  - Below 1024px the graph sits behind a "See the graph" toggle; the panel switches to a compact
    look (no `unit:`/`org:` prefixes) under 34rem (544px) of panel width, where the 11px font
    floor would otherwise make full labels collide.
  - Between 1024 and 1279px the hero H1 scales with its column (44–60px), so PT/ES stay at 5 lines.
  - The sub-line crossfade is CSS (opacity + visibility), not AnimatePresence: it needs no JS
    motion features and keeps hidden lines out of the accessibility tree.
- **Home sections decisions (phase 3):**
  - Section H2s use `text-wrap: balance` (Lucas, 2026-12-18): no orphan last lines, even where
    01-main.png has them ("incident.", "my own.").
  - The featured case keeps the mockup's bordered code block and stat cards inside the card
    (detector: nested cards). Accepted, it is the approved design.
  - Phones: the featured case shows "2,482 responses · 96.3%" in one mono line (04-mobile.png)
    but keeps "Read the case", the only way to its page from that card.
  - Scroll reveal never hides what is on screen at load, nor anything under reduced motion or
    without IntersectionObserver (lib/useRevealOnce). Counters count once, from 0, on first view.
  - Stack highlight also covers the archive rows and the experience timeline, so every chip
    lights something (Python → the Uber Eats LatAm and Alignerr entries). The header note doubles
    as an aria-live status ("Python → 2 items lit up").
  - The neutral tag uses `surface-hover` (#151920) for the mockup's #171B22: visually identical,
    no new token.
  - Images: FUTFuture screenshot and Eloah og-image from their public repos, WebP at 1× and 2×
    (srcset); archive previews moved from legacy/imagens to public/images/archive.
- **Case pages (phase 4):**
  - One template (02-case-study.png) for all seven cases; the page and each demo are separate
    chunks loaded on demand. The site header stays above the case breadcrumb bar.
  - Case H1s use `text-wrap: pretty` so "…grant a role / without owning the user." breaks like
    the mockup without orphans; section dividers stop at the content edges.
  - Demos: cross-org (as the mockup), split-merge (OrgGraph + PENDING/RUNNING log, simulated
    failure rolls the hierarchy back), feedback-engine (eligibility simulator mirroring the
    guardrails block), n-plus-one (two waterfalls on one time axis, illustrative timings).
  - Copy for cases other than 04 is drafted from the CV only and needs Lucas's sign-off. Eyebrow
    years confirmed by Lucas on 2026-12-18.
- **Mobile pass (phase 6):**
  - Section padding is 24px under 640px (about 48px between sections, 04-mobile.png shows
    38 to 53px) and 64px from 640px up.
  - Sticky bottom bar under 1024px: "Get in touch" + palette button, aligned to the container. It
    fades out and turns `inert` while the contact section is on screen, so it never covers the
    form; a spacer keeps the footer clear and toasts sit above it.
  - Grids without explicit columns are pinned to `grid-cols-1` under `lg`; wide code blocks
    scroll inside their panel (fixed a 12px horizontal scroll on case pages at 360px).
  - Touch targets: small visual elements keep their mockup size and extend the hit area to 44px
    with a pseudo-element; stack chip rows get a 12px gap on coarse pointers so those areas
    never overlap.
- **Expected skill-checker failures (accepted, by design):** `section-height`, `one-section`,
  `scroll-reveal`, `scroll-linked`, `copy-headings` (the contact H2 is a question, mandated by the
  brief), all-caps label warnings, "Title Case" from the Vercel copy rules (mockup uses sentence case),
  "avoid first person" (it is a personal site).

## 8. Per-section checklist (web-design-guidelines, applied in every phase)

Run this list on each section before it is called done.

**Accessibility and semantics**

- [ ] Landmarks: `header`, `nav`, `main`, `footer`; each section is a `section` with `aria-labelledby` on its H2.
- [ ] One `h1` per route; headings in order; skip link to `#main` first in the tab order.
- [ ] Actions are `<button>`, navigation is `<a>`/`<Link>`; no `div` with click handlers.
- [ ] Icon-only buttons have `aria-label`; decorative icons `aria-hidden="true"`.
- [ ] Images have `alt` (decorative: `alt=""`), explicit `width`/`height`, `loading="lazy"` below the fold.
- [ ] Async updates (toasts, graph status, form errors) in `aria-live="polite"`.
- [ ] Segmented controls use `aria-pressed`; the palette uses dialog semantics with focus trap and returns focus on close.
- [ ] `scroll-margin-top` on every anchored section (sticky header height + 16px).

**Focus and interaction**

- [ ] Visible `:focus-visible` ring (2px accent, 2px offset) on every interactive element; never `outline: none` without it.
- [ ] Sticky header never covers a focused element.
- [ ] Hover state on every button and link; hover/active/focus are more prominent than rest.
- [ ] Touch targets ≥ 44px; `touch-action: manipulation`; tap highlight set intentionally.
- [ ] Every pointer interaction (graph hover tooltip, archive preview) has a keyboard/tap equivalent.

**Forms (contact, demos)**

- [ ] Every control has a `<label>`; correct `type`, `name`, `autocomplete`; `spellCheck={false}` on email.
- [ ] Placeholders show an example and end with `…`.
- [ ] Errors inline next to the field; focus the first error on submit; error text says how to fix it.
- [ ] Never block paste. Native `<select>` has explicit `background-color` and `color`.

**Typography and content**

- [ ] `…` not `...`; curly quotes; `&nbsp;` in `⌘&nbsp;K` and number + unit pairs.
- [ ] `tabular-nums` on number columns; `text-wrap: balance` on headings.
- [ ] Long strings (emails, case titles) wrap or truncate; flex children have `min-width: 0`.
- [ ] Numbers and dates through `Intl.NumberFormat` / `Intl.DateTimeFormat` per locale (2,482 vs 2.482).

**Motion**

- [ ] `prefers-reduced-motion` path exists; only `transform`/`opacity` animate; no `transition: all`.
- [ ] Animations are interruptible (merge during split, palette closing mid-open).
- [ ] SVG transforms on `<g>` with `transform-box: fill-box`.

**Theme, layout, i18n**

- [ ] `color-scheme: dark` on `html`; `theme-color` meta = `#0B0D11`.
- [ ] No horizontal scroll at 360px; safe-area insets on the mobile bottom bar.
- [ ] Language from `?lang=` → `localStorage` → `navigator.languages` → en; `<html lang>` updates.
- [ ] Brand names and code tokens have `translate="no"`.
- [ ] State that should be shareable lives in the URL (`?view=`, `?lang=`).

## 9. Done means

A section is done when it matches its PNG at 1440 and 390, passes the checklist above, has no axe
serious/critical violations, and `impeccable` has reviewed it at the end of the phase.
