# Progress

Updated at the end of every phase (committed with it). Branch `redesign-2026`; plan in `docs/PROMPT.md`.

## Phases done

| Phase              | What                                                                     | Commits                                                     |
| ------------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------- |
| 0 · Setup and docs | legacy/, Vite + TS + Tailwind, tooling, CLAUDE/DESIGN/CONTENT            | `ce936ca` `4de271e` `8ff56b8` `4b57718` `97c1895` `b3b898a` |
| 1 · Foundation     | tokens, fonts, header/footer, i18n EN/PT/ES, base components             | `ad3067b` `a58f7a7` `8e177cf`                               |
| 2 · Hero           | View as, OrgGraph, spotlight                                             | `c016149` `6c40e95`                                         |
| 3 · Home sections  | impact, work, projects, experience, stack highlight, principles, contact | `f6b58e8` `a119248`                                         |
| 4 · Case studies   | `/work/:slug` template + 4 demos                                         | `b6f022c`                                                   |
| 5 · ⌘K palette     | cmdk in a native `<dialog>`, lazy chunk (22 KB gzip), shortcuts, sudo    | `8ace38a` `d7210a2`                                         |
| 6 · Mobile pass    | 360/390/768 audit, bottom bar, spacing, overflow, touch targets          | `0d2f587`                                                   |
| 7 · Quality        | dropped by Lucas; final suites + Lighthouse folded into phase 9          | `0cafcae`                                                   |
| 8 · Polish         | impeccable audit + visual pass; P1, P2 and P3 fixed; case copy review    | `e3e02bb` `ef7cccf`                                         |
| 9 · Deploy         | Pages workflow, SEO/OG, old-URL redirect, README, `legacy/` removed      | phase 9 commit                                              |

## Final check (2026-12-18, before the PR)

- Unit 68/68 · e2e 58 passed (6 desktop-only skips on mobile) · initial JS 165 KB gzip of 180.
- Lighthouse mobile: Performance 96 · Accessibility 100 · Best practices 100 · SEO 100
  (LCP 1.7 s, TBT 190 ms, CLS 0.008). No P0.
- Notes: PT/ES locales ship in the main bundle (lazy-load if the budget gets tight).

## Decisions not recorded elsewhere

- History of `redesign-2026` rewritten and force-pushed to remove internal identifiers; local
  backup branch `backup/redesign-2026-pre-rewrite`; banned list lives in gitignored `CLAUDE.local.md`.
- Hero sub-lines in PT/ES approved with Lucas's edits (`6c40e95`).
- Contact form: the reason in the mailto subject is always in English (`[Portfolio] A contract role`).
- Palette: hints only inside the input (WCAG 2.1.4), active language/role hidden. Approved.
- PT/ES strings for the next review: palette, Agoryn line.

## Waiting on Lucas

- Review of the six case drafts (EN). Eyebrow years: done.
- Phase 3 PT/ES review (`i18n-review-phase3.md`): apply when it arrives.
- GitHub Support purge of old commits `b651712` and `f3fcacf`; delete the local backup branch.

## Next step

Live on `main`. Post-launch fixes (2026-12-18): case routes prerendered as `work/<slug>/index.html`
(HTTP 200, per-case title/OG), hero H1 scales 44–60px between 1024 and 1279px (PT/ES stay at 5 lines).
