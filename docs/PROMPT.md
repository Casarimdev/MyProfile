# Prompt: redesign do portfólio (Casarimdev/MyProfile)

> Cole tudo abaixo no Claude Code, na raiz do repositório `Casarimdev/MyProfile`.
> Antes, exporte as artboards do canvas (Share › Export › PNG) para `docs/referencias/paginas/`:
> `01-main.png`, `02-case-study.png`, `03-command-palette.png`, `04-mobile.png` (a direção B foi descartada, não exporte).

---

## Contexto

Você vai reconstruir do zero o meu portfólio pessoal. O site atual (HTML + Sass + Bootstrap + vanilla-tilt, de 2023) está desatualizado: me apresenta como "Front-End e futuro Full-Stack", não tem nada da Uber nem dos projetos novos, e tem `node_modules` commitado.

Quem sou: Lucas Casarim, Software Engineer. 2+ anos na Uber em Enterprise Identity & Access Management (plataforma multi-tenant com 2M+ organizações), antes disso automações em Python na Uber Eats LatAm, estágio na Ultra IT e freelas. Hoje construo produtos próprios (FUTFuture, Agoryn) e busco vaga de Software Engineer (front-end/full-stack, remoto ou SP) e freelas.

Público: tech recruiters, engineering managers e clientes de freelance. O site precisa prender em 10 segundos e provar profundidade técnica em 2 minutos.

Sem foto de perfil por enquanto.

O design aprovado é a **Direção A · "Control Plane"** do canvas (imagens em `docs/referencias/paginas/`). A metáfora: eu trabalhei com identidade, acesso e hierarquias de organizações, então o site se comporta como um painel de controle: grafo de organizações interativo, "View as" por papel (piada com RBAC), ⌘K, formulário de contato como "access request".

## Skills (use todas, nesta ordem de responsabilidade)

1. `design-taste-frontend`: direção estética. Antes de codar, leia e registre em `docs/DESIGN.md` como ela se aplica aqui, para o site não ter cara de template.
2. `web-design-guidelines`: hierarquia, espaçamento, tipografia e acessibilidade. Use como checklist em cada seção.
3. `image-to-code`: fidelidade às imagens em `docs/referencias/paginas/`. As imagens mandam no layout; este prompt manda no comportamento e no conteúdo.
4. `awesome-design:awesome-design`: padrões de UI e microinterações (hover, focus, estados vazios, toasts, palette).
5. `impeccable`: revisão de acabamento e polimento final, rodada no fim de cada fase e de novo no fim do projeto.

## Stack

- Vite + React 19 + TypeScript (`strict: true`, sem `any`)
- Tailwind CSS v4 com tokens em `@theme` (valores abaixo)
- `motion` (Motion for React) para animações, layout animations e scroll reveal
- `lenis` para smooth scroll (desligado com `prefers-reduced-motion`)
- `cmdk` para o command palette
- `i18next` + `react-i18next` com JSON por idioma
- `react-router` (rotas: `/`, `/work/:slug`) com fallback `404.html` para GitHub Pages
- Fontes self-hosted: `@fontsource-variable/geist` e `@fontsource-variable/geist-mono` (nada de Google Fonts em runtime)
- Ícones: `lucide-react`
- Qualidade: ESLint + Prettier, Vitest + React Testing Library, Playwright (smoke + axe com `@axe-core/playwright`)
- Deploy: GitHub Actions → GitHub Pages, `base: '/MyProfile/'` (mantém a URL atual)

Sem bibliotecas além dessas sem me perguntar antes. Nada de three.js/WebGL: o grafo é SVG/DOM.

## Design tokens (do mockup, use exatamente)

```
--bg: #0B0D11        --surface: #10131A    --surface-2: #12151B   --surface-hover: #151920
--line: #1E222A      --line-strong: #242932 --line-input: #2C313B
--text: #ECEEF2      --text-2: #C9CED6     --muted: #A0A7B4       --dim: #7C8493
--accent: #FF9F45    --accent-ink: #1A0F05 --accent-soft: #2A1C0E --accent-soft-text: #FFB877
--info: #7DB8FF
Raio: 8 / 10 / 16 / 18 px.  Container: max-width 1200px, padding 40px (20px no mobile).
Tipo: Geist (texto e títulos), Geist Mono (eyebrows, metadados, código).
H1 60px/1.03, tracking -0.035em, peso 600 · H2 44px/1.08, -0.03em · corpo 16px/1.55.
```

Contraste mínimo 4.5:1 em todo texto. `--dim` é o cinza mais claro permitido para texto pequeno.

## Estrutura de pastas

