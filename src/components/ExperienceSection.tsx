import { experienceList } from '../data/emily';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">EXPERIENCE</span>
            <h2 className="section-title">Where I&apos;ve delivered.</h2>
          </div>
          <p className="section-intro">
            Emily Leslie is a Nairobi-based operations and program coordinator working remotely
            across U.S. states and international teams—bridging systems architecture, C-suite
            executive support, full-cycle talent acquisition, and large-scale live event
            production.
          </p>
        </div>

        <div className="experience-list">
          {experienceList.map((item) => (
            <article className="experience-row" key={`${item.role}-${item.company}`}>
              <div className="exp-period">{item.period}</div>

              <div>
                <h3 className="exp-role-line">
                  {item.role}, <span className="exp-company">{item.company}</span>
                </h3>
                <div className="exp-location">{item.location}</div>
                <p className="exp-summary">{item.summary}</p>
              </div>

              <div className="exp-badge-box" aria-hidden="true">
                <div className="exp-badge-main">{item.badgeText}</div>
                {item.badgeSub && <div className="exp-badge-sub">{item.badgeSub}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
