import type { FaqItem, StepItem } from '../data/presets';

interface HowToAndFaqProps {
  howToHeading: string;
  steps: StepItem[];
  faqs: FaqItem[];
}

export function HowToAndFaq({ howToHeading, steps, faqs }: HowToAndFaqProps) {
  return (
    <>
      <section className="band band-muted" aria-label="How to use">
        <div className="container">
          <h2 className="band-title">{howToHeading}</h2>
          <p className="band-subtitle">Three quick steps, right in your browser.</p>
          <ol className="steps-row">
            {steps.map((step, index) => (
              <li key={step.title} className="step-col">
                <span className="step-num" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-label="Frequently asked questions">
        <div className="container">
          <h2 className="band-title" style={{ marginBottom: 20 }}>
            Frequently Asked Questions
          </h2>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <details key={faq.question} className="faq-item" open={idx === 0}>
                <summary>{faq.question}</summary>
                <p className="faq-answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
