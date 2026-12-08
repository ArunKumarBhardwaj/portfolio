# Astro portfolio

Single-page portfolio for Arun Kumar Bhardwaj — React Native & Expo engineer.

Static Astro sections with small React islands only where interaction is needed, so the page ships very little JavaScript.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output → dist/
npm run preview  # preview production build
```

## Structure

```
src/
  data/site.ts              # all content: projects, experience, toolbox, links
  layouts/BaseLayout.astro  # SEO/OG/JSON-LD, theme boot, reveal + spotlight + active-nav scripts
  pages/index.astro         # composes the sections
  components/
    sections/*.astro        # Nav, Hero, Marquee, Work, Capabilities, Experience, Toolbox, Contact
    mocks/PhoneMock.astro   # CSS-drawn phone screens for each project
    ThemeToggle.tsx         # island: circular theme wipe (View Transitions)
    CommandPalette.tsx      # island: ⌘K / Ctrl K menu (navigate, copy email, résumé, theme)
    CopyEmail.tsx, LocalTime.tsx, BrandIcons.tsx
```

Edit content in `src/data/site.ts`. Years of experience are computed at build time from `CAREER_START`; the availability badge is controlled by `SITE.available`.

## Stack

- Astro + `@astrojs/react` islands
- Tailwind CSS v4 via `@tailwindcss/vite`
- Lucide icons; CSS-only animations (respects `prefers-reduced-motion`)

## Deploy

Configured for Vercel (`vercel.json`: `astro` framework, `dist` output). `site` in `astro.config.mjs` sets canonical and Open Graph URLs; `public/og.png` is the share card.
