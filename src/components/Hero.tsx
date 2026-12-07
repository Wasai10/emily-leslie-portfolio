import { ArrowUpRight, Linkedin, Mail, Phone } from 'lucide-react';
import { emilyProfile, heroMetrics, partnerLogos } from '../data/emily';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-left">
          <div className="hero-metrics" aria-label="Career highlights">
            {heroMetrics.map((metric) => (
              <div className="hero-metric" key={metric.label}>
                <div className="hero-metric-value">{metric.value}</div>
                <div className="hero-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>

          <h1 className="hero-display-name">
            {emilyProfile.firstName}
            <br />
            <span className="accent-surname">{emilyProfile.lastName}</span>
          </h1>

          <p className="hero-open-to">{emilyProfile.openToLine}</p>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait-card">
            {emilyProfile.portraitUrl ? (
              <img src={emilyProfile.portraitUrl} alt="Emily Leslie portrait" />
            ) : (
              <>
                <div className="portrait-placeholder-bg" aria-hidden="true" />
                <div className="portrait-caption-top">
                  <span>SYSTEMS · PEOPLE · EVENTS</span>
                  <span>EAT / UTC+3</span>
                </div>
                <div className="portrait-monogram-ring" aria-label="Emily Leslie monogram">
                  <span className="portrait-monogram">EL</span>
                </div>
                <div className="portrait-caption-bottom">
                  <div className="portrait-caption-title">{emilyProfile.roleHeadline}</div>
                  <div className="portrait-caption-sub">
                    Welltech Partners · VIZX International · Event Producer
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="hero-bottom-strip">
        <div className="container hero-bottom-inner">
          <div className="hero-pillars-inline">
            {emilyProfile.pillarsLine.map((pillar, idx) => (
              <span key={pillar}>
                {pillar}
                {idx < emilyProfile.pillarsLine.length - 1 && (
                  <span className="dot-sep" aria-hidden="true">
                    {' '}
                    ·{' '}
                  </span>
                )}
              </span>
            ))}
          </div>

          <p className="hero-micro-bio">{emilyProfile.heroSummary}</p>

          <div className="hero-bottom-actions">
            <a
              href={emilyProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${emilyProfile.email}`}
              className="social-icon-btn"
              aria-label="Email Emily"
              title="Email Emily"
            >
              <Mail size={17} />
            </a>
            <a
              href="#contact"
              className="social-icon-btn"
              aria-label="Contact Emily"
              title="Contact Emily"
            >
              <Phone size={17} />
            </a>
            <a href="#projects" className="btn-pill btn-primary">
              Case Studies <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="marquee-band" aria-label="Organisations and initiatives">
        <div className="marquee-track">
          {[...partnerLogos, ...partnerLogos].map((org, index) => (
            <div className="marquee-item" key={`${org.name}-${index}`}>
              <span className="marquee-item-name">{org.name}</span>
              <span className="marquee-item-sub">{org.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
