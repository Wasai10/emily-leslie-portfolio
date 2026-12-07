import { useEffect, useState, type FormEvent } from 'react';
import {
  Accessibility,
  Contrast,
  Eye,
  FastForward,
  Focus,
  LetterText,
  MessageSquareHeart,
  RotateCcw,
  Send,
  Space,
  Type,
  Underline,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { assistantQuickPrompts } from '../data/emily';

interface A11ySettings {
  fontSizePercent: number;
  highContrast: boolean;
  grayscale: boolean;
  underlineLinks: boolean;
  stopAnimations: boolean;
  lineHeight: boolean;
  letterSpacing: boolean;
  dyslexiaFont: boolean;
  focusOutlines: boolean;
}

const DEFAULT_A11Y: A11ySettings = {
  fontSizePercent: 100,
  highContrast: false,
  grayscale: false,
  underlineLinks: false,
  stopAnimations: false,
  lineHeight: false,
  letterSpacing: false,
  dyslexiaFont: false,
  focusOutlines: false,
};

interface ChatMsg {
  role: 'bot' | 'user';
  text: string;
}

function getAssistantReply(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('ats') || q.includes('sheet') || q.includes('migrat') || q.includes('system')) {
    return 'At Welltech Partners, Emily led the full migration from Google Sheets tracking to a structured Applicant Tracking System (ATS)—defining pipelines, client lifecycle stages (prospect → closed), coordinating leadership and an external consultant, and writing all SOPs and team training materials.';
  }
  if (q.includes('ai') || q.includes('claude') || q.includes('chatgpt') || q.includes('automat')) {
    return 'Emily integrates Claude and ChatGPT into daily operational workflows to cut repetitive admin work—accelerating SOP creation, training playbooks, job postings, client communications, and consistent multi-platform leadership reports.';
  }
  if (q.includes('c-suite') || q.includes('svp') || q.includes('cto') || q.includes('cmo') || q.includes('exec') || q.includes('hir') || q.includes('recruit')) {
    return 'Emily played a key role in hiring a Senior Vice President, Chief Medical Officer, and Chief Technology Officer, while also serving as Executive Assistant to the SVP & CMO—managing calendars, Zoom ops, monthly invoices, travel reimbursements, credit-card reconciliations, and trauma-informed inbox management. She was named New Employee of the Year (2023).';
  }
  if (q.includes('event') || q.includes('wedding') || q.includes('concert') || q.includes('camp') || q.includes('citam')) {
    return 'Emily has produced weddings with up to 1,000+ guests, live concerts with guest artists and celebrities, multi-day camps, and themed events—handling vendors, Canva/Google Forms RSVP pages, badges, merchandising, and onsite check-in. She has also coordinated CITAM youth programs and mentored volunteers for 7+ years.';
  }
  if (q.includes('open') || q.includes('role') || q.includes('hire') || q.includes('availab') || q.includes('contact')) {
    return 'Emily is based in Nairobi, Kenya and works remotely across U.S. & global time zones. She is open to roles and consulting in Business Operations, Program/Project Coordination, Executive & Administrative Support, Systems/ATS Implementation, Talent Ops, and Event Production. Use the Contact section or reach her on LinkedIn!';
  }
  return 'Emily Leslie is an Operations & Program Coordinator specializing in Systems & ATS Migrations, AI-assisted SOPs (Claude/ChatGPT), Executive Support & C-Suite Recruiting (SVP, CMO, CTO), and 1,000+ Guest Event Production. Ask me about any of those areas—or click one of the quick prompts!';
}

