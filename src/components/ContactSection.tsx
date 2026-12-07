import { useState, type FormEvent } from 'react';
import { Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { emilyProfile } from '../data/emily';

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Operations / Program Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry · ${inquiryType}] from ${fullName}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\n${message}`
    );
    window.location.href = `mailto:${emilyProfile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">GET IN TOUCH</span>
            <h2 className="section-title">Let&apos;s work together.</h2>
          </div>
          <p className="section-intro">
            Hiring for a remote Operations, Executive Assistant, or Talent Operations role—or
            planning a major live event? Reach out directly and I&apos;ll respond promptly.
          </p>
        </div>

        <div className="contact-box">
          <div className="contact-info-col">
            <div className="contact-info-item">
              <MapPin size={19} className="contact-info-icon" />
              <div className="contact-info-label">Location</div>
              <div className="contact-info-value">
                {emilyProfile.location} · Remote Worldwide (U.S. &amp; Global)
              </div>
            </div>

            <div className="contact-info-item">
              <Linkedin size={19} className="contact-info-icon" />
              <div className="contact-info-label">LinkedIn</div>
              <a
                href={emilyProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-info-value"
              >
                linkedin.com/in/emily-leslie-
              </a>
            </div>

            <div className="contact-info-item">
              <Mail size={19} className="contact-info-icon" />
              <div className="contact-info-label">Email</div>
              <a href={`mailto:${emilyProfile.email}`} className="contact-info-value">
                {emilyProfile.email}
              </a>
            </div>

            <div className="contact-info-item">
              <Phone size={19} className="contact-info-icon" />
              <div className="contact-info-label">Phone / WhatsApp</div>
              <div className="contact-info-value">{emilyProfile.phone}</div>
            </div>
          </div>

          <div className="contact-form-col">
            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="field-input"
                    placeholder="Your name goes here..."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="field-input"
                    placeholder="Your email goes here..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-topic">What can we work on together?</label>
                <select
                  id="contact-topic"
                  className="field-select"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                >
                  <option value="Operations / Program Role">Operations / Program Coordination Role</option>
                  <option value="Executive Support / EA">Executive &amp; Administrative Support</option>
                  <option value="ATS / Systems Implementation">ATS / SOPs &amp; Workflow Implementation</option>
                  <option value="Talent & Recruitment Ops">Recruitment &amp; Talent Operations</option>
                  <option value="Event Production">Event Management &amp; Live Production</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  required
                  className="field-textarea"
                  placeholder="Share details about the role, project, or event..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-pill btn-primary">
                Send Me Message <Send size={14} />
              </button>

              {submitted && (
                <div className="form-feedback" role="status">
                  Your email client has been pre-filled with your message for Emily. You can also
                  connect directly on LinkedIn anytime!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
