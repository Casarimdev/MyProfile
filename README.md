# Lucas Casarim · Portfolio

Personal site of **Lucas Casarim**, full-stack software engineer. 3+ years building software in production, 2+ of them at Uber on a multi-tenant identity and admin platform with 2M+ organizations.

**Live:** https://casarimdev.github.io/MyProfile/

![Portfolio preview](docs/preview.png)

## What's inside

- **Selected work at Uber:** case studies on authorization design, async hierarchy operations, self-service migrations, performance and test infrastructure, each with an interactive demo you can play with.
- **Independent builds:** FUTFuture (multi-tenant SaaS for youth sports schools), Agoryn (operations platform for a marketing agency) and client sites.
- **Interactive bits:** an org-hierarchy graph you can merge and split, a "View as" switch that rewrites the pitch for recruiters, engineers or clients, and a ⌘K command palette for everything.
- **Three languages:** English, Português and Español.

## Stack

| Area | Tools |
| --- | --- |
| App | React 19, TypeScript (strict), Vite |
| Styling | Tailwind CSS v4, Geist and Geist Mono (self-hosted) |
| Motion | Motion for React, Lenis |
| UX | cmdk (command palette), react-router, i18next |
| Quality | ESLint, Prettier, Vitest, React Testing Library, Playwright, axe |
| Delivery | GitHub Actions, GitHub Pages |

Built with Claude Code, guided by the project rules in `CLAUDE.md` and the design references in `docs/`. Every change is reviewed and tested.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173/MyProfile/
npm run check      # lint + typecheck + unit tests (the commit gate)
npm run test:e2e   # Playwright smoke + accessibility (builds and previews on :4173)
npm run build      # dist/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm run check`, `npm run build`, then
publishes `dist/` to GitHub Pages. Deep links (`/work/<case>`) work through a `404.html` copy of the
app, and `/MyProfile/pages/index.html` (the 2023 URL still on old CVs) redirects to the home page.

## Project structure

```
src/
  app/         router, providers, layout (header, footer, mobile bar)
  features/    hero, work, projects, experience, stack, contact, command-palette, i18n
  components/  shared UI primitives
  content/     typed data for cases, projects, experience and stack
  locales/     en.json, pt.json, es.json
  styles/      design tokens (tokens.css) and global styles
docs/
  referencias/paginas/   approved design (desktop, case study, ⌘K, mobile)
  PROMPT.md              build brief
public/cv/               CV in English, Portuguese and Spanish
```

## Notes

- Work done at Uber is described at the level of my public CV. Diagrams and code snippets are illustrative and written from scratch; no internal names, code or screenshots.
- The Spanish copy is pending review by a native speaker.

## Contact

- Email: casarim.dev@gmail.com
- LinkedIn: https://www.linkedin.com/in/lucas-casarim-1b2886261
- GitHub: https://github.com/Casarimdev

© 2026 Lucas Casarim. Code under the [MIT License](LICENSE). Text, CV and images are personal content: please don't reuse them as your own portfolio.
