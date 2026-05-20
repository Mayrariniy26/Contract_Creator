export interface EmployerProfile {
  companyName: string;
  contactPerson: string;
  street: string;
  zip: string;
  city: string;
  roleText: string;
  logo: string; // Base64 or standard asset url
  signature: string; // Base64 or standard asset url
}

export interface EmployeeProfile {
  name: string;
  street: string;
  zip: string;
  city: string;
  roleText: string;
  signature: string; // Base64
}

export interface ContractDetails {
  title: string;
  startDate: string;
  durationType: 'unbefristet' | 'befristet';
  endDate?: string;
  probationPeriod: string; // in months
  noticePeriod: string; // e.g. "3 Monate" or custom text
  workLocation: string;
  jobRole: string;
  workPercentage: string; // e.g. "100"
  weeklyHours: string; // e.g. "42"
  salaryCurrency: string; // e.g. "CHF"
  salaryAmount: string; // e.g. "8'500"
  salaryPaymentDate: string; // e.g. "25."
  place: string;
  contractDate: string;
}

export interface Contract {
  id: string;
  employer: EmployerProfile;
  employee: EmployeeProfile;
  details: ContractDetails;
  legalTextOverride?: string;
  status: 'Entwurf' | 'Aktiv' | 'Unterzeichnet' | 'Archiviert';
  createdAt: string;
}

export interface AppSettings {
  defaultEmployer: EmployerProfile;
  defaultLegalText: string;
  templateTitle: string;
}
