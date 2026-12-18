# CONTENT.md · English copy (source of truth)

Every string the site shows in English, transcribed from the approved mockup
(`docs/referencias/paginas/*.png`) and `docs/PROMPT.md`. `src/locales/en.json` is generated from this
file; PT and ES translate it. Items marked **[PROPOSED]** are not in the mockup and still need Lucas's OK; everything else is approved.
Items marked **[TBD]** are not written yet.

Global rules: no em dash; year ranges use an en dash; `…` as one character; technical terms stay in
English in every language; numbers only from the CV (see `CLAUDE.md`).

---

## Meta

- Title: `Lucas Casarim · Software Engineer`
- Description: `Full-stack engineer. 3+ years building software in production, 2+ of them at Uber on a multi-tenant platform with 2M+ organizations.`
- Skip link: `Skip to content`

## Header

- Logo mark: `lc` · Name: `Lucas Casarim`
- Nav: `Work` · `Projects` · `Experience` · `Stack` · `Contact`
- Search button: `Search` + key hint `⌘K` (`Ctrl K` on Windows/Linux)
- Language switcher: `EN` · `PT` · `ES` (flag + code, always both)
- Mobile menu button (aria-label): `Open menu` / `Close menu`
- Language button (aria-label): `Language: English`

## Hero

- Eyebrow: `Software Engineer · ex-Uber · open to work`
- H1: `Full-stack engineer. I ship products end to end, from database to UI.`
- View as label: `View as` · options `Recruiter` · `Engineer` · `Client`
- Sub (Recruiter): `3+ years building software in production, 2+ of them at Uber on a multi-tenant platform with 2M+ organizations. React, TypeScript, Node.js, GraphQL and Python, owning features from design doc to rollout.`
- Sub (Engineer): `React and TypeScript up front, GraphQL resolvers and RPC integrations behind it, async workflows with status polling, and tests that gate every merge. Multi-tenant by default.`
- Sub (Client): `I take products from schema to deploy: web and mobile apps, dashboards, CRMs and Python automations, with the testing and rollout discipline I used at Uber.`
- Sub (Recruiter, mobile short): `3+ years building software in production, 2+ at Uber on a platform with 2M+ organizations. React, TypeScript, Node.js, GraphQL, Python.`
- CTA primary: `See the work →`
- CTA secondary: `Download CV`
- Email chip: `casarim.dev@gmail.com` (aria-label `Copy email address`)
- Toast: `Copied`

### OrgGraph panel

- Header left: `org_graph · tenant 7f3a`
- Status: `idle · 2 roots` → `MERGE · RUNNING (polling…)` → `MERGE · COMPLETED`; split: `SPLIT · RUNNING (polling…)` → `SPLIT · COMPLETED` → back to `idle · 2 roots`
- Nodes: `org: nova-fleet`, `org: rota-fleet`, `unit: sp-north`, `unit: sp-south`, `unit: rj-centro`, `unit: niteroi`, `role: admin ×12`, `role: admin ×4`
- Footer: `A toy version of the hierarchy ops I shipped.`
- Action button: `merge(rota → nova)` / `split(rota)`
- Tooltip lines (mono): `org_unit_id: <id>` · `managed_by: <org>` (values fictional)
- Mobile toggle: `See the graph`

## Impact strip

| Figure    | Caption (desktop)                                      | Caption (mobile)              |
| --------- | ------------------------------------------------------ | ----------------------------- |
| `2M+`     | organizations on the multi-tenant platform I worked on | organizations on the platform |
| `96.3%`   | satisfaction across 2,482 in-workflow responses        | CSAT, 2,482 responses         |
| `300+`    | pull requests reviewed, 3 design docs authored         | PRs reviewed                  |
| `~40`     | Python automations kept running in production          | automations in prod           |
| `+2.91pp` | test coverage, 86.87% → 89.70%                         | (hidden on mobile)            |

## 01 · Selected work

