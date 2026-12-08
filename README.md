# QuickDoc

Browser-based passport photo resizer and PDF compressor. All file processing runs locally on the client with no signup and no server uploads.

## Tools

- **Passport Photo Resizer**: Crop, drag, pinch-to-zoom, rotate, and export 300 DPI passport photos (single image or 4x6 print sheet) with optional max file size caps (50 KB, 100 KB, 240 KB).
  - `/resize-photo-35x45mm` (UK, EU, Schengen, Australia, Singapore, India)
  - `/resize-photo-2x2-inch` (US Passport & Visa, India Visa)
  - `/resize-photo-nigeria-passport` (Nigeria Passport, 35x45mm)
  - `/resize-photo-us-dv-lottery` (US DV Lottery, 600x600 px under 240 KB)
  - `/resize-photo-50x70mm` (Canada Passport & PR Card)
  - `/resize-photo-33x48mm` (China Passport & Visa)
  - `/resize-photo-35x35mm` (Square ID / India PAN)
- **PDF Compressor**: Shrink PDFs in the browser using `pdf-lib` and `pdfjs-dist` with target size presets, custom KB target, first-page preview, and optional grayscale mode.
  - `/compress-pdf-100kb`
  - `/compress-pdf-200kb`
  - `/compress-pdf-500kb`

## Tech Stack

- React 18, TypeScript, Vite
- React Router
- HTML5 Canvas (photo cropping and 300 DPI export)
- `pdf-lib` and `pdfjs-dist` (lazy-loaded client-side PDF compression)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The build runs TypeScript type-checking, bundles the app with Vite, and runs `scripts/prerender-seo.mjs` to generate per-route SEO HTML files, `sitemap.xml`, and `robots.txt` inside `dist/`.

## Environment Variables

Copy `.env.example` to `.env` and fill in your values before deploying:

- `VITE_SITE_URL`: Deployed site URL used for canonical links, `sitemap.xml`, and `robots.txt`
- `VITE_WEB3FORMS_KEY` or `VITE_FORMSPREE_ENDPOINT`: Form delivery key for the `/contact` page
- `VITE_CONTACT_EMAIL`: Support email shown on the `/contact` page

## Deployment

Works on any static host (Cloudflare Pages, Netlify, Vercel):

- Build command: `npm run build`
- Output directory: `dist`

SPA fallback rules are included in `public/_redirects` and `vercel.json`.

## License

MIT
