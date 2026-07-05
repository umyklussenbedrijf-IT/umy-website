# UMY Klussenbedrijf — Website

Sleek bilingual (Dutch / English) one-page website for **UMY Klussenbedrijf**, a renovation
& handyman company in Tilburg. Built with **Vite + React + TypeScript + Tailwind CSS v4**.

> _"Goed resultaat is mijn taak."_

## Features

- 🇳🇱 / 🇬🇧 Language toggle (Dutch default, remembers choice, auto-detects browser language)
- Black-and-electric-blue design matching the UMY logo
- Sections: Hero · Services · Before/After gallery (drag slider) · About · Contact · Footer
- Floating WhatsApp button → **+31 6 42216840**
- Company details (KVK, address) and social links (Instagram, TikTok, Facebook)
- Fully responsive, fast, SEO meta tags

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build      # outputs to ./dist
npm run preview    # preview the production build locally
```

## Deploy to Cloudflare Pages

**Option A — Connect the Git repo (recommended)**

1. Push this project to GitHub (`umyklussenbedrijf-IT/umy-website`).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repo and use these build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to the main branch redeploys automatically.

**Option B — Direct upload (no Git / no dashboard access needed yet)**

```bash
npm run build
npx wrangler pages deploy dist --project-name=umy-klussenbedrijf
```

Once the client's Cloudflare account is available, point the custom domain
**umyklussenbedrijf.nl** at the Pages project under **Custom domains**.

## Editing content

All text, services, contact details and image paths live in **`src/content.ts`** —
edit that one file to update copy in both languages. Images are in **`public/images/`**
(replace the placeholder photos with final ones, keeping the same filenames).