```
src/
  app/ (router, providers, layout)
  components/ (ui primitives: Button, Chip, Card, SectionHeader, Segmented, Toast)
  features/
    hero/ (Hero, OrgGraph, RoleSwitcher)
    work/ (FeaturedCase, CaseCard, CaseStudyPage + demos/)
    projects/ (FeaturedProject, ProjectCard, ArchiveList)
    experience/ · stack/ · principles/ · contact/
    command-palette/ · i18n/ (LanguageSwitcher)
  content/ (cases.ts, projects.ts, experience.ts, stack.ts: dados tipados com chaves i18n)
  locales/ (en.json, pt.json, es.json)
  styles/ (tokens.css, globals.css)
docs/ (DESIGN.md, CONTENT.md, referencias/)
CLAUDE.md
```

Conteúdo separado dos componentes: todo texto vem de `locales/*.json`; listas (cases, projetos, stack) vêm de `content/*.ts` referenciando chaves.

## Seções e comportamento

### Header (sticky, blur)
Logo `lc` + nome · links âncora (Work, Projects, Experience, Stack, Contact) com destaque da seção ativa (IntersectionObserver) · botão "Search ⌘K" · seletor de idioma com bandeira + código (🇺🇸 EN, 🇧🇷 PT, 🇪🇸 ES, bandeiras em SVG inline, sempre com o código ao lado). No mobile: botão de idioma compacto + menu em sheet.

### Hero
- Eyebrow com ponto pulsante: "Software Engineer · ex-Uber · open to work".
- H1 + subtítulo que muda conforme o **View as** (Recruiter / Engineer / Client), com crossfade de texto (Motion `AnimatePresence`). Persistir a escolha em `localStorage` e aceitar `?view=engineer`.
- CTAs: "See the work" (âncora), "Download CV" (baixa o PDF do idioma ativo: `public/cv/Lucas_Casarim_CV_EN.pdf`, `_PT.pdf` e `_ES.pdf`, já no repo), chip do e-mail que copia ao clicar e mostra toast "Copied".
- **OrgGraph** à direita: 8 nós e 6 arestas (duas orgs raiz com unidades e roles). Botão `merge(rota → nova)` / `split(rota)` anima os nós para as novas posições (Motion layout/`animate` em `x`/`y`), a aresta nova desenha com `pathLength`, e a barra de status vai de `idle · 2 roots` para `MERGE · COMPLETED` passando por `MERGE · RUNNING (polling…)` por ~900ms (referência ao polling de operação assíncrona que fiz). Nós com hover mostram tooltip mono (`org_unit_id`, `managed_by`). Tudo acessível por teclado; no mobile o grafo vira uma versão compacta abaixo dos CTAs ou some atrás de um botão "see the graph".
- Spotlight: gradiente radial laranja (7% de opacidade) seguindo o cursor no fundo da página inteira, throttle com rAF, desligado em touch e com reduced motion.

### Faixa de impacto
5 números com count-up ao entrar na viewport (uma vez): `2M+`, `96.3%`, `300+`, `~40`, `+2.91pp`. Legendas no mockup.

### 01 · Selected work (Uber)
- Card de destaque: **In-workflow feedback engine** com o bloco de guardrails em mono e os cards 2,482 / 96.3% (barra que preenche ao entrar na tela).
- Grid de 6 cards (Split & Merge, migração self-service, Cross-org unit access, N+1, E2E + lint, Users management v2 & responsive). Hover: sobe 3px, borda clareia, fundo vira `--surface-hover`. Cada card linka para `/work/:slug`.

### Página de case study (`/work/:slug`)
Template único: breadcrumb (← back, `case 04 / 07`, next →), H1, lede, `dl` com my role / stack / target / rollout, seção "try it" com demo interativa, "design decisions" (3 cards), snippet ilustrativo, "risk & rollout", card "next case".
Demos interativas (componentes em `features/work/demos/`):
- `cross-org`: exatamente como no mockup. Você é Bob (admin OU-2); escolher Eve (dentro da hierarquia) ou Dave (externo, OU-3) muda o retorno do resolver, trava nome/sobrenome, mostra o aviso de assignment fora do escopo e o log "on save".
- `split-merge`: reaproveita o OrgGraph com log de operação (`PENDING → RUNNING → COMPLETED`, com um botão "simulate failure" que mostra o estado de erro e a mensagem guiando o usuário).
- `feedback-engine`: simulador de elegibilidade com toggles (já respondeu nesta sessão? último survey há X dias? org nova? kill switch) que mostra se o survey abriria e quais eventos de analytics seriam emitidos.
- `n-plus-one`: dois "network waterfalls" lado a lado (N chamadas vs 1), animados.
Os outros cases usam o template sem demo por enquanto.

