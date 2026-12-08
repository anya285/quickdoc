import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() || '';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'support@quickdoc.app';

export function ContactPage() {
  useDocumentMeta(
    'Contact QuickDoc',
    'Report an issue, request a passport size preset, or send feedback to the QuickDoc team.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Bug Report');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [usedMailto, setUsedMailto] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (botcheck) return; // Honeypot spam trap

    setIsSending(true);
    setError(null);
    setUsedMailto(false);

    try {
      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[QuickDoc] ${topic} from ${name}`,
            from_name: name,
            email,
            topic,
            message,
            page: window.location.href,
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not send message right now.');
        }
        setSubmitted(true);
      } else if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            topic,
            message,
            page: window.location.href,
          }),
        });
        if (!res.ok) {
          throw new Error('Could not send message right now. Please try again.');
        }
        setSubmitted(true);
      } else {
        // Fallback: open pre-filled email draft when no form endpoint key is set yet
        const subject = encodeURIComponent(`[QuickDoc] ${topic} from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setUsedMailto(true);
        setSubmitted(true);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your message. Please try emailing us directly.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="prose-wrap">
      <div className="container">
        <article className="prose">
          <h1>Contact &amp; Report an Issue</h1>
          <p>
            Need a specific country&apos;s passport photo size, a new PDF target preset, or want to
            report a bug on your phone or browser? Send a message below.
          </p>

          {submitted ? (
            <div className="alert alert-success" role="status" style={{ marginTop: 20 }}>
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                {usedMailto ? (
                  <>
                    <strong>Email draft opened!</strong> Complete sending it from your mail app, or
                    email us directly at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                  </>
                ) : (
                  <>
                    <strong>Message sent, {name}!</strong> Thanks for reaching out. We have
                    received your report and will get back to you at <strong>{email}</strong>.
                  </>
                )}
                <div style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
              {/* Hidden honeypot field against spam bots */}
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  required
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">Topic</label>
                <select
                  id="contact-topic"
                  className="form-input"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Bug Report">Report a bug or issue</option>
                  <option value="Preset Request">Request a country or size preset</option>
                  <option value="General Feedback">General feedback</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  required
                  placeholder="Describe the issue, your device/browser, or the passport size you need..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <div className="alert alert-danger" role="alert" style={{ marginBottom: 14 }}>
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={isSending}>
                {isSending ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p style={{ marginTop: 14, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Prefer email? Write directly to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </form>
          )}
        </article>
      </div>
    </section>
  );
}
