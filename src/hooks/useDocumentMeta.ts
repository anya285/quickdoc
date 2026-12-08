import { useEffect } from 'react';
import type { FaqItem } from '../data/presets';

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentMeta(title: string, description: string, faqs?: FaqItem[]) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');

    const baseUrl = SITE_URL || window.location.origin;
    const canonicalUrl = `${baseUrl}${window.location.pathname}`;
    upsertMeta('property', 'og:url', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Optional FAQPage JSON-LD for Google Search Console rich snippets
    const ldId = 'quickdoc-faq-jsonld';
    const existingLd = document.getElementById(ldId);
    if (faqs && faqs.length > 0) {
      const script = existingLd ?? document.createElement('script');
      script.id = ldId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
      if (!existingLd) {
        document.head.appendChild(script);
      }
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [title, description, faqs]);
}
