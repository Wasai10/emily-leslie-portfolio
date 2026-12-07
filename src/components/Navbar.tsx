import { useEffect, useState } from 'react';
import { Download, Handshake, Menu, X } from 'lucide-react';
import { emilyProfile } from '../data/emily';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'highlights', label: 'Wall of Impact' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [nairobiClock, setNairobiClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      try {
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Nairobi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);

        const dayStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Nairobi',
          weekday: 'long',
        })
          .format(now)
          .toUpperCase();

        const dateStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Nairobi',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
          .format(now)
          .toUpperCase();

        setNairobiClock(`${timeStr} · ${dayStr} · ${dateStr}`);
      } catch {
        setNairobiClock(now.toUTCString());
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="brand-signature" aria-label="Emily Leslie Home">
            {emilyProfile.signature}
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn-pill btn-primary">
              Work With Me <Handshake size={15} />
            </a>
            <a
              href={emilyProfile.resumeUrl}
              className="btn-pill btn-outline"
              title="Download CV or request full resume"
            >
              <Download size={14} /> CV
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <div className="status-bar" role="status" aria-live="off">
        <div className="container status-bar-inner">
          <span className="status-live">
            <span className="pulse-dot" aria-hidden="true" />
            {emilyProfile.availability} · {emilyProfile.locationShort} (REMOTE GLOBAL)
          </span>
          <span>{nairobiClock}</span>
        </div>
      </div>
    </>
  );
}
