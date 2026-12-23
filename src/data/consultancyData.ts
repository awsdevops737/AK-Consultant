export type ServiceCategoryId = 'property' | 'tax' | 'certificates' | 'advisory';

export type ChecklistKey =
  | 'deeds'
  | 'rental'
  | 'ghmc'
  | 'marriage'
  | 'gst'
  | 'licences'
  | 'msme'
  | 'certificates'
  | 'affidavit'
  | 'loans';

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  enquireValue: string;
  checklistKey: ChecklistKey;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  icon: 'gavel' | 'receipt' | 'badge' | 'landmark';
  services: ServiceCardItem[];
}

export interface ChecklistDefinition {
  key: ChecklistKey;
  title: string;
  serviceValue: string;
  items: string[];
}

export interface ServiceOption {
  value: string;
  label: string;
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    value: 'Sale Deed / Gift Deed / Release Deed',
    label: 'Property: Sale Deed / Gift Deed / Release Deed',
  },
  {
    value: 'Leave & Licence / Rental Agreement',
    label: 'Property: Leave & Licence / Rental Agreement',
  },
  {
    value: 'Marriage Registration',
    label: 'Property & Legal: Marriage Registration',
  },
  {
    value: 'Building Permission & GHMC Mutation',
    label: 'Permissions: Building Permission & GHMC Mutation',
  },
  {
    value: 'GST Registration & Returns',
    label: 'Tax & Business: GST Registration & Returns',
  },
  {
    value: 'FSSAI / Labour / Trade Licence',
    label: 'Tax & Business: FSSAI / Labour / Trade Licence',
  },
  {
    value: 'MSME / Udyam / RERA Registration',
    label: 'Tax & Business: MSME / Udyam / RERA',
  },
  {
    value: 'Birth / Death / Caste / Income Certificate',
    label: 'Certificates: Birth, Death, Caste & Income',
  },
  {
    value: 'Affidavit / Notary / RTI / Attestation',
    label: 'Certificates: Affidavit, Notary & RTI',
  },
  {
    value: 'Documentation Advisory & Loan Support',
    label: 'Advisory & Loans: Mortgage / Loan Paperwork',
  },
  { value: 'Other Service', label: 'Other service (named in your note)' },
];

export const FOLLOW_UP_OPTIONS: string[] = [
  'Callback during office hours (9 AM – 7 PM)',
  'Visit Tar Bund office in person',
  'Email response (wahedma560@gmail.com)',
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'property',
    label: 'Property & Legal Docs',
    icon: 'gavel',
    services: [
      {
        id: 'sale-gift-deeds',
        title: 'Sale, Gift, Release & Partition Deeds',
        description:
          'Drafting, MODT, Lease/Will deeds, Trust & Firm/Society registration, and Sub-Registrar filing.',
        enquireValue: 'Sale Deed / Gift Deed / Release Deed',
        checklistKey: 'deeds',
      },
      {
        id: 'rental-agreements',
        title: 'Leave & Licence / Rental Agreements',
        description:
          'Residential and commercial rental drafting, stamp paper execution, and tenant verification support.',
        enquireValue: 'Leave & Licence / Rental Agreement',
        checklistKey: 'rental',
      },
      {
        id: 'building-ghmc',
        title: 'Building Permission & GHMC Mutation',
        description:
          'GHMC mutation, Cantonment assessment, layout & planning permissions, and legal opinions.',
        enquireValue: 'Building Permission & GHMC Mutation',
        checklistKey: 'ghmc',
      },
      {
        id: 'marriage-registration',
        title: 'Marriage Registration',
        description:
          'Complete slot filing, witness documentation, and certificate coordination at the Sub-Registrar office.',
        enquireValue: 'Marriage Registration',
        checklistKey: 'marriage',
      },
    ],
  },
  {
    id: 'tax',
    label: 'Tax & Business Registrations',
    icon: 'receipt',
    services: [
      {
        id: 'gst-registration',
        title: 'GST Registration & Returns',
        description:
          'New GSTIN registration, monthly/quarterly return filings, TDS returns, and PAN/TAN services.',
        enquireValue: 'GST Registration & Returns',
        checklistKey: 'gst',
      },
      {
        id: 'fssai-trade',
        title: 'FSSAI, Labour & Trade Licences',
        description:
          'GHMC trade licence, food safety (FSSAI), Telangana labour registration, and hostel licences.',
        enquireValue: 'FSSAI / Labour / Trade Licence',
        checklistKey: 'licences',
      },
      {
        id: 'msme-udyam',
        title: 'MSME / Udyam & Company Incorporation',
        description:
          'Udyam registration for small businesses, partnership firm deeds, and company incorporation filings.',
        enquireValue: 'MSME / Udyam / RERA Registration',
        checklistKey: 'msme',
      },
      {
        id: 'rera-ghmc-tax',
        title: 'RERA Registration & GHMC Tax',
        description:
          'Telangana RERA project/agent registration and GHMC property tax assessment support.',
        enquireValue: 'MSME / Udyam / RERA Registration',
        checklistKey: 'ghmc',
      },
    ],
  },
  {
    id: 'certificates',
    label: 'Certificates & IDs',
    icon: 'badge',
    services: [
      {
        id: 'birth-death-caste',
        title: 'Birth, Death, Caste & Income Certificates',
        description:
          'Application filing for Birth/Death, Income, Caste, EWS/EBC, Legal Heirs, and Shadi Mubarak / Kalyan Lakshmi.',
        enquireValue: 'Birth / Death / Caste / Income Certificate',
        checklistKey: 'certificates',
      },
      {
        id: 'affidavits-notary',
        title: 'Affidavits, Notary, RTI & Translations',
        description:
          'Name corrections, attestation, RTI applications, Aadhaar/PAN assistance, and all-language translations.',
        enquireValue: 'Affidavit / Notary / RTI / Attestation',
        checklistKey: 'affidavit',
      },
    ],
  },
  {
    id: 'advisory',
    label: 'Advisory & Loans',
    icon: 'landmark',
    services: [
      {
        id: 'loan-mortgage',
        title: 'Loan & Mortgage Documentation',
        description:
          'EC/CC retrieval, MODT paperwork, and property file preparation for bank housing or mortgage loans.',
        enquireValue: 'Documentation Advisory & Loan Support',
        checklistKey: 'loans',
      },
      {
        id: 'general-advisory',
        title: 'General Documentation Advisory',
        description:
          'Pre-purchase link-deed review, stamp duty estimation, and direct scope confirmation before filing.',
        enquireValue: 'Documentation Advisory & Loan Support',
        checklistKey: 'deeds',
      },
    ],
  },
];

