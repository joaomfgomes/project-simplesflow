# SimplesFlow — Project Rules

## Stack

| Layer | Tool / Version |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5.7 |
| Build tool | Vite 6 + `@vitejs/plugin-react-swc` |
| Styling | Tailwind CSS v3 + PostCSS |
| Routing | React Router DOM v7 |
| i18n | i18next 24 + react-i18next 15 |
| WebGL effects | OGL (Aurora background) |
| Auto-imports | unplugin-auto-import (React hooks, Router, i18n — no manual import needed) |
| Linting | ESLint 9 + typescript-eslint |

## Path aliases

`@/` resolves to `src/`.

## Directory structure

```
src/
  components/
    base/          # Generic reusable primitives (Button, …)
    feature/       # App-specific shared components (Header, SEOSchema, …)
  pages/
    home/
      components/  # Sections used exclusively by HomePage
      page.tsx     # HomePage root
  i18n/            # i18next config + locale files
  router/          # Route definitions
```

## Active page sections

Only these section components exist and are used in `page.tsx`:

- `HeroSection`
- `ProductSection`
- `AboutSection`
- `ProjectsSection`
- `ContactSection`
- `FooterSection`

## Rules

1. **No new section files** without removing or reusing an existing one — keep the components folder lean.
2. **No comments** unless the WHY is non-obvious (hidden constraint, workaround, subtle invariant).
3. **Do not import React hooks manually** — they are auto-imported via unplugin-auto-import.
4. **All user-facing strings** must support both `pt` and `en` via the `lang` prop passed down from `HomePage`.
5. **Tailwind only** for styling — no inline styles, no CSS modules (Aurora.css is the sole exception for WebGL canvas).
6. **TypeScript strict** — avoid `any`; prefer explicit prop interfaces.
7. **No unused dependencies** — check `package.json` before adding a new library.
