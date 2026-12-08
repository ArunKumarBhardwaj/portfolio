# Astro portfolio

Single-page portfolio for Arun Kumar Bhardwaj, React Native & Expo engineer. A text-first page: one column, one typeface, no images.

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
  data/site.ts              # all content: intro facts, projects, experience, tools, links
  layouts/BaseLayout.astro  # SEO / Open Graph / JSON-LD and theme boot script
  pages/index.astro         # the page
  components/
    ThemeToggle.tsx         # island: circular theme wipe (View Transitions)
    LocalTime.tsx           # island: live Chandigarh time
    CopyEmail.tsx           # island: copy email to clipboard
```

Edit content in `src/data/site.ts` (years of experience is `SITE.years`).

## Stack

Astro, React islands via `@astrojs/react`, Tailwind CSS v4 (`@tailwindcss/vite`), Geist Sans.

## Deploy

Configured for Vercel (`vercel.json`). `site` in `astro.config.mjs` sets canonical and Open Graph URLs; `public/og.png` is the link-preview card.