- Eyebrow: `01 / selected work · Uber, 2024–2026`
- H2: `Identity & access systems where a wrong permission is a production incident.`
- H2 (mobile short): `Identity & access systems where a wrong permission is an incident.`
- Note: `Enterprise IAM and admin platforms used by Ops teams and business customers across delivery, eats, ads, business travel and fleets. Diagrams are illustrative; numbers are from my CV.`

### Featured case 01 · In-workflow feedback engine

- Tags: `owner · end to end` (accent) · `ERD → rollout`
- Title: `In-workflow feedback engine`
- Body: `The admin platform's first structured, real-time feedback channel. I wrote the design doc and built a platform-owned trigger system that fires after key admin tasks (add or edit users, bulk ops, SSO setup, SCIM toggle) on both standalone and iframe-embedded surfaces, with analytics broken down by module, surface and trigger.`
- Mobile body: `First structured, real-time feedback channel of the admin platform, with eligibility guardrails and a one-flag rollback.`
- Chips: `React` · `TypeScript` · `Feature flags` · `Analytics events` · `postMessage / iframe`
- Link: `Read the case →`
- Guardrails block (mono):
  ```
  // eligibility guardrails, evaluated per trigger
  task.completed → eligible?
  ├ max 1 survey per session
  ├ 90-day cooldown per module
  ├ exclude brand-new orgs
  └ kill switch (single flag, instant rollback)
  → show survey · emit open / click / complete / close
  ```
- Stat 1: `2,482` · `responses across 4 business lines`
- Stat 2: `96.3%` · `overall satisfaction` (bar fills to 96.3%)

### Case cards

| #   | Eyebrow                | Title                                  | Body                                                                                                                                                                                                                               | Stack line                            | Slug                  |
| --- | ---------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | --------------------- |
| 02  | `async workflows`      | Org hierarchy Split & Merge            | Long-running hierarchy operations made predictable: GraphQL resolvers, operation-status polling, validation and explicit failure states. Unblocked the fleet migration to the new directory service.                               | `GraphQL · polling · React`           | `split-merge`         |
| 03  | `self-service ops`     | One-click legacy → directory migration | Ops can migrate a fleet org off the legacy gateway with live progress and clear failure handling, no engineer in the loop. Aimed at ~3 tickets/week across ~170K unmigrated orgs.                                                  | `workflow API · progress UI · errors` | `directory-migration` |
| 04  | `authorization design` | Cross-org unit access                  | Authored the design doc: sub-org admins can find and grant roles to users in sibling units without editing their personal data. Field-level gating, scope-filtered role assignments, phased rollout. Targets ~25 escalations/week. | `RBAC · GraphQL schema · flags`       | `cross-org`           |
| 05  | `performance`          | Killing an N+1 in role assignments     | Each row fired its own role lookup. Reusing the role data the list API already returned removed the per-row RPCs and sped up orgs with large role tables.                                                                          | `N requests → 1 · RPC`                | `n-plus-one`          |
| 06  | `quality`              | E2E suite rebuild + lint debt to zero  | Split Playwright flows by directory backend and covered listing, search, filters and pagination. Cleared ~184 lint warnings across two repos; coverage 86.87% → 89.70%.                                                            | `Playwright · Jest · RTL`             | `e2e-lint`            |
| 07  | `product UI`           | Users management v2 & responsive base  | Key flows for multi-location user management and RBAC, the portal's first responsive foundation, and guardrails (warnings, action gating) for directory-managed orgs.                                                              | `React · responsive · UX states`      | `users-v2`            |

Slugs approved: `feedback-engine`, `split-merge`, `directory-migration`, `cross-org`, `n-plus-one`, `e2e-lint`, `users-v2`.

- Mobile list: first three cases as rows, then `+3 more cases` **[mockup]**

## Case study page (template, case 04 transcribed)

