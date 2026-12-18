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
| 5 · ⌘K palette     | cmdk in a native `<dialog>`, lazy chunk (22 KB gzip), shortcuts, sudo    | phase 5 commit                                              |

## Current phase

6 · Mobile pass, not started. Also on the list: load PT/ES locales on demand (initial JS is
164 KB gzip of the 180 KB budget).

## Decisions not recorded elsewhere

- History of `redesign-2026` rewritten and force-pushed to remove internal identifiers; local
  backup branch `backup/redesign-2026-pre-rewrite`; banned list lives in gitignored `CLAUDE.local.md`.
- Hero sub-lines in PT/ES approved with Lucas's edits (`6c40e95`).
- Contact form: the reason in the mailto subject is always in English (`[Portfolio] A contract role`).
- Workflow: this file is updated and committed at the end of every phase.
- Palette shortcut hints (`g w`, `c`, `l pt`) are typed into the palette input, not global
  single-key hotkeys (WCAG 2.1.4). Only ⌘K / Ctrl+K is global. "View as" is now a shared store.
- Palette PT/ES strings (groups, labels, hint, empty state) are new: part of the next PT/ES review.

## Waiting on Lucas

- Review of the six case drafts (EN) and the year for each case eyebrow (only 04 has "2026").
- Phase 3 PT/ES review (`i18n-review-phase3.md`): apply when it arrives.
- `[AGORYN_STACK]`; page title and meta description; internal-user save log in the cross-org
  demo (both still [PROPOSED] in CONTENT.md).
- GitHub Support purge of old commits `b651712` and `f3fcacf`; delete the local backup branch.

## Next step

Phase 6: mobile pass at 360, 390 and 768px against `04-mobile.png`, then e2e once and update
this file.
