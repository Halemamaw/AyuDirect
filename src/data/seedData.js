export const SCHEMA_VERSION = 2
export const STORAGE_KEY = 'ayudirect-workspace-v2'
export const STARTING_BALANCE = 1250

export const beneficiary = {
  id: 'beneficiary-maria-santos',
  name: 'Maria Santos',
  citizenReference: 'EGOV-1048-AYU',
  location: 'Barangay Pag-asa, Bayani City',
  mobile: '09•• ••• ••48',
  identityState: 'eGovPH profile ready',
}

export const reviewer = {
  id: 'reviewer-ana-reyes',
  name: 'Ana Reyes',
  position: 'Social Welfare Officer',
  office: 'Bayani City Social Welfare Office',
  reference: 'CSWDO-07-AYU',
}

export const program = {
  id: 'program-calamity-cash-2026',
  assistanceEventId: 'CALAMITY-2026-07-BAYANI',
  title: 'Calamity Cash Assistance',
  summary: 'Immediate financial assistance for eligible residents affected by the declared calamity.',
  issuer: 'Bayani City Social Welfare Office',
  amount: 5000,
  currency: 'PHP',
  deadline: '2026-07-31T23:59:59+08:00',
  status: 'open',
  eligibility: [
    'Resident of Bayani City affected by the declared calamity',
    'At least 18 years old with an eGovPH profile',
    'Only one claim for this assistance event',
  ],
  requirements: [
    'Confirmation of prefilled profile details',
    'Photo of a supporting document',
    'Selfie for the liveness verification step',
  ],
}

export function makeSeedState() {
  return {
    schemaVersion: SCHEMA_VERSION,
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
      id: 'wallet-maria-santos',
      beneficiaryId: beneficiary.id,
      startingBalance: STARTING_BALANCE,
      transactions: [],
    },
    notifications: [],
    auditEvents: [],
    duplicateBlockedFor: null,
  }
}
