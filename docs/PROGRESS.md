# Progress

**Redesign closed on 2026-12-18.** Live at https://casarimdev.github.io/MyProfile/, deployed from
`main` by `.github/workflows/deploy.yml`. Plan: `docs/PROMPT.md`. New work starts from `CLAUDE.md`.

## Phases

| Phase              | What                                                                     | Commits                       |
| ------------------ | ------------------------------------------------------------------------ | ----------------------------- |
| 0 · Setup and docs | legacy/, Vite + TS + Tailwind, tooling, CLAUDE/DESIGN/CONTENT            | `ce936ca` … `b3b898a`         |
| 1 · Foundation     | tokens, fonts, header/footer, i18n EN/PT/ES, base components             | `ad3067b` `a58f7a7` `8e177cf` |
| 2 · Hero           | View as, OrgGraph, spotlight                                             | `c016149` `6c40e95`           |
| 3 · Home sections  | impact, work, projects, experience, stack highlight, principles, contact | `f6b58e8` `a119248`           |
| 4 · Case studies   | `/work/:slug` template + 4 demos                                         | `b6f022c`                     |
| 5 · ⌘K palette     | cmdk in a native `<dialog>`, lazy chunk, typed shortcuts, sudo           | `8ace38a` `d7210a2`           |
| 6 · Mobile pass    | 360/390/768 audit, bottom bar, spacing, overflow, touch targets          | `0d2f587`                     |
| 7 · Quality        | dropped by Lucas; final suites + Lighthouse folded into phase 9          | `0cafcae`                     |
| 8 · Polish         | impeccable audit; P1–P3 fixed; case copy review                          | `e3e02bb` `ef7cccf`           |
| 9 · Deploy         | Pages workflow, SEO/OG, old-URL redirect, README, `legacy/` removed      | `2c9c12c` (PR #1)             |
| Post-launch        | case routes prerendered (HTTP 200) + runtime meta; H1 and graph spacing  | `4353e70` + this commit       |

## Final check (before the PR)

Unit 68/68 · e2e 58 passed · initial JS 165 KB gzip of 180 · Lighthouse mobile 96 / 100 / 100 / 100
(LCP 1.7 s, CLS 0.008). PT/ES locales ship in the main bundle: lazy-load them if the budget gets tight.

## Decisions not recorded elsewhere

- `redesign-2026` history was rewritten to remove internal identifiers; local backup branch
  `backup/redesign-2026-pre-rewrite`; the banned list lives in gitignored `CLAUDE.local.md`.
- Contact form: the reason in the mailto subject is always English (`[Portfolio] A contract role`).
- Palette hints work only inside the input (WCAG 2.1.4); the active language/role is hidden.

## Open, not blocking

- Phase 3 PT/ES review (`i18n-review-phase3.md`); native review of `es.json`; PT/ES of the palette
  and the Agoryn line.
- GitHub Support purge of old commits `b651712` and `f3fcacf`, then delete the backup branch.