export const CHECKLISTS: Record<ChecklistKey, ChecklistDefinition> = {
  deeds: {
    key: 'deeds',
    title: 'Sale & Gift Deed Checklist',
    serviceValue: 'Sale Deed / Gift Deed / Release Deed',
    items: [
      'Original link documents & previous sale deed',
      'Aadhaar & PAN cards of buyer, seller & 2 witnesses',
      'Latest Encumbrance Certificate (EC) & tax receipt',
      '2 passport-size photos of each party',
    ],
  },
  rental: {
    key: 'rental',
    title: 'Rental / Leave & Licence Checklist',
    serviceValue: 'Leave & Licence / Rental Agreement',
    items: [
      'Aadhaar & PAN of landlord and tenant',
      'Property address & monthly rent / deposit terms',
      '2 witness IDs (if registering at Sub-Registrar)',
      'Utility bill or ownership proof',
    ],
  },
  ghmc: {
    key: 'ghmc',
    title: 'GHMC / Building Permission Checklist',
    serviceValue: 'Building Permission & GHMC Mutation',
    items: [
      'Registered sale deed & link documents',
      'Latest GHMC property tax receipt',
      'Site plan / layout drawing & Cantonment NOC (if applicable)',
      'Owner Aadhaar & PAN copy',
    ],
  },
  marriage: {
    key: 'marriage',
    title: 'Marriage Registration Checklist',
    serviceValue: 'Marriage Registration',
    items: [
      'Aadhaar, PAN & age proof (SSC/Passport) of bride and groom',
      'Marriage invitation card & 2 ceremony photos',
      '3 witnesses with Aadhaar & PAN cards',
      '4 passport-size photos each',
    ],
  },
  gst: {
    key: 'gst',
    title: 'GST & Tax Registration Checklist',
    serviceValue: 'GST Registration & Returns',
    items: [
      'PAN & Aadhaar of proprietor / partners / directors',
      'Business address proof (rental agreement / electricity bill)',
      'Bank account cancelled cheque or statement',
      'Passport-size photo & active mobile/email',
    ],
  },
  licences: {
    key: 'licences',
    title: 'FSSAI / Labour / Trade Licence Checklist',
    serviceValue: 'FSSAI / Labour / Trade Licence',
    items: [
      'Applicant Aadhaar, PAN & passport photo',
      'Shop rental agreement or ownership deed',
      'GHMC property tax receipt',
      'Business activity details & employee count',
    ],
  },
  msme: {
    key: 'msme',
    title: 'MSME / Udyam & Incorporation Checklist',
    serviceValue: 'MSME / Udyam / RERA Registration',
    items: [
      'Aadhaar linked with active mobile number',
      'PAN card & bank account details',
      'Business commencement date & NIC activity code',
      'Partnership deed / MOA (if applicable)',
    ],
  },
  certificates: {
    key: 'certificates',
    title: 'Certificates & IDs Checklist',
    serviceValue: 'Birth / Death / Caste / Income Certificate',
    items: [
      'Aadhaar card & ration / address proof',
      'Hospital discharge slip (for Birth) or medical record (for Death)',
      'Self-declaration / affidavit for Income, Caste, or EWS',
      'Parent IDs & school bonafide (if student)',
    ],
  },
  affidavit: {
    key: 'affidavit',
    title: 'Affidavit, Notary & RTI Checklist',
    serviceValue: 'Affidavit / Notary / RTI / Attestation',
    items: [
      'Original ID proof (Aadhaar / PAN / Passport)',
      'Supporting document for name correction or attestation',
      'Draft details or public authority address (for RTI)',
      'Passport photo (if required on stamp paper)',
    ],
  },
  loans: {
    key: 'loans',
    title: 'Loan & Mortgage Paperwork Checklist',
    serviceValue: 'Documentation Advisory & Loan Support',
    items: [
      'Sanction letter / bank legal checklist',
      'Complete chain of title deeds & EC (13–30 years)',
      'Latest property tax & GHMC mutation copy',
      'Borrower Aadhaar, PAN & income proofs',
    ],
  },
};

export const OFFICE_INFO = {
  name: 'AK Consultancy & Documentation',
  footerName: 'AK Consultancy and Documentation',
  established: '2017',
  proprietor: 'Mr. Wahed',
  jurisdiction: 'Total Telangana',
  addressShort:
    'Opposite Sub Registration Office, Center Point, Tar Bund, Hyderabad – 500009',
  addressFull:
    'Shop No 1/c, Opposite Sub Registration Office, Center Point, Tar Bund, Hyderabad – 500009',
  hours: '9:00 AM – 7:00 PM',
  primaryPhone: '+91 90107 42685',
  primaryPhoneHref: 'tel:+919010742685',
  email: 'wahedma560@gmail.com',
  emailHref: 'mailto:wahedma560@gmail.com',
};
