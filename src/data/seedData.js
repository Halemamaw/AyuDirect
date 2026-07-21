export const SCHEMA_VERSION = 3
export const STORAGE_KEY = 'ayudirect-workspace-v3'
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
  id: 'program-4ps-financial-2026',
  assistanceEventId: '4PS-PAYOUT-2026-07-BAYANI',
  title: '4Ps Financial Assistance',
  summary: 'Immediate financial assistance for active 4Ps members, with each decision and disbursement recorded for transparency.',
  issuer: 'Bayani City Social Welfare Office',
  amount: 5000,
  currency: 'PHP',
  deadline: '2026-07-31T23:59:59+08:00',
  status: 'open',
  eligibility: [
    'Active member of a registered 4Ps household',
    'Verified beneficiary profile linked to eGovPH',
    'Only one claim for this payout cycle',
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