- Breadcrumb: `← back to work` · `case 04 / 07 · authorization design` · `next: N+1 fix →`
- Eyebrow: `Uber · Enterprise IAM · 2026`
- H1: `Cross-org unit access: grant a role without owning the user.`
- Lede: `Over half of one business line runs decentralized: stores live in separate sub-orgs. Sub-org admins couldn't see users attached to sibling units, so root admins and account managers handled routine access requests by hand. I authored the design doc for the admin portal side of the fix.`
- Facts (`dl`):
  - my role: `Design doc author, front end + GraphQL`
  - stack: `React, TypeScript, GraphQL, Node.js, RPC`
  - target: `~25 manual escalations / week → 0`
  - rollout: `Per-integration flag, directory-managed orgs only`

### Try it (cross-org demo)

- Eyebrow: `try it`
- H2: `You are Bob, admin of unit OU-2.`
- Note: `Pick a user. Eve lives inside your unit. Dave lives in OU-3 but holds a role in yours.`
- Left panel header: `users visible in OU-2`
- Users: `Eve Martins` · `eve@nova-fleet.example` · tag `in OU-2`; `Dave Rocha` · `dave@nova-fleet.example` · tag `external · OU-3`
- Resolver block: `// what the resolver returned` · `isInScope: false|true` · `isExternal: true|false`
- Right panel header: `edit user · <name>` · flag `personal fields locked` (external only)
- Fields: `First name` · `Last name` · `Role assignments you can manage` · row `Admin · OU-2` + `editable`
- Notice (external): `1 assignment outside your scope (OU-3) is hidden and preserved on save.`
- Save log (external): `// on save` · `updateUser: skipped (external user)` · `applyRoleAssignments(scope: OU-2)`
- Save log (internal): `// on save` · `updateUser: applied` · `applyRoleAssignments(scope: OU-2)`

### Design decisions

1. `Branch at the resolver, not the UI` · `Resolvers call the new directory APIs only for directory-managed orgs with the flag on. Legacy orgs keep the old path untouched, so queries, hooks and containers didn't change.`
2. `One field drives all gating` · `A single boolean on the user type controls disabled fields, the skipped profile mutation and the scoped role list. Defaults to false on legacy paths.`
3. `Partition roles by assignable scope` · `Role assignments the admin can't manage are hidden and never sent on submit, so a save can't silently remove access granted elsewhere.`

Snippet:

```graphql
# illustrative schema change
type User {
  isExternal: Boolean!
}
```

### Risk & rollout

- `The new backend APIs had to be live, and a column backfill complete, before the portal deployed; otherwise every call would fail with method-not-found. Gating by integration flag and limiting the path to directory-managed orgs kept the blast radius at zero for everyone else, with staging validation before each step.`
- Next case card: `next case` · `Killing an N+1 in role assignments →`

### Other cases

Cases 01, 02, 03, 05, 06, 07: page copy (lede, facts, decisions, snippet, risk) **[TBD in phase 4]**,
drafted from the CV and the card text above, and sent to Lucas for approval before merge.
Demo copy for `split-merge`, `feedback-engine` and `n-plus-one` **[TBD in phase 4]**.

## 02 · Independent builds

- Eyebrow: `02 / independent builds`
- H2: `Products I design, build and ship on my own.`

### FUTFuture (featured)

- Tags: `SaaS · multi-tenant` (accent) · `live demo`
- Title: `FUTFuture`
- Body: `Management platform for youth sports schools: classes, monthly fees, attendance at the side of the pitch and a branded page for parents. Shaped by interviews with school owners and coaches.`
- Mobile body: `Multi-tenant SaaS for youth sports schools. Postgres RLS on every table, offline attendance, idempotent webhooks.`
- Bullets:
  - `Tenant isolation in Postgres: every table has Row Level Security and a test that tries to read another school's data`
  - `Offline attendance queue that syncs without duplicates`
  - `Idempotent, signature-validated payment webhooks`
  - `Spreadsheet bulk import with row-by-row validation`
- Stack line: `Expo · React Native Web · Fastify · Zod · Supabase · Vitest · GitHub Actions · 120+ test files`
- Links: `Live demo ↗` · `Source ↗`
- Image alt: `FUTFuture landing page`

### Eloah Moreira · Arquitetura

- Eyebrow: `client · portfolio site`
- Title: `Eloah Moreira · Arquitetura`
- Body: `Editorial portfolio for an architecture student, built from her PDF into a scroll-driven site.`
- Stack line: `Astro · TypeScript · Tailwind v4 · GSAP · Lenis`

