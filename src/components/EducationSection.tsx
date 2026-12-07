import { educationList } from '../data/emily';

export function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <span className="eyebrow">EDUCATION &amp; TRAINING</span>
        <div className="edu-timeline">
          {educationList.map((edu) => (
            <article className="edu-card" key={edu.title}>
              <span className="edu-node" aria-hidden="true" />
              <h3 className="edu-title">{edu.title}</h3>
              <p className="edu-institution">
                {edu.institution} · {edu.period}
              </p>
              <div className="edu-badge">
                <span className="edu-monogram">{edu.monogram}</span>
                <span className="edu-tag">{edu.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
