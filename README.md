# Astro portfolio

Single-screen portfolio for Arun Kumar Bhardwaj, React Native & Expo engineer: name, a short bio and links. No scrolling, no images.

## Commands

Requires Node 20.3 or newer (22 recommended; see `.nvmrc`).

```bash
git checkout ccr-da56d7f5-82c1l2   # the redesign lives on this branch
npm install
npm run dev      # http://localhost:4321
npm run build    # output → dist/
npm run preview  # preview production build
```

## Structure

```
src/
  data/site.ts              # name, role, location, years, links
  layouts/BaseLayout.astro  # SEO / Open Graph / JSON-LD and theme boot script
  pages/index.astro         # the page
  components/
    ThemeToggle.tsx         # island: circular theme wipe (View Transitions)
    LocalTime.tsx           # island: live Chandigarh time
```

Edit facts in `src/data/site.ts` (years of experience is `SITE.years`); the bio text is in `src/pages/index.astro`.

## Stack

Astro, React islands via `@astrojs/react`, Tailwind CSS v4 (`@tailwindcss/vite`), Geist Sans.

## Deploy

Configured for Vercel (`vercel.json`). `site` in `astro.config.mjs` sets canonical and Open Graph URLs; `public/og.png` is the link-preview card.
