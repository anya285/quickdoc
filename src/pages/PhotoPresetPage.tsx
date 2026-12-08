import { Link } from 'react-router-dom';
import { PHOTO_PRESETS, type PhotoPreset } from '../data/presets';
import { PassportPhotoResizer } from '../components/PassportPhotoResizer';
import { FlagBackdrop } from '../components/FlagBackdrop';
import { CountryFlag } from '../components/CountryFlag';
import { SupportedFormats } from '../components/SupportedFormats';
import { HowToAndFaq } from '../components/HowToAndFaq';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface PhotoPresetPageProps {
  preset: PhotoPreset;
}

export function PhotoPresetPage({ preset }: PhotoPresetPageProps) {
  useDocumentMeta(preset.seoTitle, preset.metaDescription, preset.faqs);

  return (
    <div>
      <section className="hero-band">
        <FlagBackdrop />
        <div className="container">
          <div className="hero-head">
            <h1 className="page-title">{preset.title}</h1>
            <p className="page-subtitle">{preset.subtitle}</p>
          </div>

          <nav className="preset-tabs" aria-label="Passport photo size presets">
            {PHOTO_PRESETS.map((item) => (
              <Link
                key={item.id}
                to={item.slug}
                className={`preset-tab ${item.id === preset.id ? 'active' : ''}`}
                aria-current={item.id === preset.id ? 'page' : undefined}
              >
                <CountryFlag code={item.flag} className="inline-flag" />
                <span>{item.shortLabel}</span>
              </Link>
            ))}
          </nav>

          <PassportPhotoResizer preset={preset} />
        </div>
      </section>

      <SupportedFormats />

      <HowToAndFaq
        howToHeading={`How to resize a photo to ${preset.widthMm}×${preset.heightMm}mm`}
        steps={preset.howTo}
        faqs={preset.faqs}
      />
    </div>
  );
}
