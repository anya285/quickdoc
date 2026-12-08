import { Link } from 'react-router-dom';

interface FormatTile {
  id: string;
  label: string;
  sub: string;
  to: string;
  icon: JSX.Element;
}

const FORMAT_TILES: FormatTile[] = [
  {
    id: 'pdf',
    label: 'PDF Files',
    sub: '100KB / 200KB / 500KB',
    to: '/compress-pdf-200kb',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#d93025" />
        <path d="M12 9h11l5 5v17H12V9z" fill="#fff" fillOpacity="0.18" />
        <text
          x="20"
          y="24.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          PDF
        </text>
      </svg>
    ),
  },
  {
    id: 'wps',
    label: 'WPS Office',
    sub: 'Save as PDF & shrink',
    to: '/compress-pdf-100kb',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#2b6cb0" />
        <path
          d="M9 13l4.5 14 6.5-9.5L26.5 27 31 13"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'docs',
    label: 'Word / Docs',
    sub: 'Exported PDF resumes',
    to: '/compress-pdf-200kb',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1a56db" />
        <rect x="10" y="12" width="20" height="2.6" rx="1.3" fill="#fff" />
        <rect x="10" y="18.5" width="20" height="2.6" rx="1.3" fill="#fff" />
        <rect x="10" y="25" width="13" height="2.6" rx="1.3" fill="#fff" />
      </svg>
    ),
  },
  {
    id: 'scanned',
    label: 'Scanned Docs',
    sub: 'Grayscale & 500KB',
    to: '/compress-pdf-500kb',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#ea580c" />
        <rect x="10" y="10" width="20" height="20" rx="2.5" fill="none" stroke="#fff" strokeWidth="2.4" />
        <line x1="8" y1="20" x2="32" y2="20" stroke="#fff" strokeWidth="2.6" />
      </svg>
    ),
  },
  {
    id: 'jpg',
    label: 'JPG / JPEG',
    sub: 'Passport & visa upload',
    to: '/resize-photo-35x45mm',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#d97706" />
        <text
          x="20"
          y="24.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          JPG
        </text>
      </svg>
    ),
  },
  {
    id: 'png',
    label: 'PNG Photos',
    sub: 'Lossless 300 DPI crop',
    to: '/resize-photo-2x2-inch',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#7c3aed" />
        <text
          x="20"
          y="24.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          PNG
        </text>
      </svg>
    ),
  },
  {
    id: 'webp',
    label: 'WebP Images',
    sub: 'Convert & resize',
    to: '/resize-photo-50x70mm',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#0891b2" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          WEBP
        </text>
      </svg>
    ),
  },
  {
    id: 'print',
    label: '4×6 Print Sheet',
    sub: 'Ready for photo labs',
    to: '/resize-photo-35x45mm',
    icon: (
      <svg viewBox="0 0 40 40" className="format-svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#334155" />
        <rect x="9" y="10" width="9.5" height="9.5" rx="1.5" fill="#fff" />
        <rect x="21.5" y="10" width="9.5" height="9.5" rx="1.5" fill="#fff" />
        <rect x="9" y="21.5" width="9.5" height="9.5" rx="1.5" fill="#fff" />
        <rect x="21.5" y="21.5" width="9.5" height="9.5" rx="1.5" fill="#fff" />
      </svg>
    ),
  },
];

export function SupportedFormats() {
  return (
    <section className="band" aria-label="Supported file formats">
      <div className="container">
        <h2 className="band-title">Supported Formats &amp; Documents</h2>
        <p className="band-subtitle">
          Works with passport photos, scans, and PDFs exported from WPS, Word, or Google Docs.
        </p>
        <div className="formats-grid">
          {FORMAT_TILES.map((item) => (
            <Link key={item.id} to={item.to} className="format-tile">
              {item.icon}
              <div className="format-tile-text">
                <span className="format-tile-name">{item.label}</span>
                <span className="format-tile-sub">{item.sub}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
