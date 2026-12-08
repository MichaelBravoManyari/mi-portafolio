# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal developer portfolio (single page, bilingual ES/EN) for an Android developer who also does backend (Node/Express) and frontend (React). Visual theme: subtle video-game HUD. Deployed on Vercel (Vite preset, output `dist/`). The user writes in Spanish; UI copy and code comments are in Spanish.

**Content honesty rule:** never invent experience, clients, certifications, projects, or skill levels. Unknown personal data stays as `// TODO` placeholders in `src/data/`.

## Commands (pnpm only)

```bash
pnpm dev       # dev server
pnpm build     # tsc -b (type check) + vite build
pnpm lint      # eslint
pnpm preview   # serve dist/
```

There is no test suite. Verify changes with `pnpm build && pnpm lint`. For visual checks, take a headless screenshot: `chromium --headless=new --window-size=1280,5200 --screenshot=<file> http://localhost:4173/` against `pnpm preview`. Vite 8 refuses to start a second preview for the same project while one is already running.

TypeScript is pinned to 6.x on purpose: typescript-eslint does not support TS 7 yet.

## Architecture

- **No router.** `App.tsx` renders the sections in order and navigation uses anchors. The section ids live in `components/layout/navigation.ts` (`SECTION_IDS`). `useActiveSection` reads them to set `aria-current` in the header. Adding a nav section means adding its id there, a label in `Dictionary.nav`, and a `<section id=… aria-labelledby=…>`.
- **Content is data, components are presentational.** All editable content lives in `src/data/*.ts`, typed by `src/data/types.ts`. Sections import that data directly; don't hardcode copy in JSX. Optional fields hide their UI when missing (`resumeUrl`, `demoUrl`, `image`, `location`). An empty `projects` array renders an empty state that links to GitHub.
- **i18n without a library.** There are two kinds of text:
  - UI strings (nav, buttons, titles, aria-labels) live in `src/i18n/es.ts` and `src/i18n/en.ts`, both typed against `Dictionary` in `src/i18n/types.ts`. Add each new key in all three files.
  - Content strings in `src/data` use `Localized<T>` (`{ es, en }`) and are resolved with `t(value)`.

  Both come from `useLanguage()`, which returns `{ locale, setLocale, dict, t }`. The context, provider, and hook are split across three files so react-refresh lint passes. The provider stores the locale in localStorage and syncs `<html lang>`, `document.title`, and the meta description.
- **Styling: Tailwind v4, configured in CSS.** There is no `tailwind.config.js`. Design tokens (colors `bg/surface/surface-2/line/text/muted/shield/xp`, fonts `font-display` = Chakra Petch and `font-sans` = Instrument Sans, and animations) are defined in `@theme` in `src/styles/index.css`. Fonts are self-hosted through `@fontsource` and only the Latin subsets are imported.
- **HUD signature.** `HudFrame` draws the corner brackets with `.hud-corner` spans; their size and color come from the `--hud-size` and `--hud-color` CSS variables. Only the hero uses `animated`, which is the site's single page-load animation. `prefers-reduced-motion` turns off all animation globally in `index.css`. Buttons get their cut corners from a `clip-path` in `components/ui/buttonStyles.ts`. Use `Button` for actions and `LinkButton` for `<a>` elements.
- **Icons.** Use Lucide for generic icons. Lucide v1 removed brand logos, so GitHub and LinkedIn are inline SVGs in `components/icons/BrandIcons.tsx`. External links go through `components/ui/ExternalLink.tsx`, which adds `rel="noopener noreferrer"` and screen-reader text saying the link opens in a new tab.

## Design constraints (from `.agents/skills/frontend-design`)

- Keep it restrained: a dark midnight-blue base, `shield` (cyan) as the primary accent, and `xp` (amber) used sparingly.
- Use one gradient only: the glow behind the hero.
- Avoid these: all-caps labels, `→` in buttons, 01/02/03 numbering, and per-section scroll animations.
- Show skill levels qualitatively (`mastered` / `using` / `learning`), never as percentages.