export function FloatingWidgets() {
  const [openDrawer, setOpenDrawer] = useState<'none' | 'a11y' | 'assistant'>('none');
  const [settings, setSettings] = useState<A11ySettings>(() => {
    try {
      const saved = localStorage.getItem('emily-a11y-settings');
      return saved ? { ...DEFAULT_A11Y, ...JSON.parse(saved) } : DEFAULT_A11Y;
    } catch {
      return DEFAULT_A11Y;
    }
  });

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'bot',
      text: "Hi! I'm Emily's portfolio guide. Ask me about her ATS migration, C-suite support, AI workflows, 1,000+ guest events, or availability.",
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${(settings.fontSizePercent / 100) * 16}px`;
    root.classList.toggle('a11y-high-contrast', settings.highContrast);
    root.classList.toggle('a11y-grayscale', settings.grayscale);
    root.classList.toggle('a11y-underline', settings.underlineLinks);
    root.classList.toggle('a11y-no-motion', settings.stopAnimations);
    root.classList.toggle('a11y-line-height', settings.lineHeight);
    root.classList.toggle('a11y-letter-spacing', settings.letterSpacing);
    root.classList.toggle('a11y-dyslexia', settings.dyslexiaFont);
    root.classList.toggle('a11y-focus', settings.focusOutlines);
    try {
      localStorage.setItem('emily-a11y-settings', JSON.stringify(settings));
    } catch {
      // Ignore storage quota issues
    }
  }, [settings]);

  const toggleSetting = (key: keyof Omit<A11ySettings, 'fontSizePercent'>) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const adjustFont = (delta: number) => {
    setSettings((prev) => ({
      ...prev,
      fontSizePercent: Math.min(130, Math.max(85, prev.fontSizePercent + delta)),
    }));
  };

  const sendQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: getAssistantReply(trimmed) },
    ]);
    setInputValue('');
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(inputValue);
  };

  return (
    <>
      {openDrawer === 'a11y' && (
        <aside className="widget-drawer" aria-label="Accessibility settings">
          <div className="widget-header">
            <div className="widget-header-left">
              <div className="widget-badge-icon">Aa</div>
              <div>
                <div className="widget-title">Accessibility</div>
                <div className="widget-subtitle">Make the site work for you</div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close accessibility panel"
              onClick={() => setOpenDrawer('none')}
            >
              <X size={18} />
            </button>
          </div>

          <div className="widget-body">
            <div>
              <div className="a11y-group-label" style={{ marginBottom: 10 }}>
                TEXT SIZE
              </div>
              <div className="a11y-zoom-row">
                <button
                  type="button"
                  className="a11y-zoom-btn"
                  aria-label="Decrease text size"
                  onClick={() => adjustFont(-5)}
                >
                  <ZoomOut size={17} />
                </button>
                <strong style={{ minWidth: 48, textAlign: 'center', fontSize: '0.92rem' }}>
                  {settings.fontSizePercent}%
                </strong>
                <button
                  type="button"
                  className="a11y-zoom-btn"
                  aria-label="Increase text size"
                  onClick={() => adjustFont(5)}
                >
                  <ZoomIn size={17} />
                </button>
              </div>
            </div>

            <div>
              <div className="a11y-group-label" style={{ marginBottom: 8 }}>
                TEXT &amp; CONTRAST
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.highContrast}
                  onClick={() => toggleSetting('highContrast')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <Contrast size={15} />
                    </span>
                    High contrast
                  </span>
                  <span className={`toggle-switch ${settings.highContrast ? 'on' : ''}`} />
                </button>

                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.grayscale}
                  onClick={() => toggleSetting('grayscale')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <Eye size={15} />
                    </span>
                    Grayscale
                  </span>
                  <span className={`toggle-switch ${settings.grayscale ? 'on' : ''}`} />
                </button>

                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.underlineLinks}
                  onClick={() => toggleSetting('underlineLinks')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <Underline size={15} />
                    </span>
                    Underline links
                  </span>
                  <span className={`toggle-switch ${settings.underlineLinks ? 'on' : ''}`} />
                </button>
              </div>
            </div>

            <div>
              <div className="a11y-group-label" style={{ marginBottom: 8 }}>
                MOTION CONTROLS
              </div>
              <button
                type="button"
                className="a11y-toggle-row"
                aria-pressed={settings.stopAnimations}
                onClick={() => toggleSetting('stopAnimations')}
              >
                <span className="a11y-toggle-left">
                  <span className="a11y-toggle-icon">
                    <FastForward size={15} />
                  </span>
                  Stop animations
                </span>
                <span className={`toggle-switch ${settings.stopAnimations ? 'on' : ''}`} />
              </button>
            </div>

            <div>
              <div className="a11y-group-label" style={{ marginBottom: 8 }}>
                READING AIDS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.lineHeight}
                  onClick={() => toggleSetting('lineHeight')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <Space size={15} />
                    </span>
                    Increased line height
                  </span>
                  <span className={`toggle-switch ${settings.lineHeight ? 'on' : ''}`} />
                </button>

                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.letterSpacing}
                  onClick={() => toggleSetting('letterSpacing')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <LetterText size={15} />
                    </span>
                    Increased letter spacing
                  </span>
                  <span className={`toggle-switch ${settings.letterSpacing ? 'on' : ''}`} />
                </button>

                <button
                  type="button"
                  className="a11y-toggle-row"
                  aria-pressed={settings.dyslexiaFont}
                  onClick={() => toggleSetting('dyslexiaFont')}
                >
                  <span className="a11y-toggle-left">
                    <span className="a11y-toggle-icon">
                      <Type size={15} />
                    </span>
                    Dyslexia-friendly font
                  </span>
                  <span className={`toggle-switch ${settings.dyslexiaFont ? 'on' : ''}`} />
                </button>
              </div>
            </div>

            <div>
              <div className="a11y-group-label" style={{ marginBottom: 8 }}>
                FOCUS &amp; VISIBILITY
              </div>
              <button
                type="button"
                className="a11y-toggle-row"
                aria-pressed={settings.focusOutlines}
                onClick={() => toggleSetting('focusOutlines')}
              >
                <span className="a11y-toggle-left">
                  <span className="a11y-toggle-icon">
                    <Focus size={15} />
                  </span>
                  Visible focus outlines
                </span>
                <span className={`toggle-switch ${settings.focusOutlines ? 'on' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              className="a11y-reset-btn"
              onClick={() => setSettings(DEFAULT_A11Y)}
            >
              <RotateCcw size={14} /> Reset all settings
            </button>
          </div>
        </aside>
      )}

      {openDrawer === 'assistant' && (
        <aside className="widget-drawer" aria-label="Ask about Emily">
          <div className="widget-header">
            <div className="widget-header-left">
              <div className="widget-badge-icon">
                <MessageSquareHeart size={18} />
              </div>
              <div>
                <div className="widget-title">Ask about Emily</div>
                <div className="widget-subtitle">Instant answers for recruiters &amp; clients</div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close assistant"
              onClick={() => setOpenDrawer('none')}
            >
              <X size={18} />
            </button>
          </div>

          <div className="widget-body">
            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-bubble ${msg.role}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="quick-prompts">
              {assistantQuickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="quick-prompt-btn"
                  onClick={() => sendQuestion(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <form className="chat-input-bar" onSubmit={handleChatSubmit}>
            <input
              type="text"
              placeholder="Ask about ATS, events, availability..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="submit"
              className="fab-btn"
              style={{ width: 36, height: 36 }}
              aria-label="Send question"
            >
              <Send size={14} />
            </button>
          </form>
        </aside>
      )}

      <div className="floating-widgets">
        <button
          type="button"
          className={`fab-btn ${openDrawer === 'assistant' ? 'active' : ''}`}
          aria-label="Ask about Emily"
          title="Ask about Emily"
          onClick={() => setOpenDrawer((prev) => (prev === 'assistant' ? 'none' : 'assistant'))}
        >
          <MessageSquareHeart size={20} />
        </button>

        <button
          type="button"
          className={`fab-btn ${openDrawer === 'a11y' ? 'active' : ''}`}
          aria-label="Accessibility controls"
          title="Accessibility controls"
          onClick={() => setOpenDrawer((prev) => (prev === 'a11y' ? 'none' : 'a11y'))}
        >
          <Accessibility size={20} />
        </button>
      </div>
    </>
  );
}
