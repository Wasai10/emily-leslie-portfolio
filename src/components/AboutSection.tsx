import {
  Award,
  BarChart3,
  Bot,
  Briefcase,
  CalendarDays,
  ClipboardCheck,
  Cpu,
  Database,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Handshake,
  HeartHandshake,
  LayoutTemplate,
  Receipt,
  Search,
  Sparkles,
  Users,
  Video,
  Workflow,
} from 'lucide-react';
import { aboutContent, capabilityStack } from '../data/emily';

function renderCapabilityIcon(name: string) {
  const props = { size: 17, strokeWidth: 1.8 };
  switch (name) {
    case 'workflow':
      return <Workflow {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'file-check':
      return <FileCheck2 {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'bot':
      return <Bot {...props} />;
    case 'sheets':
      return <FileSpreadsheet {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'calendar':
      return <CalendarDays {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
    case 'clipboard':
      return <ClipboardCheck {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">ABOUT</span>
            <h2 className="section-title">Who I am.</h2>
          </div>
          <p className="section-intro">
            <strong>{aboutContent.leadStatement}</strong>
          </p>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-main-copy">{aboutContent.introParagraph}</p>
            <div className="about-sub-columns">
              {aboutContent.pillars.map((pillar) => (
                <div className="about-sub-block" key={pillar.title}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="stack-panel-title">CAPABILITY &amp; TOOLS STACK</div>
            {capabilityStack.map((row) => (
              <div className="stack-row" key={row.category}>
                <div className="stack-category">{row.category}</div>
                <div className="stack-items">
                  {row.items.map((item) => (
                    <div className="stack-item" key={item.name}>
                      <div className="stack-icon-box" aria-hidden="true">
                        {renderCapabilityIcon(item.icon)}
                      </div>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
