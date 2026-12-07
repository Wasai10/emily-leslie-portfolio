import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { faqItems } from '../data/emily';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Questions, answered.</h2>
          </div>
          <p className="section-intro">
            Quick answers about who I am, the operational systems and events I build, and how we
            can work together remotely or onsite.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className="faq-item" key={item.question}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? <X size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
