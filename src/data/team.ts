export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly expertise: string;
}

export const team: readonly TeamMember[] = [
  {
    id: 'kirtesh',
    name: 'Kirtesh Badhe',
    initials: 'KB',
    role: 'Tax Practitioner / Managing Partner',
    expertise: 'Goods & Services Tax (GST), Income Tax Filings, Business Advisory & Scrutiny Appeals',
  },
  {
    id: 'jivesh',
    name: 'CA Jivesh Borole',
    initials: 'JB',
    role: 'Chartered Accountant',
    expertise: 'Statutory Audit, Tax Audits, Direct Taxation, Corporate Accounts & Financial Compliance',
  },
  {
    id: 'shashvat',
    name: 'Shashvat Narkhede',
    initials: 'SN',
    role: 'Financial Planner & Portfolio Manager (Finvisely Capital)',
    expertise: 'Wealth Management, Investment Portfolio Structuring, Strategic Capital Advisory',
  },
  {
    id: 'atharv',
    name: 'Atharv Chavan',
    initials: 'AC',
    role: 'CS Intern',
    expertise: 'MCA & ROC Filings, Corporate Secretarial Documentation, Company Incorporation',
  },
  {
    id: 'shivraj',
    name: 'Shivraj Math',
    initials: 'SM',
    role: 'SAP Professional',
    expertise: 'Enterprise Resource Planning (ERP), Systems Integration, Financial Data Analytics',
  },
];
