import { Link } from 'react-router-dom';
import { PDF_PRESETS, type PdfPreset } from '../data/presets';
import { PdfCompressor } from '../components/PdfCompressor';
import { SupportedFormats } from '../components/SupportedFormats';
import { HowToAndFaq } from '../components/HowToAndFaq';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface PdfPresetPageProps {
  preset: PdfPreset;
}

export function PdfPresetPage({ preset }: PdfPresetPageProps) {
  useDocumentMeta(preset.seoTitle, preset.metaDescription, preset.faqs);

  return (
    <div>
      <section className="hero-band">
        <div className="container">
          <div className="hero-head">
            <h1 className="page-title">{preset.title}</h1>
            <p className="page-subtitle">{preset.subtitle}</p>
          </div>

          <nav className="preset-tabs" aria-label="PDF compression target size presets">
            {PDF_PRESETS.map((item) => (
              <Link
                key={item.id}
                to={item.slug}
                className={`preset-tab ${item.id === preset.id ? 'active' : ''}`}
                aria-current={item.id === preset.id ? 'page' : undefined}
              >
                Target {item.shortLabel}
              </Link>
            ))}
          </nav>

          <PdfCompressor preset={preset} />
        </div>
      </section>

      <SupportedFormats />

      <HowToAndFaq
        howToHeading={`How to compress a PDF to ${preset.targetKb}KB`}
        steps={preset.howTo}
        faqs={preset.faqs}
      />
    </div>
  );
}
