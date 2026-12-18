# CLAUDE.md

Personal portfolio of Lucas Casarim (Software Engineer). Vite + React 19 + TypeScript strict, Tailwind v4,
deployed to GitHub Pages at `https://casarimdev.github.io/MyProfile/`.

Build brief: `docs/PROMPT.md`. Design rules: `docs/DESIGN.md`. All English copy: `docs/CONTENT.md`.
Approved design (Direction A, "Control Plane"): `docs/referencias/paginas/*.png`.
**Layout conflicts: the images win. Content or behaviour conflicts: `docs/PROMPT.md` wins.**

## Commands

```bash
npm run dev          # http://localhost:5173/MyProfile/
npm run lint         # ESLint (typed, strict)
npm run typecheck    # tsc -b
npm run test         # Vitest + React Testing Library
npm run check        # lint + typecheck + test (run before every commit)
npm run test:e2e     # Playwright smoke + axe (builds and previews on :4173)
npm run build        # tsc -b && vite build -> dist/
npm run format       # Prettier
```

Windows note: Python is `py -3`, not `python`/`python3`.

## Workflow

- Branch `redesign-2026`. Small, descriptive commits in English. Push at the end of each phase.
- Before every commit: `npm run check` passes (lint + typecheck + unit). Never skip hooks.
- Testing budget (Lucas, 2026-12-18): a portfolio, not a product. Keep existing tests; **write no
  new tests**. Phase 7 is dropped. Phase 9 runs the existing unit + e2e suites once and one
  Lighthouse mobile run before the PR; only P0s get fixed (site broken, Lighthouse < 90, axe
  serious), the rest goes to `docs/PROGRESS.md`. A flaky test gets one fix attempt, otherwise delete it.
- Work in the phases listed in `docs/PROMPT.md`; stop and show the user at the points it asks for.
- At the end of every phase, update `docs/PROGRESS.md` (max ~40 lines) and commit it with the phase.
- No new dependency beyond the list in `docs/PROMPT.md` without asking first. No three.js/WebGL.
- `legacy/` holds the 2023 site. Read-only; it is deleted in phase 9. Its `imagens/` feed the archive previews.

## Code rules

- TypeScript `strict`, no `any`, no `@ts-ignore`. Prefer `type` imports (`consistent-type-imports`).
- Folder layout as in `docs/PROMPT.md` (`app/`, `components/`, `features/*`, `content/`, `locales/`, `styles/`).
- **No hardcoded copy in components.** All text comes from `src/locales/{en,pt,es}.json`; lists come
  from `src/content/*.ts` and reference i18n keys. EN is the source of truth.
- Colours, radii and type only through the tokens in `src/styles/tokens.css` (`@theme`). No raw hex in components.
- Assets under `public/` are referenced with `import.meta.env.BASE_URL` (base is `/MyProfile/`).
- Motion through `motion` only; every animation has a `prefers-reduced-motion` path.
  Components use `m.*` from `motion/react-m` (the app runs `<LazyMotion strict>` with features
  loaded after first paint); one-off DOM tweens use `motion/mini`. Importing `motion` from
  `motion/react` breaks the strict mode on purpose.
- Bundle budget: initial JS < 180 KB gzip (phase 1 ended at 121 KB). Anything not needed for the
  first paint (Lenis, palette, case pages, demos) is a dynamic import.
- Context hooks live in their own `*-context.ts` file, providers in `.tsx` (fast refresh rule).
- The only raw hex values allowed outside `tokens.css` are third-party colours (flags in `Flag.tsx`).
- Accessible names must contain the visible label (WCAG 2.5.3): add context with `sr-only` text and
  explicit `{' '}` spaces, never with an `aria-label` that replaces visible text.
- Semantic HTML first: `<button>` for actions, `<a>` for navigation, landmarks, one `h1` per route.

## Content rules

- Tone: technical, direct, short sentences, first person, past tense for Uber work.
- Banned words: passionate, results-driven, leveraging, seamless, cutting-edge (also: robust, powerful,
  game-changing, unlock, elevate, supercharge, reimagine, next-generation).
- **No em dash (—) in any language.** Use a period, comma, colon or `·`. Year ranges use an en dash (`2024–2026`).
- Technical terms stay in English in PT and ES: RBAC, SSO/SCIM, rollout, design doc, feature flag.
- Numbers only from the CV: 2M+ orgs · 2,482 responses and 96.3% · ~170K orgs and ~3 tickets/week ·
  ~25 escalations/week · ~184 lint warnings · 86.87% → 89.70% (+2.91pp) · 300+ PRs reviewed ·
  ~40 automations · 1 month → 1 week · backlog 7 → 2 a day.
- `es.json` carries `"_review": "needs native review"`.

## Confidentiality (mandatory)

- Do not use Uber internal names (platforms, services, RPCs, fields, flags). Describe them by
  what they do: "admin platform", "legacy gateway", "new directory service", "feature flag".
- No real Uber code. Every snippet is written from scratch and marked `// illustrative` (or `# illustrative`).
- **Never copy code identifiers (fields, mutations, RPCs, API names) from the reference images.**
  Take them from `docs/CONTENT.md`, which uses invented generic names (`isInScope`, `isExternal`,
  `updateUser`, `applyRoleAssignments`, `type User`). Every new demo invents its own generic names.
- No screenshots of internal tools. Demo data uses fictional orgs (`nova-fleet`, `rota-fleet`) and
  `.example` e-mail domains.

## Design tokens (exact values, from the mockup)

```
--bg #0B0D11   --surface #10131A   --surface-2 #12151B   --surface-hover #151920
--line #1E222A --line-strong #242932 --line-input #2C313B
--text #ECEEF2 --text-2 #C9CED6    --muted #A0A7B4      --dim #7C8493
--accent #FF9F45 --accent-ink #1A0F05 --accent-soft #2A1C0E --accent-soft-text #FFB877
--info #7DB8FF
Radius 8 / 10 / 16 / 18 px · Container max 1200px, padding 40px (20px mobile)
Geist (text, headings) · Geist Mono (eyebrows, metadata, code)
H1 60px/1.03 -0.035em 600 · H2 44px/1.08 -0.03em · body 16px/1.55
```

`--dim` is the lightest grey allowed for small text. Minimum contrast 4.5:1 for all text.

## Accessibility and motion (non-negotiable)

- Keyboard reachable everything; `:focus-visible` 2px orange ring; skip link; landmarks.
- `aria-pressed` on segmented controls; `aria-live="polite"` on the graph status and toasts.
- Touch targets ≥ 44px; no horizontal scroll at 360px.
- Reduced motion: no Lenis, no spotlight, no count-up (final number), no pulse, opacity transitions ≤ 150ms.
- Content renders visible without JS; reveal animations only start from hidden once JS has loaded.
