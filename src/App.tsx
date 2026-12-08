import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PHOTO_PRESETS, PDF_PRESETS } from './data/presets';
import { HomePage } from './pages/HomePage';
import { PhotoPresetPage } from './pages/PhotoPresetPage';
import { PdfPresetPage } from './pages/PdfPresetPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Dedicated URL for each Passport Photo preset */}
          {PHOTO_PRESETS.map((preset) => (
            <Route
              key={preset.id}
              path={preset.slug}
              element={<PhotoPresetPage preset={preset} />}
            />
          ))}

          {/* Dedicated URL for each PDF Compressor preset */}
          {PDF_PRESETS.map((preset) => (
            <Route
              key={preset.id}
              path={preset.slug}
              element={<PdfPresetPage preset={preset} />}
            />
          ))}

          {/* Information pages */}
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Friendly fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
