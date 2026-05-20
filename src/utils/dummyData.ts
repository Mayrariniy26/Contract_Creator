import { Contract, EmployerProfile, AppSettings } from '../types';

// Multi-line premium SVG logo for default previewing
export const PREMIUM_LOGO_SVG = `data:image/svg+xml;utf8,` + encodeURIComponent(`
<svg width="240" height="60" viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="240" height="60" rx="8" fill="transparent" />
  <rect x="10" y="10" width="40" height="40" rx="8" fill="#131E33" />
  <path d="M22 22 L30 38 L38 22" stroke="#B48F57" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M18 26 L22 22 L26 26" stroke="#B48F57" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <text x="62" y="31" fill="#131E33" font-family="'Space Grotesk', 'Inter', sans-serif" font-weight="700" font-size="18" letter-spacing="-0.5">VECTRA CAPITAL</text>
  <text x="62" y="44" fill="#B48F57" font-family="'Inter', sans-serif" font-weight="600" font-size="9" letter-spacing="2">SWISS WEALTH &amp; TRUST</text>
</svg>
`);

// Mock signature for the Employer
export const SIGNATURE_EMPLOYER_SVG = `data:image/svg+xml;utf8,` + encodeURIComponent(`
<svg width="180" height="60" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 28 C 35 12, 45 42, 60 25 C 80 4, 98 48, 120 22 C 145 -1, 155 35, 172 15" stroke="#1E40AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <text x="12" y="52" fill="#7A746B" font-family="'Inter', sans-serif" font-size="9" font-style="italic">Dr. Beat Kaelin, Managing Partner</text>
</svg>
`);

// Mock signature for the Employee
export const SIGNATURE_EMPLOYEE_SVG = `data:image/svg+xml;utf8,` + encodeURIComponent(`
<svg width="180" height="60" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M15 32 C 30 18, 50 15, 62 28 C 75 42, 90 28, 115 15 C 130 5, 142 38, 165 24 M 105 10 L 125 45" stroke="#0F766E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
</svg>
`);

export const DEFAULT_LEGAL_TEXT = `Alle übrigen Punkte werden gemäss den Anstellungsbedingungen in ihrer jeweils aktuellen Fassung geregelt. Sie sind integrierender Bestandteil dieses Vertrags und werden als Anhang beigefügt. Durch die Unterzeichnung dieses Arbeitsvertrags erklärt der/die Arbeitnehmer/in sein/ihr ausdrückliches Einverständnis damit.
Darüber hinaus ist Schweizer Recht anwendbar.`;

export const DEFAULT_EMPLOYER: EmployerProfile = {
  companyName: 'Vectra Capital AG',
  contactPerson: 'Dr. Beat Kaelin',
  street: 'Bahnhofstrasse 45',
  zip: '8001',
  city: 'Zürich',
  roleText: 'Arbeitgeberin (Vectra Capital AG)',
  logo: PREMIUM_LOGO_SVG,
  signature: SIGNATURE_EMPLOYER_SVG
};

export const INITIAL_SETTINGS: AppSettings = {
  defaultEmployer: DEFAULT_EMPLOYER,
  defaultLegalText: DEFAULT_LEGAL_TEXT,
  templateTitle: 'Arbeitsvertrag'
};

export const INITIAL_CONTRACTS: Contract[] = [
  {
    id: 'contract-101',
    createdAt: '2026-03-01T08:30:00Z',
    status: 'Unterzeichnet',
    employer: { ...DEFAULT_EMPLOYER },
    employee: {
      name: 'Alice Müller',
      street: 'Lindenweg 14',
      zip: '8048',
      city: 'Zürich',
      roleText: 'Arbeitnehmerin',
      signature: SIGNATURE_EMPLOYEE_SVG
    },
    details: {
      title: 'Arbeitsvertrag',
      startDate: '2026-06-01',
      durationType: 'unbefristet',
      probationPeriod: '3',
      noticePeriod: '3 Monate',
      workLocation: 'Zürich & Home Office',
      jobRole: 'Senior Software Architect',
      workPercentage: '100',
      weeklyHours: '42',
      salaryCurrency: 'CHF',
      salaryAmount: '9\'500',
      salaryPaymentDate: '25.',
      place: 'Zürich',
      contractDate: '2026-03-01'
    }
  },
  {
    id: 'contract-102',
    createdAt: '2026-04-12T11:45:00Z',
    status: 'Aktiv',
    employer: { ...DEFAULT_EMPLOYER },
    employee: {
      name: 'Beat Meier',
      street: 'Weissensteinstrasse 45',
      zip: '3007',
      city: 'Bern',
      roleText: 'Arbeitnehmer',
      signature: SIGNATURE_EMPLOYEE_SVG
    },
    details: {
      title: 'Arbeitsvertrag',
      startDate: '2026-05-01',
      durationType: 'unbefristet',
      probationPeriod: '3',
      noticePeriod: '3 Monate',
      workLocation: 'Bern',
      jobRole: 'Lead Marketing Director',
      workPercentage: '80',
      weeklyHours: '33.6',
      salaryCurrency: 'CHF',
      salaryAmount: '8\'200',
      salaryPaymentDate: '25.',
      place: 'Zürich',
      contractDate: '2026-04-10'
    }
  },
  {
    id: 'contract-103',
    createdAt: '2026-05-15T14:20:00Z',
    status: 'Entwurf',
    employer: { ...DEFAULT_EMPLOYER },
    employee: {
      name: 'Chantal Dubois',
      street: 'Rue du Rhône 12',
      zip: '1204',
      city: 'Genf',
      roleText: 'Arbeitnehmerin',
      signature: ''
    },
    details: {
      title: 'Anstellungsvertrag',
      startDate: '2026-08-01',
      durationType: 'befristet',
      endDate: '2027-07-31',
      probationPeriod: '1',
      noticePeriod: '1 Monat',
      workLocation: 'Genf Branch',
      jobRole: 'Human Resources Advisor',
      workPercentage: '100',
      weeklyHours: '42',
      salaryCurrency: 'CHF',
      salaryAmount: '7\'800',
      salaryPaymentDate: '26.',
      place: 'Genf',
      contractDate: '2026-05-14'
    }
  },
  {
    id: 'contract-104',
    createdAt: '2025-11-20T09:00:00Z',
    status: 'Archiviert',
    employer: { ...DEFAULT_EMPLOYER },
    employee: {
      name: 'Daniel Schmid',
      street: 'Kyburgstrasse 8',
      zip: '8400',
      city: 'Winterthur',
      roleText: 'Arbeitnehmer',
      signature: SIGNATURE_EMPLOYEE_SVG
    },
    details: {
      title: 'Arbeitsvertrag',
      startDate: '2026-01-01',
      durationType: 'unbefristet',
      probationPeriod: '3',
      noticePeriod: '3 Monate',
      workLocation: 'Zürich',
      jobRole: 'Visual & UX Designer',
      workPercentage: '60',
      weeklyHours: '25.2',
      salaryCurrency: 'CHF',
      salaryAmount: '5\'400',
      salaryPaymentDate: '25.',
      place: 'Zürich',
      contractDate: '2025-11-20'
    }
  }
];
