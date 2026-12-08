import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPage() {
  useDocumentMeta(
    'Privacy Policy | QuickDoc',
    'QuickDoc processes all passport photos and PDFs locally in your browser. Zero file uploads, plus full disclosure on cookies and advertising partners.'
  );

  return (
    <section className="prose-wrap">
      <div className="container">
        <article className="prose">
          <h1>Privacy Policy</h1>
          <p>Last updated: December 2026</p>
          <p>
            QuickDoc is built around a simple rule:{' '}
            <strong>your files never leave your device</strong>.
          </p>

          <h2>1. 100% Client-Side File Processing</h2>
          <p>
            Both the Passport Photo Resizer and the PDF Compressor run completely inside your web
            browser using HTML5 Canvas, PDF.js, and pdf-lib. When you select an image or PDF:
          </p>
          <ul>
            <li>No file bytes are uploaded to our servers or any third-party API.</li>
            <li>No copies are stored in cloud storage or databases.</li>
            <li>Closing or refreshing your tab clears all file data from memory immediately.</li>
          </ul>

          <h2>2. No Accounts Required</h2>
          <p>
            QuickDoc requires no signup, registration, or login to use any photo or PDF tool.
          </p>

          <h2>3. Advertising &amp; Cookies (Google AdSense)</h2>
          <p>
            To keep QuickDoc free for everyone, we may display ads served by third-party
            advertising partners such as Google AdSense. Third-party vendors, including Google, use
            cookies to serve ads based on a user&apos;s prior visits to this website or other
            websites.
          </p>
          <p>
            You may opt out of personalized advertising at any time by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>
            . Ad partners never have access to any photos or PDF files you process locally in your
            browser.
          </p>

          <h2>4. Contact Form Submissions</h2>
          <p>
            If you submit a bug report or inquiry on our <Link to="/contact">Contact page</Link>,
            the name, email address, and message you provide are used solely to respond to your
            request.
          </p>

          <h2>5. Verify Zero Uploads Yourself</h2>
          <p>
            Open your browser&apos;s Network tab in Developer Tools while resizing a photo or
            compressing a PDF. You will see zero file upload requests leave your device.
          </p>
        </article>
      </div>
    </section>
  );
}
