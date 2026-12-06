# Lukara Closet – storefront demo

React 19 + TypeScript + Tailwind CSS 4 + Vite. Font: Hanken Grotesk (self-hosted via Fontsource).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ is deployable as-is
npm run lint
```

## Where things live
- `src/data.ts` – categories, products, Instagram posts, links. Add `price` fields here when the client supplies them.
- `src/logoPaths.ts`, `src/Logo.tsx` – the vector wordmark and leaf mark (colour via `currentColor`).
- `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `logo.svg` – favicon and logo files. Copies in `design-assets/`.
- `public/video/` – three silent hero clips and the full store walk-through, cut from the client's two reels.
- `public/img/` + `src/imageSizes.json` – client photography as WebP with real dimensions.
- `qa/` – Playwright scripts (`screenshots.py`, `interact.py`) used to test the build.

## Logo files
Both logos are vector traces of the low-resolution images supplied (322px and 77px wide). They are accurate in shape, and the
hat/leaf and the swash through "ara" are preserved, but edges are slightly softer than hand-drawn artwork. Ask the client for the
original vector files (AI, SVG or PDF) and replace the two paths in `src/logoPaths.ts` and the files in `public/`.

## To confirm with the client before launch
- Original vector logo
- Prices, sizes and real product names (the shop shows descriptive names, no prices)
- Store hours, phone number, exact location inside AR Mall
- Whether lukara.in is live; Facebook and YouTube links
- Permission to reuse the photography and reel footage; some frames show third-party brands
- Newsletter destination and checkout (the form and the bag are front-end only)
"# Lukara" 
