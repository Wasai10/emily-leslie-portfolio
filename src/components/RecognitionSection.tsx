import { Crown, GraduationCap, Layers, Sparkles, Trophy, Users } from 'lucide-react';
import { recognitionItems } from '../data/emily';

function renderIcon(name: string) {
  const props = { size: 20, strokeWidth: 1.8 };
  switch (name) {
    case 'trophy':
      return <Trophy {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'graduation':
      return <GraduationCap {...props} />;
    case 'users':
      return <Users {...props} />;
    default:
      return <Trophy {...props} />;
  }
}

export function RecognitionSection() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">RECOGNITION &amp; MILESTONES</span>
            <h2 className="section-title">Wall of Impact.</h2>
          </div>
          <p className="section-intro">
            A snapshot of career awards, C-suite hiring wins, operational transformations, and
            live event productions—moments where structure, calm leadership, and follow-through
            delivered measurable results.
          </p>
        </div>

        <div className="impact-grid">
          {recognitionItems.map((item) => (
            <article className="impact-card" key={item.title}>
              <div className={`impact-banner theme-${item.theme}`}>
                <span className="impact-metric-pill">{item.metric}</span>
                <span className="impact-banner-icon" aria-hidden="true">
                  {renderIcon(item.icon)}
                </span>
              </div>
              <div className="impact-body">
                <span className="impact-eyebrow">{item.eyebrow}</span>
                <h3 className="impact-title">{item.title}</h3>
                <p className="impact-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
