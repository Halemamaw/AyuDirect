export const DEMO_SCHEMA_VERSION = 1
export const STORAGE_KEY = 'ayudirect-demo-v1'
export const STARTING_BALANCE = 1250

export const beneficiary = {
  id: 'beneficiary-demo-maria',
  name: 'Maria Santos',
  citizenReference: 'EGOV-DEMO-1048',
  location: 'Barangay Pag-asa, Demo City',
  mobile: '09•• ••• ••48',
  identityState: 'Pre-enrolled demo eGovPH user',
  isDemo: true,
}

export const reviewer = {
  id: 'reviewer-demo-ana',
  name: 'Ana Reyes',
  position: 'Social Welfare Officer',
  office: 'Demo City Social Welfare Office',
  reference: 'CSWDO-DEMO-07',
  isDemo: true,
}

export const program = {
  id: 'program-calamity-cash-2026',
  assistanceEventId: 'CALAMITY-DEMO-2026-07',
  title: 'Calamity Cash Assistance',
  summary: 'Immediate financial assistance for eligible residents affected by the declared calamity.',
  issuer: 'Demo City Social Welfare Office',
  amount: 5000,
  currency: 'PHP',
  deadline: '2026-07-31T23:59:59+08:00',
  status: 'open',
  eligibility: [
    'Resident of Demo City affected by the declared calamity',
    'At least 18 years old with a demo eGovPH profile',
    'Only one claim for this assistance event',
  ],
  requirements: [
    'Confirmation of prefilled demo profile details',
    'Photo of a fictional supporting document',
    'Selfie for the simulated liveness demonstration',
  ],
}

export function makeSeedState() {
  return {
    schemaVersion: DEMO_SCHEMA_VERSION,
    hasEnteredDemo: false,
    activeRole: 'beneficiary',
    lastPathByRole: {
      beneficiary: '/beneficiary/home',
      admin: '/admin/dashboard',
    },
    beneficiary: { ...beneficiary },
    reviewer: { ...reviewer },
    programs: [{ ...program }],
    applications: [],
    wallet: {
      id: 'wallet-demo-maria',
      beneficiaryId: beneficiary.id,
      startingBalance: STARTING_BALANCE,
      transactions: [],
    },
    notifications: [],
    auditEvents: [],
    duplicateBlockedFor: null,
  }
}