### 02 · Independent builds
- **FUTFuture** em destaque com screenshot real (copie `docs/screenshots/landing-hero.png` do repo `Casarimdev/futfuture` para `public/images/futfuture-hero.webp`, otimizado), 4 bullets técnicos, linha de stack, links Live demo / Source.
- **Eloah Moreira · Arquitetura** (imagem: `og-image.jpg` do repo `Casarimdev/eloah-moreira-arquitetura`) e **Agoryn** (em desenvolvimento, repo privado, ilustração de pipeline em vez de screenshot).
- Archive 2022–2023 em lista: Ultra IT site, Método de la Pluma Lumbar, Clipboard landing, calculadora JS. Hover mostra preview da imagem antiga (as imagens já estão em `imagens/` do repo atual: `Ultra.png`, `lumbar.png`, `clipboard.png`, `calculator.png`) flutuando perto do cursor.

### 03 · Experience
Coluna esquerda com a história do futebol (11 a 18 anos, federação e Paulistão) e a formação; coluna direita com timeline (`ol`), começando por "2026 – now · Software Developer, AI Evaluation · Alignerr (contract)" (texto no mockup), depois Uber, Uber Eats LatAm, Ultra IT e freelance (2023). A linha da timeline "desenha" no scroll (Motion `useScroll` + `scaleY`).

### 04 · Stack
4 grupos (frontend, api & backend, identity & architecture, quality & delivery). **Hover/focus num chip destaca os cards de case e projeto que usaram aquela tecnologia** (os outros ficam com opacidade 0.35). Relação vem de `content/*.ts` (`tech: string[]` em cada case/projeto).

### Como eu trabalho
4 princípios em linha (doc before diff, ship behind a flag, tests are the feature, measure after launch).

### 05 · Contact
H2 grande + texto + links (LinkedIn, GitHub, CV). Formulário "POST /access-requests" (motivo, e-mail, mensagem) que valida no cliente e abre `mailto:` com assunto e corpo preenchidos (`[Portfolio] <motivo>`). Sem backend. Estado de sucesso: toast "Request sent · status 202".

### ⌘K Command palette
Abre com ⌘K / Ctrl+K e pelo botão. Grupos: Navigate (seções e cada case), Actions (copiar e-mail, baixar CV EN/PT, trocar idioma, trocar View as), Elsewhere (GitHub, LinkedIn). Easter egg: `sudo hire lucas` mostra uma resposta tipo terminal ("permission granted · opening mail client…") e abre o `mailto`. Navegação por setas, Enter, Esc. Foco preso no dialog.

### Footer
© 2026 · Taubaté / São Paulo, BR · "React · TypeScript · Vite · Motion · GitHub Pages" · "press ⌘K for everything".

## i18n

- EN é o padrão e a fonte da verdade. PT e ES completos.
- Ordem de escolha: `?lang=` → `localStorage` → `navigator.language` (pt*, es*) → en.
- Atualize `<html lang>`, `<title>` e meta description ao trocar.
- Troca sem reload, com crossfade curto no conteúdo.
- Termos técnicos ficam em inglês nos 3 idiomas (RBAC, SSO/SCIM, rollout, design doc, feature flag).
- Marque o arquivo `es.json` com `"_review": "needs native review"`: eu não falo espanhol e alguém vai revisar.
- Os textos do hero em PT e ES já estão aprovados no mockup (Main.dc.html); reaproveite.

## Conteúdo (EN, fonte da verdade)

Use os textos exatamente como estão no mockup (imagens + lista abaixo). Tom: técnico, direto, frases curtas, primeira pessoa, verbos no passado para Uber. Nada de "passionate", "results-driven", "leveraging", "seamless", "cutting-edge". Sem travessão (—) em nenhum idioma.

- H1: "Full-stack engineer. I ship products end to end, from database to UI." (PT: "Engenheiro full stack. Entrego produtos de ponta a ponta, do banco de dados à interface." · ES: "Ingeniero full stack. Entrego productos de punta a punta, de la base de datos a la interfaz.")
- Sub (Recruiter): "3+ years building software in production, 2+ of them at Uber on a multi-tenant platform with 2M+ organizations. React, TypeScript, Node.js, GraphQL and Python, owning features from design doc to rollout."
- Sub (Engineer): "React and TypeScript up front, GraphQL resolvers and RPC integrations behind it, async workflows with status polling, and tests that gate every merge. Multi-tenant by default."
- Sub (Client): "I take products from schema to deploy: web and mobile apps, dashboards, CRMs and Python automations, with the testing and rollout discipline I used at Uber."
- Work H2: "Identity & access systems where a wrong permission is a production incident."
- Projects H2: "Products I design, build and ship on my own."
- Experience H2: "From the pitch to production."
- Contact H2: "Need software that has to be right? Let's talk."
- Cases, projetos, experiência e stack: textos dos cards no mockup. Números só os do CV: 2M+ orgs; 2,482 respostas e 96.3%; ~170K orgs e ~3 tickets/semana; ~25 escalations/semana; ~184 warnings de lint; 86.87% → 89.70%; 300+ PRs revisados; ~40 automações; 1 mês → 1 semana; backlog 7 → 2 por dia.

