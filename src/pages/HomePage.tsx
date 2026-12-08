import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, FileDown, ChevronRight } from 'lucide-react';
import { PHOTO_PRESETS, PDF_PRESETS } from '../data/presets';
import { PassportPhotoResizer } from '../components/PassportPhotoResizer';
import { PdfCompressor } from '../components/PdfCompressor';
import { FlagBackdrop } from '../components/FlagBackdrop';
import { CountryFlag } from '../components/CountryFlag';
import { SupportedFormats } from '../components/SupportedFormats';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  const [activeTool, setActiveTool] = useState<'photo' | 'pdf'>('photo');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [selectedPdfIdx, setSelectedPdfIdx] = useState(1);

  useDocumentMeta(
    'QuickDoc | Passport Photo Resizer & PDF Compressor',
    'Resize passport photos to 35×45mm, 2×2 inch, 50×70mm, and more, or compress PDFs to 100KB, 200KB, or 500KB. Runs locally in your browser with no signup.'
  );

  const photoPreset = PHOTO_PRESETS[selectedPhotoIdx];
  const pdfPreset = PDF_PRESETS[selectedPdfIdx];

  return (
    <div>
      {/* Hero band with subtle faded country flags backdrop */}
      <section className="hero-band">
        <FlagBackdrop />
        <div className="container">
          <div className="hero-head">
            <div className="mode-tabs" role="tablist" aria-label="Choose a tool">
              <button
                type="button"
                role="tab"
                aria-selected={activeTool === 'photo'}
                className={`mode-tab ${activeTool === 'photo' ? 'active' : ''}`}
                onClick={() => setActiveTool('photo')}
              >
                <Camera size={16} />
                Passport Photo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTool === 'pdf'}
                className={`mode-tab ${activeTool === 'pdf' ? 'active' : ''}`}
                onClick={() => setActiveTool('pdf')}
              >
                <FileDown size={16} />
                Compress PDF
              </button>
            </div>

            <h1 className="page-title">
              {activeTool === 'photo' ? 'Free Passport Photo Resizer' : 'Free Online PDF Compressor'}
            </h1>
            <p className="page-subtitle">
              {activeTool === 'photo'
                ? 'Crop and download 300 DPI passport and visa photos directly in your browser.'
                : 'Shrink PDFs to 100KB, 200KB, or 500KB locally in your browser with no file uploads.'}
            </p>
          </div>

          {activeTool === 'photo' ? (
            <>
              <div className="preset-tabs" role="group" aria-label="Select photo size preset">
                {PHOTO_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-tab ${idx === selectedPhotoIdx ? 'active' : ''}`}
                    onClick={() => setSelectedPhotoIdx(idx)}
                  >
                    <CountryFlag code={preset.flag} className="inline-flag" />
                    <span>{preset.shortLabel}</span>
                  </button>
                ))}
              </div>
              <PassportPhotoResizer preset={photoPreset} />
            </>
          ) : (
            <>
              <div className="preset-tabs" role="group" aria-label="Select PDF target size">
                {PDF_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-tab ${idx === selectedPdfIdx ? 'active' : ''}`}
                    onClick={() => setSelectedPdfIdx(idx)}
                  >
                    Target {preset.shortLabel}
                  </button>
                ))}
              </div>
              <PdfCompressor preset={pdfPreset} />
            </>
          )}
        </div>
      </section>

      {/* Supported Formats & Document Icons Grid (PDF, WPS, Word, JPG, PNG, WebP, Print Sheet) */}
      <SupportedFormats />

      {/* All Preset Pages Grid */}
      <section className="band band-muted" aria-label="All preset tools">
        <div className="container">
          <h2 className="band-title">Passport Photo Presets</h2>
          <p className="band-subtitle">
            Dedicated pages with 300 DPI dimensions, guides, and FAQs.
          </p>
          <div className="presets-grid cols-3" style={{ marginBottom: 32 }}>
            {PHOTO_PRESETS.map((preset) => (
              <Link key={preset.id} to={preset.slug} className="preset-tile">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CountryFlag code={preset.flag} className="tile-flag" />
                  <div>
                    <span className="preset-tile-title">{preset.shortLabel}</span>
                    <span className="preset-tile-meta">
                      {preset.widthPx}×{preset.heightPx} px, 300 DPI
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--ink-muted)" />
              </Link>
            ))}
          </div>

          <h2 className="band-title">PDF Compressor Presets</h2>
          <p className="band-subtitle">
            Hit strict portal size limits without uploading sensitive documents.
          </p>
          <div className="presets-grid cols-3">
            {PDF_PRESETS.map((preset) => (
              <Link key={preset.id} to={preset.slug} className="preset-tile">
                <div>
                  <span className="preset-tile-title">Compress PDF to {preset.shortLabel}</span>
                  <span className="preset-tile-meta">{preset.useCase}</span>
                </div>
                <ChevronRight size={16} color="var(--ink-muted)" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clean 3-column How It Works strip */}
      <section className="band" aria-label="How QuickDoc works">
        <div className="container">
          <h2 className="band-title">How QuickDoc Works</h2>
          <p className="band-subtitle">No accounts, no watermarks, and no server uploads.</p>
          <ol className="steps-row">
            <li className="step-col">
              <span className="step-num" aria-hidden="true">
                1
              </span>
              <h3 className="step-title">Select your preset</h3>
              <p className="step-desc">
                Choose a passport size (like 35×45mm or 2×2 inch) or a PDF target size (100KB,
                200KB, or 500KB).
              </p>
            </li>
            <li className="step-col">
              <span className="step-num" aria-hidden="true">
                2
              </span>
              <h3 className="step-title">Process locally in browser</h3>
              <p className="step-desc">
                Crop and preview your photo or compress your PDF directly on your device. Nothing
                is sent over the network.
              </p>
            </li>
            <li className="step-col">
              <span className="step-num" aria-hidden="true">
                3
              </span>
              <h3 className="step-title">Download immediately</h3>
              <p className="step-desc">
                Save your ready-to-upload JPG, PNG, 4×6 print sheet, or compressed PDF in one tap.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
