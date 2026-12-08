import { useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Crop, ChevronRight } from 'lucide-react';
import { PHOTO_PRESETS, PDF_PRESETS } from '../data/presets';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isPhotoRoute = location.pathname.startsWith('/resize-photo');
  const isPdfRoute = location.pathname.startsWith('/compress-pdf');

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Crop size={16} strokeWidth={2.4} />
            </span>
            <span>QuickDoc</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link
              to="/resize-photo-35x45mm"
              className={isPhotoRoute ? 'active' : undefined}
            >
              Passport Photo
            </Link>
            <Link
              to="/compress-pdf-200kb"
              className={isPdfRoute ? 'active' : undefined}
            >
              PDF Compressor
            </Link>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            <div className="mobile-drawer-links">
              <Link
                to="/resize-photo-35x45mm"
                className={isPhotoRoute ? 'active' : undefined}
                onClick={closeMenu}
              >
                <span>Passport Photo Resizer</span>
                <ChevronRight size={16} />
              </Link>
              <Link
                to="/compress-pdf-200kb"
                className={isPdfRoute ? 'active' : undefined}
                onClick={closeMenu}
              >
                <span>PDF Compressor</span>
                <ChevronRight size={16} />
              </Link>
              <NavLink to="/about" onClick={closeMenu}>
                <span>About</span>
                <ChevronRight size={16} />
              </NavLink>
              <NavLink to="/privacy" onClick={closeMenu}>
                <span>Privacy</span>
                <ChevronRight size={16} />
              </NavLink>
              <NavLink to="/contact" onClick={closeMenu}>
                <span>Contact</span>
                <ChevronRight size={16} />
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand">
                <span className="brand-mark" aria-hidden="true">
                  <Crop size={16} strokeWidth={2.4} />
                </span>
                <span>QuickDoc</span>
              </Link>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: '0.85rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                Free browser-based passport photo resizer and PDF compressor. No signup, no
                uploads, and files never leave your device.
              </p>
            </div>

            <div>
              <h3 className="footer-title">Passport Photos</h3>
              <ul className="footer-links">
                {PHOTO_PRESETS.map((preset) => (
                  <li key={preset.id}>
                    <Link to={preset.slug}>{preset.shortLabel}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-title">Compress PDF</h3>
              <ul className="footer-links">
                {PDF_PRESETS.map((preset) => (
                  <li key={preset.id}>
                    <Link to={preset.slug}>Compress PDF to {preset.shortLabel}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-title">Site</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/privacy">Privacy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} QuickDoc</span>
            <span>All processing runs locally in your browser.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
