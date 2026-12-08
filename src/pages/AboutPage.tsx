import { Link } from 'react-router-dom';
import { PHOTO_PRESETS, PDF_PRESETS } from '../data/presets';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta(
    'About QuickDoc | Private Browser Document Tools',
    'Learn how QuickDoc resizes passport photos and compresses PDFs locally in your browser without signups or server uploads.'
  );

  return (
    <section className="prose-wrap">
      <div className="container">
        <article className="prose">
          <h1>About QuickDoc</h1>
          <p>
            Applying for a passport, visa, university admission, or government form shouldn&apos;t
            require uploading personal ID photos and PDFs to remote servers or signing up for a
            subscription.
          </p>
          <p>
            <strong>QuickDoc</strong> provides two focused, mobile-first utilities that run
            entirely in your browser: a 300 DPI Passport Photo Resizer and a target-size PDF
            Compressor.
          </p>

          <h2>Supported Passport Photo Presets</h2>
          <ul>
            {PHOTO_PRESETS.map((p) => (
              <li key={p.id}>
                <Link to={p.slug}>
                  <strong>{p.shortLabel}</strong>
                </Link>
                : {p.widthMm}×{p.heightMm}mm ({p.widthPx}×{p.heightPx} px at {p.dpi} DPI) for{' '}
                {p.countries}.
              </li>
            ))}
          </ul>

          <h2>Supported PDF Target Presets</h2>
          <ul>
            {PDF_PRESETS.map((p) => (
              <li key={p.id}>
                <Link to={p.slug}>
                  <strong>Compress PDF to {p.shortLabel}</strong>
                </Link>
                : {p.useCase}.
              </li>
            ))}
          </ul>

          <h2>How It Works</h2>
          <p>
            The photo resizer uses the HTML5 Canvas API to export exact 300 DPI pixel dimensions.
            The PDF compressor combines <code>pdf-lib</code> for lossless stream cleanup with{' '}
            <code>PDF.js</code> and binary-search JPEG quality tuning so your document lands under
            your target KB while staying readable.
          </p>
        </article>
      </div>
    </section>
  );
}