### Agoryn (behind `SHOW_AGORYN`, on)

- Eyebrow: `in development · co-founder` (accent)
- Title: `Agoryn`
- Body: `One operations platform for a performance-marketing agency with ~70 clients: paid traffic, CRM, messaging automation and finance in one place, built to become SaaS.`
- Stack line: `in development · private repo` (approved 2026-12-18; replaces the mockup's `[STACK TBD]`)
- Pipeline illustration: `Ads → Leads → CRM → WhatsApp → Finance` (CRM highlighted)

### Archive

- Label: `archive · 2022–2023`
- Rows:
  - `2023` · `Ultra IT company website` · `HTML, Sass, Bootstrap, JS`
  - `2023` · `Método de la Pluma Lumbar · freelance landing page` · `HTML, CSS, JS`
  - `2022` · `Clipboard landing page` · `SCSS, responsive`
  - `2022` · `JavaScript calculator` · `vanilla JS`

## 03 · Experience

- Eyebrow: `03 / experience`
- H2: `From the pitch to production.`
- Story: `From 11 to 18 I played youth football at a professional level, in federation leagues and the São Paulo state championship. I traded the boots for a keyboard and kept the habits: train every day, review the tape, play for the team.`
- Education: `Degree in Systems Analysis and Development · Faculdade Impacta, 2025`

### Timeline

| Years         | Title                                                   | Body                                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `2026 – now`  | Software Developer, AI Evaluation · Alignerr (contract) | Evaluate AI coding assistants on real software tasks: review generated code for correctness, edge cases and test quality, and write the reasoning that trains better models. Alongside it, I build FUTFuture and Agoryn. |
| `2024 – 2026` | Software Engineer · Uber                                | Enterprise Identity & Access Management. Orgs, users, RBAC, SSO/SCIM, onboarding and access across 2M+ organizations. React, TypeScript, GraphQL, Node.js.                                                               |
| `2024`        | Automation Developer · Uber Eats LatAm                  | ~40 production Python automations for Merchant Operations: holiday scheduling, POS configuration, store state changes, ops communications. Python, pandas, GCP.                                                          |
| `2023`        | Support & Software Developer Intern · Ultra IT          | Automated a password-vault migration (1 month → 1 week), rebuilt the company site and cut the open-ticket backlog from 7 to 2 a day.                                                                                     |
| `2023`        | Freelance web developer                                 | Sites and landing pages for local businesses and digital products.                                                                                                                                                       |

(The mockup shows `2026 — now` with an em dash; per the no-em-dash rule it becomes an en dash.)

## 04 · Stack

- Eyebrow: `04 / stack`
- H2: `Tools, by layer.`
- Note: `Hover a tool to light up the work that used it.`
- `frontend`: React · TypeScript · JavaScript · HTML / CSS · React Native · Expo · Astro
- `api & backend`: Node.js · GraphQL · REST / RPC · Fastify · Python · PostgreSQL · RLS · SQL
- `identity & architecture`: IAM · RBAC · SSO / SCIM · Multi-tenancy · System design · ERDs · Async workflows
- `quality & delivery`: Jest · React Testing Library · Playwright · Vitest · Feature flags · Observability · CI/CD

## How I work (principles)

| Label                   | Body                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `doc before diff`       | I write the design doc and the data model first. Three authored at Uber, one more co-authored. |
| `ship behind a flag`    | Pilot on one business line, expand, keep a one-switch rollback.                                |
| `tests are the feature` | Unit and E2E coverage ships in the same PR, or the PR doesn't ship.                            |
| `measure after launch`  | Instrument the flow, read the numbers, feed them back into the roadmap.                        |

Section heading for screen readers (visually hidden): `How I work`

## 05 · Contact

- Eyebrow: `05 / contact`
- H2: `Need software that has to be right? Let's talk.`
- Body: `Open to Software Engineer roles (front-end or full-stack, remote or São Paulo) and to freelance projects. I reply within one business day. UTC−3, happy to overlap with US and EU hours.`
- Links: `LinkedIn ↗` · `GitHub ↗` · `CV ↓` (downloads the PDF of the active language)

### Form `POST /access-requests`

- Header: `POST /access-requests` · `role required`
- Field 1 label: `I'm reaching out about` · options: `A full-time role` · `A freelance project` · `A contract role` · `Something else`
- Field 2 label: `Your email` · placeholder `you@company.com`
- Field 3 label: `Message` · placeholder `Team, stack, what you're building…`
- Submit: `Request access →`
- Errors: `Enter an email like name@company.com.` · `Write a short message (at least 10 characters).`
- mailto subject: `[Portfolio] <reason>`; body: message + `From: <email>`
- Success toast: `Request sent · status 202`
- Mobile sticky bar: `Get in touch` + search button (aria-label `Open command palette`)

## Footer

- Left: `© 2026 Lucas Casarim · Taubaté / São Paulo, BR`
- Centre: `React · TypeScript · Vite · Motion · deployed on GitHub Pages`
- Right: `press ⌘K for everything`

## ⌘K command palette

- Input placeholder: `Type a command or search…` · key hint `esc`
- Footer: `↑↓ navigate · ↵ run` · `<n> commands`
- Empty state: `No commands match "<query>".`
- **Navigate:** `Selected work` (g w) · `Independent builds` (g p) · `Experience` (g e) · `Stack` (g s) · `Contact` (g c) · `Case: <title>` for each of the 7 cases · `Project: FUTFuture`
- **Actions:** `Copy email address` (c) · `Download CV (English)` · `Baixar CV (Português)` · `Descargar CV (Español)` · `Switch language: <Language>` (l pt / l es / l en) · `View as: Recruiter / Engineer / Client`
- **Elsewhere:** `GitHub` · `LinkedIn`
- Easter egg input `sudo hire lucas` → `permission granted · opening mail client…`

## Links

- Email: `casarim.dev@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/lucas-casarim-1b2886261`
- GitHub: `https://github.com/Casarimdev`
- FUTFuture live: `https://futfuture-demo.onrender.com/` · source: `https://github.com/Casarimdev/futfuture`
- Archive (live pages from the 2023 site, all checked 200 on 2026-12-18):
  - Ultra IT company website: `https://casarimdev.github.io/Company-Page/pages/index.html`
  - Método de la Pluma Lumbar: `https://casarimdev.github.io/Landing-Back/page/index.html`
  - Clipboard landing page: `https://casarimdev.github.io/Projeto-ClipBoard-LandingPage/pages/home`
  - JavaScript calculator: `https://casarimdev.github.io/Projeto-Calculadora.Js/`
  - A row whose link stops working renders without the arrow and is not clickable.
- CV files: `public/cv/Lucas_Casarim_CV_EN.pdf`, `_PT.pdf`, `_ES.pdf`

## 404

- Eyebrow `404 · not found` · H1 `This route has no permission set.` · link `Back to home →`

---

## Decisions (2026-12-18)

- Contact reasons, `CV ↓` per active language, `Descargar CV (Español)` in the palette, the seven slugs,
  all aria labels, error messages, palette empty state, split status, `See the graph`, image alt and
  the 404 page: approved.
- Confidentiality: the mockup's demo identifiers were real internal names and are replaced everywhere
  (`isInScope`, `isExternal`, `updateUser`, `applyRoleAssignments`, "new directory APIs",
  `type User { isExternal: Boolean! }`). New demos (`split-merge`, `feedback-engine`, `n-plus-one`)
  use only invented generic names.
- Approved later the same day: page title and meta description, the Agoryn stack line, and the case
  eyebrow years (01 2026 · 02 2025 · 03 2026 · 04 2026 · 05 2025 · 06 2026 · 07 2025–2026).
- Also approved: the internal-user save log in the cross-org demo and the mobile bar copy (PT `Fale
comigo`, ES `Escríbeme`).
- Still open: the copy for case pages drafted in phase 4 (sent for approval before merge).
