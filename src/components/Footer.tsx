import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { caseStudies, emilyProfile } from '../data/emily';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="skyline-footer">
      {/* Minimalist Nairobi Skyline Line-Art (KICC, Towers, Acacia Trees & Giraffe) */}
      <div className="skyline-svg-wrap" aria-hidden="true">
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 132 H44 V104 H72 V94 H102 V104 H122 V132 H146 V60 C146 42 168 42 168 60 V132 H194 V50 H182 L205 34 L228 50 H216 V132 H242 V92 L262 66 L282 92 V132 H324 V98 C302 98 292 86 312 80 C324 76 346 76 358 80 C376 86 364 98 340 98 V132 H392 V88 C372 88 366 76 384 72 C398 68 418 68 430 72 C446 76 436 88 410 88 V132 H458 V46 L484 36 V62 H502 V38 H530 V132 H558 V76 H584 V26 H606 V16 H616 V26 H638 V76 H666 V132 H694 V58 H712 V42 L732 22 L752 42 V58 H770 V132 H804 V66 H842 V48 H886 V132 H922 V82 H962 V40 L998 56 V132 H1036 V54 H1058 V30 H1068 V54 H1090 V132 H1126 V94 C1106 94 1098 82 1116 76 C1132 72 1152 72 1166 76 C1184 82 1172 94 1146 94 V132 H1206 V88 L1212 36 L1220 26 L1226 36 L1224 44 L1236 74 L1264 82 L1270 132 H1258 L1254 98 H1228 L1224 132 H1214 V96 L1206 132 H1302 V102 H1338 V88 H1378 V102 H1408 V132 H1440"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <line x1="0" y1="132" x2="1440" y2="132" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        </svg>
      </div>

      <div className="container">
        <div className="footer-columns">
          <div>
            <a href="#home" className="brand-signature">
              {emilyProfile.signature}
            </a>
            <p className="footer-brand-bio">
              Operations &amp; Program Coordinator turning complexity into structured systems,
              high-trust executive support, talent pipelines, and seamless live events.
            </p>
            <a href="#contact" className="btn-pill btn-primary">
              Start a conversation
            </a>
          </div>

          <div>
            <div className="footer-col-title">Explore</div>
            <ul className="footer-links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#highlights">Wall of Impact</a>
              </li>
              <li>
                <a href="#projects">Case Studies</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Featured work</div>
            <ul className="footer-links">
              {caseStudies.map((cs) => (
                <li key={cs.id}>
                  <a href="#projects">{cs.title.split('&')[0].trim()}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Connect</div>
            <ul className="footer-links">
              <li>
                <a
                  href={emilyProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${emilyProfile.email}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Mail size={14} /> Email
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Phone size={14} /> Inquiry Form
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Get in touch</div>
            <ul className="footer-links">
              <li>{emilyProfile.email}</li>
              <li>{emilyProfile.phone}</li>
              <li style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} /> {emilyProfile.location}
              </li>
              <li style={{ color: 'var(--accent)' }}>Open to remote roles &amp; events</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© {year} {emilyProfile.name}. All rights reserved.</span>
          <span>Organise. Coordinate. Deliver.</span>
        </div>
      </div>
    </footer>
  );
}
