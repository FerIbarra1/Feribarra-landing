# feribarra.dev

Personal landing page — Tech Lead, Backend & Full Stack. React 19, Vite 7,
Tailwind 4, TypeScript. Bilingual (ES/EN), dark (default) / light, no backend.
Redesign 2026: spec in `docs/rediseno-2026/SPEC.md`.

## Setup

```bash
pnpm install
cp .env.example .env.local   # fill in the EmailJS values
pnpm dev
```

The contact form posts through [EmailJS](https://www.emailjs.com/), so no server
is involved. `.env.local` is gitignored; `.env.example` documents the three keys:

| Variable | Where to find it |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS dashboard → Email Services |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS dashboard → Email Templates |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS dashboard → Account → API Keys |

Without these the form renders and validates but `emailjs.send` rejects; the
failure surfaces as an error toast.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Vite dev server with HMR |
| `pnpm build` | `tsc -b` then `vite build` into `dist/` |
| `pnpm preview` | Serve the built output locally |
| `pnpm lint` | ESLint over the whole tree |

## Structure

```
src/
  components/        one file per section (hero, work, live sites, experience,
                     stack, credentials, contact) plus logo, reveal, ui/ primitives
  hooks/             use-in-view (reveal once), use-live (pause loops offscreen),
                     use-count-up
  i18n/              es.ts + en.ts dictionaries, provider, useI18n hook
  lib/site.ts        non-translatable data: email, social links, CV paths
  globals.css        the design system: tokens, @theme scale, utilities, motion
  assets/            profile/ (portrait) and projects/ (live-site screenshots)
public/
  cv/                the two CV PDFs, served as static files
  favicon.*, icon-*, apple-touch-icon.png, site.webmanifest, og.png
```

**The design system lives in `src/globals.css`.** Tailwind v4 has no config file,
so tokens (`--bg`, `--surface`, `--accent`… per theme), the type scale, easings
and utilities are declared in `:root`/`.dark`, `@theme` and `@utility` blocks
there. Adding a `tailwind.config.js` will silently do nothing. If you add a font
size or radius to `@theme`, register the same name in `src/lib/utils.ts`, or
`tailwind-merge` will mistake it for a colour and drop classes.

**Content is not in components.** Every user-visible string lives in the `es`/`en`
dictionaries; `Dict` is typed from `es` and `en` is annotated `Dict`, so adding a
key to one dictionary and not the other is a type error.

**Motion is CSS + `IntersectionObserver`, no animation library.** Entrances run
once; infinite loops pause offscreen (`data-live`); everything spatial lives in
`prefers-reduced-motion: no-preference`.

**Fonts** are self-hosted through `@fontsource/geist-sans` and
`@fontsource/geist-mono` (imported in `src/main.tsx`).

## Deployment

Static output — `dist/` can be served by any host. `index.html` carries the meta
tags, Open Graph card, JSON-LD `Person`, and an inline pre-hydration theme script
that prevents the dark-mode flash.