### Regras de confidencialidade (obrigatórias)
- Não use nomes internos da Uber (plataformas, serviços, RPCs, campos, flags). Descreva pelo que fazem: "admin platform", "legacy gateway", "new directory service", "feature flag".
- Nenhum código real da Uber. Snippets são ilustrativos, escritos do zero, e marcados como `// illustrative`.
- Nada de screenshots de ferramentas internas.

## Movimento e acessibilidade

- Scroll reveal: fade + 12px de translateY, stagger de 60ms, uma vez por elemento. Nada começa invisível sem JS (conteúdo renderiza visível, a animação só parte do estado inicial quando o JS carrega).
- `prefers-reduced-motion`: sem Lenis, sem spotlight, sem count-up (mostra o número final), sem pulso, transições ≤ 150ms de opacidade.
- Tudo navegável por teclado, `:focus-visible` com anel laranja 2px, skip link, landmarks, `aria-pressed` nos segmented controls, `aria-live="polite"` no status do grafo e nos toasts.
- Alvos de toque ≥ 44px. Sem scroll horizontal em 360px.

## Performance e SEO

- Lighthouse ≥ 95 em Performance, Accessibility, Best Practices e SEO (mobile).
- LCP < 2s em 4G: H1 é texto, imagens em WebP/AVIF com `width/height`, `loading="lazy"` abaixo da dobra, demos de case em lazy route.
- Bundle inicial < 180 KB gzip. Code-split da página de case e do palette.
- Meta tags, Open Graph com imagem 1200×630 gerada no build (ou estática em `public/og.png` com o H1 e o logo), `sitemap.xml`, `robots.txt`, JSON-LD `Person`.
- `public/pages/index.html` com redirect para `/MyProfile/` para não quebrar o link antigo que está no meu CV e LinkedIn.

## Plano de execução (faça em fases, commit ao fim de cada uma)

Trabalhe na branch `redesign-2026`. Commits pequenos e descritivos em inglês. Faça push no fim de cada fase. Antes de cada commit: `lint`, `typecheck`, `test` passando.

0. **Setup e docs**: mova o site antigo para `legacy/` (vai ser apagado no fim), remova `node_modules` do git, crie `.gitignore`, scaffold Vite + TS + Tailwind v4, ESLint/Prettier, Vitest, Playwright. Escreva `CLAUDE.md` (comandos, regras de conteúdo e confidencialidade, tokens), `docs/DESIGN.md` (aplicando `design-taste-frontend` e `web-design-guidelines`) e `docs/CONTENT.md` (todo o copy em EN). Me mostre os docs antes da fase 1.
1. **Fundação**: tokens, fontes, layout, header, footer, i18n com os 3 idiomas, seletor de idioma, componentes base.
2. **Hero**: hero completo com View as, OrgGraph e spotlight. Compare com `01-main.png` usando `image-to-code`.
3. **Seções da home**: impacto, work, projects, experience, stack (com highlight cruzado), princípios, contact.
4. **Case studies**: template + as 4 demos interativas. Compare com `02-case-study.png`.
5. **⌘K palette**. Compare com `03-command-palette.png`.
6. **Mobile pass** completo em 360, 390 e 768px. Compare com `04-mobile.png`.
7. **Qualidade**: testes unitários (i18n fallback, role switcher, demos de case, palette filter), Playwright smoke (home carrega nos 3 idiomas, ⌘K abre e navega, case abre, axe sem violações sérias), Lighthouse.
8. **Polimento**: rode `impeccable` e `awesome-design:awesome-design` na página inteira, corrija o que encontrarem, e me mande a lista do que mudou.
9. **Deploy**: workflow do GitHub Actions para Pages, README novo (inglês, com screenshot, stack, como rodar), apague `legacy/`. Abra o PR para `main` e me avise antes do merge.

## Placeholders que eu vou preencher

- `[AGORYN_STACK]` (o Agoryn aparece publicamente como está no mockup; deixe atrás de uma flag `SHOW_AGORYN` em `content/projects.ts`, ligada)
- (feito) PDFs do CV em EN, PT e ES já estão em `public/cv/`

Se algo neste prompt conflitar com as imagens de referência em layout, as imagens ganham. Se conflitar em conteúdo, este prompt ganha. Dúvidas reais: pergunte antes de seguir.
