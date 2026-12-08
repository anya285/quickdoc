import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TermsPage() {
  useDocumentMeta(
    'Terms of Service | QuickDoc',
    'Terms of Service for using QuickDoc passport photo resizer and PDF compressor tools.'
  );

  return (
    <section className="prose-wrap">
      <div className="container">
        <article className="prose">
          <h1>Terms of Service</h1>
          <p>Last updated: December 2026</p>
          <p>
            By accessing and using QuickDoc, you agree to the following terms. If you do not agree,
            please discontinue use of the site.
          </p>

          <h2>1. Service Description</h2>
          <p>
            QuickDoc provides free, browser-based utilities for cropping and resizing passport or
            ID photos and compressing PDF files to target sizes. All file processing happens locally
            on your device.
          </p>

          <h2>2. User Responsibility</h2>
          <p>
            You are solely responsible for the files you process and for verifying that exported
            passport photos or compressed PDFs meet the official specifications of your target
            government, embassy, university, or application portal before submission.
          </p>

          <h2>3. No Warranty</h2>
          <p>
            QuickDoc is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
            without warranties of any kind. While we follow published 300 DPI and portal size
            standards, official agencies may update their requirements at any time.
          </p>

          <h2>4. Acceptable Use</h2>
          <p>
            You agree not to attempt to disrupt, overload, scrape abusively, or interfere with the
            normal operation of this website.
          </p>

          <h2>5. Privacy</h2>
          <p>
            Please review our <Link to="/privacy">Privacy Policy</Link> for full details on how we
            handle privacy, local file processing, and third-party services.
          </p>

          <h2>6. Contact</h2>
          <p>
            Questions about these terms? Reach out via our <Link to="/contact">Contact page</Link>.
          </p>
        </article>
      </div>
    </section>
  );
}
