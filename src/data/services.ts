export interface Service {
  readonly id: string;
  readonly letter: string;
  readonly title: string;
  readonly tag?: string;
  readonly items: readonly string[];
  /** Team member ids. First is the lead, the rest support. Inferred from the expertise table; confirm with the client. */
  readonly people: readonly string[];
}

export const services: readonly Service[] = [
  {
    id: 'accountancy',
    letter: 'A',
    title: 'Accountancy & Financial Reporting',
    items: [
      'End-to-End Bookkeeping & Ledger Maintenance',
      'Financial Statement Preparation (Balance Sheet, P&L, Cash Flow)',
      'Accounts Payable & Receivable Management',
      'Outsourced Back-Office Financial Operations',
    ],
    people: ['jivesh'],
  },
  {
    id: 'taxation',
    letter: 'B',
    title: 'Taxation & Regulatory Compliance',
    items: [
      'Income Tax Return (ITR) Filing for Individuals, Firms & Corporates',
      'GST Registration, Periodic Returns (GSTR-1, GSTR-3B, GSTR-9) & Reconciliations',
      'Tax Deducted at Source (TDS) & Tax Collected at Source (TCS) Advisory & Filing',
      'Handling Income Tax & GST Scrutiny, Appeals & Representation',
      'Transfer Pricing Documentation & Benchmarking',
    ],
    people: ['kirtesh', 'jivesh'],
  },
  {
    id: 'audit',
    letter: 'C',
    title: 'Audit & Assurance',
    items: [
      'Statutory Audit under Companies Act',
      'Tax Audit under Section 44AB of the Income Tax Act',
      'Internal Process Audits & Risk Assessment',
      'Housing Society & Co-operative Society Audits',
    ],
    people: ['jivesh'],
  },
  {
    id: 'secretarial',
    letter: 'D',
    title: 'Corporate Secretarial & MCA Services',
    tag: 'CS Advisory',
    items: [
      'Company & LLP Incorporation / Business Registration',
      'Annual ROC Filings (Form MGT-7, AOC-4, etc.)',
      'Corporate Governance, Documentation & Board Resolution Management',
    ],
    people: ['atharv'],
  },
  {
    id: 'capital',
    letter: 'E',
    title: 'Capital Management & Portfolio Planning',
    tag: 'Finvisely Capital',
    items: [
      'Personal & Corporate Wealth Advisory',
      'Portfolio Management Services & Asset Allocation Strategies',
      'Financial Planning, Risk Assessment & Investment Advisory',
    ],
    people: ['shashvat'],
  },
  {
    id: 'sap',
    letter: 'F',
    title: 'Enterprise Technology & SAP Advisory',
    items: [
      'SAP ERP Financial Module Integration & Optimization',
      'Process Automation & Financial Data Structuring',
      'Enterprise Systems Audit & Operations Support',
    ],
    people: ['shivraj'],
  },
];
