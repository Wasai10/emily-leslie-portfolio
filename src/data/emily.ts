export interface MetricItem {
  value: string;
  label: string;
}

export interface CapabilityRow {
  category: string;
  items: { name: string; icon: string }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  badgeText: string;
  badgeSub?: string;
  accent?: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  monogram: string;
  tag: string;
}

export interface RecognitionItem {
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  theme: 'gold' | 'emerald' | 'indigo' | 'terracotta';
  icon: string;
}

export interface CaseStudy {
  id: string;
  pillar: 'Operations & Systems' | 'People & Executive' | 'Events & Programs';
  pillarColor: 'emerald' | 'indigo' | 'terracotta' | 'gold';
  title: string;
  subtitle: string;
  outcomeHeadline: string;
  summary: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  approach: string[];
  results: string[];
  tools: string[];
  beforeAfter?: {
    beforeTitle: string;
    beforeSteps: string[];
    afterTitle: string;
    afterSteps: string[];
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const emilyProfile = {
  name: 'Emily Leslie',
  firstName: 'EMILY',
  lastName: 'LESLIE',
  signature: 'Emily Leslie',
  location: 'Nairobi, Kenya',
  locationShort: 'NAIROBI, KE',
  availability: 'OPEN TO ROLES & PROJECTS',
  roleHeadline: 'Operations & Program Coordinator',
  pillarsLine: ['Operations & Systems', 'Executive Support', 'Talent Ops', 'Event Production'],
  heroSummary:
    'I build things that keep organisations running: the systems, the processes, the people pipelines and the events.',
  openToLine:
    'Open to international remote roles & consulting in Operations, Program Coordination, Executive Support, Talent Ops, and Event Production.',
  linkedinUrl: 'https://www.linkedin.com/in/emily-leslie-/',
  email: 'hello@emilyleslie.com', // Easy to update with Emily's direct email
  phone: '+254 700 000 000', // Easy to update with Emily's phone/WhatsApp
  resumeUrl: '#contact', // Replace with '/Emily-Leslie-CV.pdf' once added to public/
  portraitUrl: '', // Replace with '/emily-portrait.jpg' once Emily's headshot is placed in public/
};

export const heroMetrics: MetricItem[] = [
  { value: '3+', label: "YEARS INT'L OPS" },
  { value: '1,000+', label: 'EVENT GUESTS LED' },
  { value: '7+', label: 'YRS PROGRAM LEAD' },
];

export const partnerLogos = [
  { name: 'Welltech Partners', sub: 'US Healthcare Ops' },
  { name: 'ATC-West', sub: 'Executive Support' },
  { name: 'VIZX International', sub: 'Global BPO' },
  { name: 'CITAM', sub: 'Youth Programs' },
  { name: 'University of Nairobi', sub: 'BA Sociology & PolSci' },
  { name: 'ALX Africa', sub: 'Project Management' },
  { name: 'Live Concerts & Weddings', sub: '1,000+ Guests' },
  { name: 'Academy of Graphic Tech', sub: 'Electronic Publishing' },
];

export const aboutContent = {
  leadStatement:
    "I'm Emily, an Operations & Program Coordinator based in Nairobi, Kenya, working remotely with international teams across the U.S. and globally to turn complexity into clear systems, people pipelines, and unforgettable events.",
  introParagraph:
    'I organise complexity, keep people informed, document what works, and follow through. Whether I am migrating an international firm from spreadsheets to an Applicant Tracking System, supporting C-suite executives across time zones, hiring senior leadership, or producing a 1,000-guest celebration, my focus is identical: structure, clarity, and reliable execution.',
  pillars: [
    {
      title: 'Operations, Systems & AI',
      body: 'I lead day-to-day remote operations across multiple U.S. states and countries—architecting ATS pipelines, writing SOPs and training playbooks, managing client contract lifecycles, and using Claude and ChatGPT to cut repetitive admin work while keeping reporting consistent for leadership.',
    },
    {
      title: 'Talent, Exec Support & Events',
      body: 'I support C-suite executives (SVP & CMO) with calendars, financial admin, and trauma-informed communications, run full-cycle executive recruiting (helping hire an SVP, CTO, and CMO), and produce concerts, camps, and 1,000+ guest weddings from initial concept to onsite check-in.',
    },
  ],
};

export const capabilityStack: CapabilityRow[] = [
  {
    category: 'Operations & ATS',
    items: [
      { name: 'ATS Pipelines', icon: 'workflow' },
      { name: 'SOP Design', icon: 'file-text' },
      { name: 'Client CRM', icon: 'database' },
      { name: 'Reporting', icon: 'bar-chart' },
      { name: 'Contracts', icon: 'file-check' },
    ],
  },
  {
    category: 'AI & Productivity',
    items: [
      { name: 'Claude AI', icon: 'sparkles' },
      { name: 'ChatGPT', icon: 'bot' },
      { name: 'Google Workspace', icon: 'sheets' },
      { name: 'Automation', icon: 'cpu' },
      { name: 'Zoom Ops', icon: 'video' },
    ],
  },
  {
    category: 'Executive & Talent',
    items: [
      { name: 'C-Suite Support', icon: 'briefcase' },
      { name: 'Full-Cycle Hiring', icon: 'users' },
      { name: 'Boolean Search', icon: 'search' },
      { name: 'Finance Admin', icon: 'receipt' },
      { name: 'Stakeholders', icon: 'handshake' },
    ],
  },
  {
    category: 'Events & Creative',
    items: [
      { name: 'Live Production', icon: 'calendar' },
      { name: 'Canva RSVP Sites', icon: 'layout' },
      { name: 'Vendor Ops', icon: 'clipboard' },
      { name: 'Merchandising', icon: 'award' },
      { name: 'Volunteer Lead', icon: 'heart' },
    ],
  },
];

export const experienceList: ExperienceItem[] = [
  {
    period: 'Feb 2025 – Present',
    role: 'Business Operations Coordinator',
    company: 'Welltech Partners',
    location: 'Remote · International (U.S. & Kenya)',
    summary:
      'Led the migration from Google Sheets tracking to a structured Applicant Tracking System, building SOPs, training guides, and AI-assisted workflows using Claude and ChatGPT. Manage end-to-end client pipeline records, contract coordination, leadership reporting, and cross-functional stakeholder alignment.',
    badgeText: 'WELLTECH',
    badgeSub: 'PARTNERS',
  },
  {
    period: 'Feb 2025 – Present',
    role: 'Executive Assistant',
    company: 'Welltech Partners – ATC-West',
    location: 'Salt Lake City, Utah (Remote from Nairobi)',
    summary:
      'Support day-to-day executive operations for the Senior Vice President and Chief Medical Officer—coordinating calendars, meetings, financial administration (monthly invoices, check requests, travel reimbursements, credit-card reconciliations), multi-platform leadership reports, and trauma-informed inbox management.',
    badgeText: 'ATC-WEST',
    badgeSub: 'EXEC OPS',
  },
  {
    period: 'Sep 2023 – Aug 2025',
    role: 'Recruiter',
    company: 'Welltech Partners',
    location: 'Remote · Multi-State U.S. Healthcare',
    summary:
      'Managed full-cycle recruitment across healthcare, technical, professional, and senior leadership roles—playing a key role in hiring an SVP, CMO, and CTO. Built an alumni college partnership talent pipeline, tracked time-to-fill bottlenecks, and was named New Employee of the Year (2023).',
    badgeText: 'TALENT OPS',
    badgeSub: '2023 AWARD',
  },
  {
    period: 'Sep 2023 – Present',
    role: 'Business Processes Associate | Talent Acquisition Consultant',
    company: 'VIZX International',
    location: 'Nairobi, Kenya',
    summary:
      'Progressed from junior recruiter, administrative coordinator, and executive assistant into recruiter and operations coordinator supporting an international U.S. healthcare staffing partner across operations, recruitment, and C-suite administrative execution.',
    badgeText: 'VIZX',
    badgeSub: 'INTERNATIONAL',
  },
  {
    period: 'Feb 2022 – Present',
    role: 'Event Management Specialist (Freelance)',
    company: 'Self-Employed & Referral-Based',
    location: 'Nairobi, Kenya',
    summary:
      'Plan, produce, and execute live concerts with guest artists and speakers, weddings up to 1,000+ guests, youth/adult camps and training programs, and themed celebrations. Build RSVP/registration microsites in Canva and Google Forms, oversee badge printing, creative merchandising, vendors, and onsite check-in.',
    badgeText: 'LIVE EVENTS',
    badgeSub: '1,000+ GUESTS',
  },
  {
    period: 'Mar 2019 – Present',
    role: 'Youth Program Coordinator',
    company: 'CITAM',
    location: 'Nairobi County, Kenya',
    summary:
      'Coordinate multi-year youth and children’s community programs, managing seasonal logistics, activity schedules, stakeholder communication, and ongoing training and mentorship for new volunteers.',
    badgeText: 'CITAM',
    badgeSub: 'COMMUNITY',
  },
];

export const educationList: EducationItem[] = [
  {
    title: 'BA, Political Science & Sociology',
    institution: 'University of Nairobi',
    period: 'Feb 2018 – Dec 2022',
    monogram: 'UoN',
    tag: 'BACHELOR OF ARTS',
  },
  {
    title: 'Project Management',
    institution: 'ALX Africa',
    period: 'Professional Certification',
    monogram: 'ALX',
    tag: 'DELIVERY & OPS',
  },
  {
    title: 'Certificate in Electronic Publishing',
    institution: 'Academy of Graphic Technologies',
    period: 'Foundation Certificate',
    monogram: 'AGT',
    tag: 'DESIGN & PUBLISHING',
  },
];

export const recognitionItems: RecognitionItem[] = [
  {
    eyebrow: 'WELLTECH PARTNERS · 2023',
    title: 'New Employee of the Year',
    description:
      'Recognised for rapid progression from junior recruiter and EA into full-cycle executive recruiting and core business operations across international U.S. teams.',
    metric: '2023 WINNER',
    theme: 'gold',
    icon: 'trophy',
  },
  {
    eyebrow: 'EXECUTIVE RECRUITMENT',
    title: 'C-Suite Leadership Hires',
    description:
      'Played a pivotal role in sourcing, coordinating, and onboarding three senior executives—Senior Vice President, Chief Medical Officer, and Chief Technology Officer.',
    metric: 'SVP · CMO · CTO',
    theme: 'indigo',
    icon: 'crown',
  },
  {
    eyebrow: 'SYSTEMS TRANSFORMATION',
    title: 'Sheets-to-ATS Migration Lead',
    description:
      'Architected the company transition from manual Google Sheets tracking to a structured Applicant Tracking System backed by SOPs, AI workflows, and team training.',
    metric: 'END-TO-END OPS',
    theme: 'emerald',
    icon: 'layers',
  },
  {
    eyebrow: 'LARGE-SCALE PRODUCTION',
    title: '1,000+ Guest Celebrations & Concerts',
    description:
      'Delivered high-stakes weddings, live concerts with guest artists and celebrities, and multi-day camps—earning repeat engagements purely through referrals.',
    metric: '1,000+ GUESTS',
    theme: 'terracotta',
    icon: 'sparkles',
  },
  {
    eyebrow: 'TALENT INNOVATION',
    title: 'College & Alumni Pipeline Initiative',
    description:
      'Conceived and launched a strategic college partnership program to engage alumni networks and build a proactive, warm pipeline for recurring healthcare and technical roles.',
    metric: 'PIPELINE GROWTH',
    theme: 'indigo',
    icon: 'graduation',
  },
  {
    eyebrow: 'CITAM · 2019 – PRESENT',
    title: '7+ Years Mentoring Volunteers',
    description:
      'Sustained community leadership coordinating youth and children’s programs while training, equipping, and mentoring new waves of volunteer leaders.',
    metric: '7+ YEARS',
    theme: 'gold',
    icon: 'users',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'sheets-to-ats',
    pillar: 'Operations & Systems',
    pillarColor: 'emerald',
    title: 'Google Sheets to ATS Migration & Workflow Architecture',
    subtitle: 'Welltech Partners · International Remote Operations',
    outcomeHeadline:
      'Replaced fragmented spreadsheet tracking with a unified Applicant Tracking System, complete with SOP playbooks, leadership reporting, and team onboarding.',
    summary:
      'Led the end-to-end operational transition from manual Google Sheets to an ATS—structuring records, pipelines, and documentation across recruitment, business development, and leadership.',
    metrics: [
      { value: '1 Source', label: 'Unified System of Record' },
      { value: '5 Stages', label: 'Client Pipeline Standardized' },
      { value: 'Full SOPs', label: 'Playbooks & Team Training' },
    ],
    challenge:
      'As an international healthcare staffing operation scaled across multiple U.S. states, managing candidates, client accounts, and hiring stages in disconnected Google Sheets created visibility gaps, manual duplication, and inconsistent reporting.',
    approach: [
      'Audited existing spreadsheet workflows across recruitment, business development, and leadership to map every required field and status transition.',
      'Structured clean data hierarchies, candidate pipelines, and client lifecycle stages (Prospect → Negotiation → Signed → Active → Closed) inside the new ATS.',
      'Coordinated stakeholder alignment sessions between internal leadership and an external implementation consultant to keep rollout milestones on track.',
      'Authored clear SOPs, quick-reference guides, and team training materials—leveraging Claude and ChatGPT to standardize templates and eliminate repetitive documentation work.',
    ],
    results: [
      'Delivered single-source-of-truth visibility across active requisitions, candidate status, and client contracts.',
      'Reduced manual copy-paste reporting effort through standardized templates and AI-assisted documentation workflows.',
      'Enabled faster onboarding and consistent daily process adoption across remote, cross-border teams.',
    ],
    tools: ['ATS Architecture', 'Google Sheets', 'Claude AI', 'ChatGPT', 'SOP Playbooks', 'Stakeholder Alignment'],
    beforeAfter: {
      beforeTitle: 'Before: Manual Spreadsheets',
      beforeSteps: [
        'Scattered Google Sheets across recruiters & accounts',
        'Manual copy-pasting for weekly leadership updates',
        'No standardized stage definitions or handoff SOPs',
        'High effort to audit client contracts & bottlenecks',
      ],
      afterTitle: 'After: Structured ATS & AI SOPs',
      afterSteps: [
        'Centralized ATS pipelines with structured records',
        'Standardized multi-platform leadership reporting templates',
        'Documented SOP library & team training materials',
        'AI-streamlined workflows for consistent daily execution',
      ],
    },
  },
  {
    id: 'executive-hiring-support',
    pillar: 'People & Executive',
    pillarColor: 'indigo',
    title: 'C-Suite Executive Hiring & Leadership Operations',
    subtitle: 'Welltech Partners & ATC-West · Remote U.S. Leadership',
    outcomeHeadline:
      'Played a key role in hiring an SVP, CMO, and CTO—while partnering directly with executive leadership on daily operations, financial admin, and reporting.',
    summary:
      'Combined full-cycle executive recruiting with high-trust C-suite administrative support across time zones—earning New Employee of the Year (2023).',
    metrics: [
      { value: 'SVP · CMO · CTO', label: 'Executive Roles Filled' },
      { value: '2023', label: 'New Employee of the Year' },
      { value: 'Multi-State', label: 'U.S. Remote Coordination' },
    ],
    challenge:
      'Hiring senior healthcare and technical executives demands precision, discretion, and exceptional candidate experience—while executive leaders simultaneously need seamless daily calendar, financial, and cross-platform operational backing.',
    approach: [
      'Executed full-cycle recruitment across leadership, healthcare, and technical roles using Boolean sourcing, structured assessments, healthcare license verification, reference checks, and offer coordination.',
      'Analyzed pipeline metrics (time-to-fill, candidate satisfaction, placement success) to pinpoint friction points and launched a college-alumni partnership initiative for future talent.',
      'Supported the Senior Vice President and Chief Medical Officer remotely from Nairobi—managing calendars, Zoom collaboration, travel reimbursements, monthly invoices, check requests, and credit-card reconciliations.',
      'Handled sensitive email correspondence with a calm, trauma-informed communication lens while consolidating multi-platform data into executive-ready reports.',
    ],
    results: [
      'Successfully supported the hiring and onboarding of an SVP, CMO, and CTO alongside specialized healthcare and technical placements.',
      'Recognised as New Employee of the Year (2023) and promoted into dual Business Operations Coordinator and Executive Assistant responsibilities.',
      'Maintained smooth daily executive operations, accurate financial reconciliations, and high-touch stakeholder communication across U.S. and East Africa time zones.',
    ],
    tools: ['Executive Support', 'Full-Cycle Recruiting', 'Boolean Sourcing', 'Financial Reconciliation', 'Leadership Reporting', 'Trauma-Informed Comms'],
  },
  {
    id: 'large-scale-events',
    pillar: 'Events & Programs',
    pillarColor: 'terracotta',
    title: '1,000+ Guest Celebrations, Concerts & Program Production',
    subtitle: 'Freelance Event Production & CITAM · Nairobi, Kenya',
    outcomeHeadline:
      'Produced seamless large-scale weddings (up to 1,000+ guests), live concerts with guest artists, and multi-day camps—winning repeat clients purely by referral.',
    summary:
      'End-to-end event vision, vendor orchestration, digital RSVP & check-in microsites, creative merchandising, and onsite crisis-proof delivery.',
    metrics: [
      { value: '1,000+', label: 'Peak Wedding Guests' },
      { value: 'End-to-End', label: 'Concept to Onsite Delivery' },
      { value: '100% Referral', label: 'Repeat Client Growth' },
    ],
    challenge:
      'Large-scale live events—especially 1,000+ guest celebrations and concerts with multiple artists, speakers, and vendors—fail when guest registration, vendor timing, and onsite logistics are disconnected.',
    approach: [
      'Translated each client’s creative vision into structured run-of-show timelines, vendor contracts, travel/accommodation logistics, and contingency plans.',
      'Designed custom RSVP and registration web pages using Canva and Google Forms, streamlining attendee confirmations, badge printing, and fast onsite check-in.',
      'Managed celebrity/guest artist liaison, sound & service providers, creative event merchandising, and live event-day crew coordination.',
      'Applied the same structured people-first coordination across 7+ years leading youth/children’s programs and mentoring volunteers at CITAM.',
    ],
    results: [
      'Delivered high-attendance weddings (up to 1,000+ guests), concerts, themed celebrations, and training camps on schedule with calm real-time adaptability.',
      'Elevated guest experience from first digital RSVP touchpoint through branded badges, merchandising, and smooth check-in.',
      'Built a sustainable referral-driven freelance practice anchored on trust and word-of-mouth recommendations.',
    ],
    tools: ['Event Production', 'Canva Web Pages', 'Google Forms RSVP', 'Vendor Management', 'Badge & Merchandising', 'Onsite Execution'],
  },
  {
    id: 'ai-sops-automation',
    pillar: 'Operations & Systems',
    pillarColor: 'gold',
    title: 'AI-Assisted SOPs, Reporting & Operational Automation',
    subtitle: 'Welltech Partners · Workflow Modernization',
    outcomeHeadline:
      'Integrated Claude and ChatGPT into daily operational workflows to cut repetitive manual effort, standardize SOPs, and accelerate leadership reporting.',
    summary:
      'Built practical, human-in-the-loop AI workflows for process documentation, job postings, client communications, and multi-platform data consolidation.',
    metrics: [
      { value: 'Claude + GPT', label: 'Applied Daily in Ops' },
      { value: 'Standardized', label: 'Templates & Playbooks' },
      { value: 'Cross-Team', label: 'Ops, BD & Recruiting' },
    ],
    challenge:
      'Small remote operations teams wear multiple hats—drafting SOPs, job postings, client communications, and multi-platform leadership summaries manually drains hours every week and risks tone or formatting drift.',
    approach: [
      'Identified high-frequency, repetitive documentation tasks across operations, recruiting, and executive support.',
      'Built repeatable prompt structures and standardized templates in Claude and ChatGPT for SOP drafting, training resources, job postings, and client communications.',
      'Combined AI drafting speed with rigorous human QA, structured data checks, and consistent formatting for leadership reporting packs.',
    ],
    results: [
      'Significantly reduced turnaround time on SOP creation, team resources, and routine client-facing communications.',
      'Improved documentation consistency across recruitment, business development, and executive leadership.',
      'Positioned operations as proactive and scalable without adding administrative headcount.',
    ],
    tools: ['Claude AI', 'ChatGPT', 'SOP Architecture', 'Process Automation', 'Data Consolidation', 'Executive Templates'],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'Who is Emily Leslie?',
    answer:
      'Emily Leslie is a Nairobi-based Operations & Program Coordinator working remotely with international teams across the U.S. and globally. She builds the systems, SOPs, talent pipelines, executive workflows, and live events that keep organisations running smoothly—and was named New Employee of the Year (2023) at Welltech Partners / VIZX International.',
  },
  {
    question: 'What roles and projects is Emily open to?',
    answer:
      'Emily is open to full-time remote roles, contracts, and consulting across Business Operations, Program & Project Coordination, Executive & Administrative Support, Systems & Process Implementation (including ATS/workflow setups), Recruitment & Talent Operations, and Event Management & Production.',
  },
  {
    question: 'How does Emily use AI in her operations work?',
    answer:
      'She applies Claude and ChatGPT practically—not as hype, but as daily operational leverage: drafting and maintaining SOPs, building team training materials, streamlining repetitive client and recruiting workflows, and standardizing multi-platform leadership reports while keeping human oversight on accuracy and tone.',
  },
  {
    question: 'Does Emily work with international & U.S. time zones?',
    answer:
      'Yes. For over three years she has worked remotely from Nairobi with leadership, clients, and candidates across multiple U.S. states (including Salt Lake City, Utah) and countries—managing executive calendars, Zoom coordination, stakeholder alignment meetings, and cross-border recruitment seamlessly.',
  },
  {
    question: 'What kinds of events does Emily plan and produce?',
    answer:
      'Everything from intimate themed celebrations to weddings with 1,000+ guests, live concerts featuring guest artists and speakers, and multi-day youth/adult camps and training programs. She handles concept realization, vendor coordination, Canva/Google Forms RSVP pages, badge printing, creative merchandising, and onsite execution.',
  },
];

export const assistantQuickPrompts = [
  'Tell me about her Sheets → ATS migration',
  'What C-suite support & hiring has she done?',
  'How does she use AI tools in operations?',
  'What scale of events has she produced?',
  'What roles is Emily open to right now?',
];
