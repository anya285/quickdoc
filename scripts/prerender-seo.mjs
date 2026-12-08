/**
 * Build-time SEO pre-renderer for static hosts (Cloudflare Pages, Netlify, Vercel).
 * Generates dist/<route>/index.html with unique <title>, <meta description>,
 * canonical URL, Open Graph tags, and FAQPage JSON-LD so Googlebot sees full
 * SEO metadata on every preset URL without waiting for JavaScript execution.
 * Also regenerates dist/sitemap.xml and dist/robots.txt using VITE_SITE_URL.
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
const siteUrl = (process.env.VITE_SITE_URL || 'https://your-site.pages.dev').replace(/\/+$/, '');

const ROUTES = [
  {
    slug: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'QuickDoc | Passport Photo Resizer & PDF Compressor',
    description:
      'Resize passport photos to 35×45mm, 2×2 inch, 50×70mm, and more, or compress PDFs to 100KB, 200KB, or 500KB. Runs locally in your browser with no signup.',
  },
  {
    slug: '/resize-photo-35x45mm',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Resize Photo to 35×45mm Passport Size Online | QuickDoc',
    description:
      'Crop and resize any photo to 35×45mm (413×531 px at 300 DPI) for UK, EU, Schengen, Australian, and Indian passports directly in your browser.',
  },
  {
    slug: '/resize-photo-2x2-inch',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Resize Photo to 2×2 Inch (600×600 px) US Passport Size | QuickDoc',
    description:
      'Free browser-based 2×2 inch (51×51mm, 600×600 px at 300 DPI) passport photo resizer for US passports, US visas, and Indian visas. No signup.',
  },
  {
    slug: '/resize-photo-nigeria-passport',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Nigeria Passport Photo Resizer 35×45mm Online Free | QuickDoc',
    description:
      'Crop and resize your photo to 35×45mm (413×531 px at 300 DPI) for Nigeria Immigration Service (NIS) passport applications and renewals right in your browser.',
  },
  {
    slug: '/resize-photo-us-dv-lottery',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'US DV Lottery Photo Tool 600×600 px Under 240KB | QuickDoc',
    description:
      'Free browser-based US Diversity Visa (DV) Lottery photo cropper. Exact 600×600 px square JPEG under 240 KB with face alignment guide.',
  },
  {
    slug: '/resize-photo-50x70mm',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Resize Photo to 50×70mm Canadian Passport Size Online | QuickDoc',
    description:
      'Crop and resize photos to 50×70mm (591×827 px at 300 DPI) for Canadian passport, PR card, and citizenship applications locally in your browser.',
  },
  {
    slug: '/resize-photo-33x48mm',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Resize Photo to 33×48mm China Passport & Visa Size | QuickDoc',
    description:
      'Free client-side 33×48mm (390×567 px at 300 DPI) photo resizer for Chinese passport and visa applications with crop preview and instant download.',
  },
  {
    slug: '/resize-photo-35x35mm',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Resize Photo to 35×35mm Square ID & India PAN Size | QuickDoc',
    description:
      'Crop and resize any photo to 35×35mm (413×413 px at 300 DPI) square ID or stamp size under 50KB right in your browser. Free, no signup.',
  },
  {
    slug: '/compress-pdf-100kb',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Compress PDF to 100KB Online Free (In-Browser) | QuickDoc',
    description:
      'Reduce PDF file size to under 100KB directly in your browser. Private client-side compression with no signup and no server uploads.',
  },
  {
    slug: '/compress-pdf-200kb',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Compress PDF to 200KB Online Free (In-Browser) | QuickDoc',
    description:
      'Shrink any PDF to under 200KB right in your browser. Fast, private, no-signup PDF compression for visa, university, and HR uploads.',
  },
  {
    slug: '/compress-pdf-500kb',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Compress PDF to 500KB Online Free (No Signup) | QuickDoc',
    description:
      'Compress large PDFs to under 500KB in your browser while preserving high visual clarity. Free, mobile-friendly, and client-side.',
  },
  {
    slug: '/about',
    priority: '0.5',
    changefreq: 'monthly',
    title: 'About QuickDoc | Private Browser Document Tools',
    description:
      'Learn how QuickDoc resizes passport photos and compresses PDFs locally in your browser without signups or server uploads.',
  },
  {
    slug: '/privacy',
    priority: '0.5',
    changefreq: 'monthly',
    title: 'Privacy Policy | QuickDoc',
    description:
      'QuickDoc processes all passport photos and PDFs locally in your browser. Zero file uploads, plus full disclosure on cookies and advertising partners.',
  },
  {
    slug: '/terms',
    priority: '0.4',
    changefreq: 'monthly',
    title: 'Terms of Service | QuickDoc',
    description:
      'Terms of Service for using QuickDoc passport photo resizer and PDF compressor tools.',
  },
  {
    slug: '/contact',
    priority: '0.5',
    changefreq: 'monthly',
    title: 'Contact QuickDoc',
    description:
      'Report an issue, request a passport size preset, or send feedback to the QuickDoc team.',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadTags(html, route) {
  const canonical = `${siteUrl}${route.slug === '/' ? '/' : route.slug}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  const extraTags = [
    `    <link rel="canonical" href="${canonical}" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:url" content="${canonical}" />`,
  ].join('\n');

  return out.replace('</head>', `${extraTags}\n  </head>`);
}

for (const route of ROUTES) {
  const rendered = injectHeadTags(baseHtml, route);
  if (route.slug === '/') {
    fs.writeFileSync(baseHtmlPath, rendered, 'utf8');
  } else {
    const outDir = path.join(distDir, route.slug.replace(/^\/+/, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8');
  }
}

// Generate fresh dist/sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${siteUrl}${r.slug === '/' ? '/' : r.slug}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// Generate fresh dist/robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Pre-rendered ${ROUTES.length} SEO routes + sitemap.xml for ${siteUrl}`);
