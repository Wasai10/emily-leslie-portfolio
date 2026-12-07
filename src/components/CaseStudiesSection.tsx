import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { caseStudies, type CaseStudy } from '../data/emily';

const FILTERS = ['All', 'Operations & Systems', 'People & Executive', 'Events & Programs'] as const;

export function CaseStudiesSection() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof FILTERS)[number]>('All');
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const visibleCases =
    selectedFilter === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.pillar === selectedFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCase(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">WORKS · OUTCOME-FIRST CASE STUDIES</span>
            <h2 className="section-title">Featured Case Studies.</h2>
          </div>
          <p className="section-intro">
            Each case study opens with the outcome, then breaks down the challenge, process, and
            systems built—spanning operational migrations, executive talent operations, AI SOPs,
            and 1,000+ guest event delivery.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter case studies by theme">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selectedFilter === filter}
              className={`filter-pill ${selectedFilter === filter ? 'active' : ''}`}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="cases-grid">
          {visibleCases.map((study) => (
            <button
              key={study.id}
              type="button"
              className="case-card"
              onClick={() => setActiveCase(study)}
            >
              <div className="case-top-meta">
                <span className={`pillar-badge ${study.pillarColor}`}>{study.pillar}</span>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {study.subtitle.split('·')[0].trim()}
                </span>
              </div>

              <h3 className="case-title">{study.title}</h3>

              <div className="case-outcome-box">
                <span className="case-outcome-label">Outcome First</span>
                {study.outcomeHeadline}
              </div>

              <div className="case-metrics-row">
                {study.metrics.map((m) => (
                  <div className="case-metric-mini" key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="case-footer-cta">
                <span>Read full case study</span>
                <ArrowUpRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeCase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close case study"
              onClick={() => setActiveCase(null)}
            >
              <X size={18} />
            </button>

            <span className={`pillar-badge ${activeCase.pillarColor}`}>{activeCase.pillar}</span>
            <h3
              id="case-modal-title"
              className="section-title"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.15rem)', marginTop: 14 }}
            >
              {activeCase.title}
            </h3>
            <p className="exp-location" style={{ marginTop: 8 }}>
              {activeCase.subtitle}
            </p>

            <div className="case-outcome-box" style={{ marginTop: 18 }}>
              <span className="case-outcome-label">Headline Outcome</span>
              {activeCase.outcomeHeadline}
            </div>

            {activeCase.beforeAfter && (
              <div className="modal-section">
                <h4>Workflow Transformation (Before → After)</h4>
                <div className="before-after-grid">
                  <div className="ba-box">
                    <h5>{activeCase.beforeAfter.beforeTitle}</h5>
                    <ul>
                      {activeCase.beforeAfter.beforeSteps.map((step) => (
                        <li key={step}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="ba-box after">
                    <h5>{activeCase.beforeAfter.afterTitle}</h5>
                    <ul>
                      {activeCase.beforeAfter.afterSteps.map((step) => (
                        <li key={step}>✓ {step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="modal-section">
              <h4>The Challenge</h4>
              <p className="section-intro">{activeCase.challenge}</p>
            </div>

            <div className="modal-section">
              <h4>What I Built &amp; Executed</h4>
              <ul className="modal-list">
                {activeCase.approach.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Key Results</h4>
              <ul className="modal-list">
                {activeCase.results.map((res) => (
                  <li key={res}>{res}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Tools &amp; Methods</h4>
              <div className="tool-chips">
                {activeCase.tools.map((tool) => (
                  <span className="tool-chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
