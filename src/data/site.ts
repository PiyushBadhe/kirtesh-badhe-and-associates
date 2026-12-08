export const site = {
  name: 'Kirtesh Badhe & Associates',
  shortName: 'Kirtesh Badhe',
  suffix: '& ASSOCIATES',
  collaborators: 'Kirtesh Badhe & Associates & Key Professional Collaborators',
  heroEyebrow: 'Professional services & team portfolio',
  heroIntro:
    'brings together accounting, taxation, audit, corporate compliance, wealth management and SAP expertise under one practice.',
  tagline: ['Accuracy', 'Compliance', 'Growth'],
  phone: '+91 9552271268',
  phoneHref: 'tel:+919552271268',
  email: 'kirteshbadhetax.con@gmail.com',
  location: 'Pune, Maharashtra - 411001',
  practiceAreas: [
    'Accounting',
    'Taxation',
    'Statutory Auditing',
    'Legal & Corporate Compliances',
    'Wealth Management',
    'Enterprise SAP Solutions',
  ],
  about: {
    heading: 'Accuracy, regulatory adherence and financial growth.',
    lead: 'Our firm provides comprehensive, integrated solutions across accounting, taxation, statutory auditing, legal/corporate compliances, wealth management, and enterprise SAP solutions.',
    body: 'By bringing together experienced Chartered Accountants, Tax Practitioners, Corporate Secretarial professionals, Financial Planners, and Systems Specialists, we ensure complete accuracy, regulatory adherence, and financial growth for businesses and individual clients.',
    roles: [
      'Chartered Accountants',
      'Tax Practitioners',
      'Corporate Secretarial Professionals',
      'Financial Planners',
      'Systems Specialists',
    ],
  },
  // TODO_LEGAL_REVIEW: placeholder wording written for review; not supplied in the source document.
  privacyNote:
    'Privacy note (TODO_LEGAL_REVIEW): We use the details you submit only to respond to your enquiry and do not share them for marketing.',
  disclaimer:
    'Disclaimer (TODO_LEGAL_REVIEW): The information on this website is general in nature and is not professional advice. Engagements are subject to a written agreement. Investment-related services are subject to applicable regulations and market risks.',
} as const;

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

export const navItems: readonly NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'firm', label: 'Firm' },
  { id: 'contact', label: 'Contact' },
];

export const navIds: readonly string[] = navItems.map((item) => item.id);
