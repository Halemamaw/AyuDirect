import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { SCHEMA_VERSION, makeSeedState, STORAGE_KEY } from '../data/seedData'
import { duplicateKey, duplicateBlockingStatuses, findExistingClaim } from '../utils/duplicateClaim'
import { makeDemoReference } from '../utils/demoReference'

const now = () => new Date().toISOString()
const eventId = (action, applicationId) => `${action}-${applicationId}`

function appendUnique(list, item) {
  return list.some((entry) => entry.id === item.id) ? list : [...list, item]
}

function audit(applicationId, action, actorType, actorName, createdAt = now()) {
  return {
    id: eventId(action, applicationId),
    applicationId,
    action,
    actorType,
    actorName,
    createdAt,
    reference: makeDemoReference(applicationId, action),
    isSimulated: true,
  }
}

export const createDemoState = (set, get) => ({
  ...makeSeedState(),
  enterDemo: () => set({ hasEnteredDemo: true }),
  setActiveRole: (role) => set({ activeRole: role }),
  rememberRoute: (role, pathname) => set((state) => ({
    lastPathByRole: { ...state.lastPathByRole, [role]: pathname },
  })),
  clearDuplicateBlock: () => set({ duplicateBlockedFor: null }),
  startOrResumeApplication: (programId) => {
    const state = get()
    const selectedProgram = state.programs.find((item) => item.id === programId)
    if (!selectedProgram) return
    const existing = findExistingClaim(
      state.applications,
      state.beneficiary.id,
      selectedProgram.assistanceEventId,
    )
    if (existing) {
      if (existing.status === 'draft') {
        set({ duplicateBlockedFor: null })
      } else if (duplicateBlockingStatuses.has(existing.status)) {
        set({ duplicateBlockedFor: existing.id })
      }
      return
    }
    const createdAt = now()
    const application = {
      id: 'application-AYU-001',
      beneficiaryId: state.beneficiary.id,
      programId: selectedProgram.id,
      assistanceEventId: selectedProgram.assistanceEventId,
      status: 'draft',
      consentAccepted: false,
      personalDetailsConfirmed: false,
      documentCaptureComplete: false,
      selfieCaptureComplete: false,
      identityVerification: { status: 'not_started', provider: 'eVerify integration adapter', isSimulated: true },
      livenessVerification: { status: 'not_started', provider: 'FaceLiveness integration adapter', isSimulated: true },
      duplicateCheck: {
        status: 'clear',
        key: duplicateKey(state.beneficiary.id, selectedProgram.assistanceEventId),
        provider: 'COMPASS integration adapter',
        isSimulated: true,
      },
      createdAt,
      submittedAt: null,
      reviewedAt: null,
      approvedAt: null,
      disbursedAt: null,
      reviewerId: null,
      reviewerNote: '',
    }
    set((current) => ({
      applications: [...current.applications, application],
      duplicateBlockedFor: null,
      auditEvents: appendUnique(current.auditEvents, audit(application.id, 'application_started', 'beneficiary', state.beneficiary.name, createdAt)),
    }))
  },
  updateApplication: (applicationId, patch) => set((state) => ({
    applications: state.applications.map((application) => (
      application.id === applicationId ? { ...application, ...patch } : application
    )),
  })),
  acceptConsent: (applicationId) => get().updateApplication(applicationId, { consentAccepted: true }),
  confirmPersonalDetails: (applicationId) => get().updateApplication(applicationId, { personalDetailsConfirmed: true }),
  completeDocumentCapture: (applicationId) => get().updateApplication(applicationId, { documentCaptureComplete: true }),
  completeSelfieCapture: (applicationId) => get().updateApplication(applicationId, { selfieCaptureComplete: true }),
  setVerificationResults: (applicationId, identity, liveness) => get().updateApplication(applicationId, {
    identityVerification: {
      status: identity.verified ? 'verified' : 'failed',
      provider: identity.provider,
      isSimulated: true,
    },
    livenessVerification: {
      status: liveness.verified ? 'verified' : 'failed',
      provider: liveness.provider,
      isSimulated: true,
    },
  }),
  submitApplication: (applicationId) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || application.status !== 'draft') return false
    const ready = application.consentAccepted
      && application.personalDetailsConfirmed
      && application.documentCaptureComplete
      && application.selfieCaptureComplete
      && application.identityVerification.status === 'verified'
      && application.livenessVerification.status === 'verified'
    if (!ready) return false
    const submittedAt = now()
    const notification = {
      id: eventId('notification-submitted', applicationId),
      beneficiaryId: application.beneficiaryId,
      type: 'submission',
      title: 'Application submitted',
      message: 'Your 4Ps financial assistance application was submitted for review.',
      read: false,
      createdAt: submittedAt,
      applicationId,
    }
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? { ...item, status: 'submitted', submittedAt } : item),
      notifications: appendUnique(current.notifications, notification),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'application_submitted', 'beneficiary', state.beneficiary.name, submittedAt)),
    }))
    return true
  },
  startReview: (applicationId) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || application.status !== 'submitted') return
    const reviewedAt = now()
    const notification = {
      id: eventId('notification-under-review', applicationId),
      beneficiaryId: application.beneficiaryId,
      type: 'review',
      title: 'Application under review',
      message: 'A social welfare officer opened your application.',
      read: false,
      createdAt: reviewedAt,
      applicationId,
    }
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? { ...item, status: 'under_review', reviewedAt } : item),
      notifications: appendUnique(current.notifications, notification),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'review_started', 'reviewer', state.reviewer.name, reviewedAt)),
    }))
  },
  approveApplication: (applicationId, note = '') => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || ['approved', 'disbursed'].includes(application.status)) return false
    if (!['submitted', 'under_review'].includes(application.status)) return false
    const approvedAt = now()
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? {
        ...item, status: 'approved', approvedAt, reviewerId: state.reviewer.id, reviewerNote: note,
      } : item),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'application_approved', 'reviewer', state.reviewer.name, approvedAt)),
    }))
    get().disburseApplication(applicationId)
    return true
  },
  disburseApplication: (applicationId) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || !['approved', 'disbursed'].includes(application.status)) return false
    const alreadyCredited = state.wallet.transactions.some((transaction) => transaction.applicationId === applicationId)
    if (alreadyCredited) return false
    const selectedProgram = state.programs.find((item) => item.id === application.programId)
    const disbursedAt = now()
    const reference = makeDemoReference(applicationId, 'wallet_disbursed')
    const transaction = {
      id: 'wallet-transaction-AYU-001',
      walletId: state.wallet.id,
      applicationId,
      type: 'government_aid_credit',
      amount: selectedProgram.amount,
      currency: selectedProgram.currency,
      title: selectedProgram.title,
      issuer: selectedProgram.issuer,
      status: 'completed',
      createdAt: disbursedAt,
      auditReference: reference,
    }
    const notification = {
      id: eventId('notification-disbursed', applicationId),
      beneficiaryId: application.beneficiaryId,
      type: 'disbursement',
      title: 'Your cash assistance has been disbursed',
      message: '₱5,000.00 was added to your eGov Wallet.',
      read: false,
      createdAt: disbursedAt,
      applicationId,
    }
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? { ...item, status: 'disbursed', disbursedAt } : item),
      wallet: { ...current.wallet, transactions: appendUnique(current.wallet.transactions, transaction) },
      notifications: appendUnique(current.notifications, notification),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'wallet_disbursed', 'system', 'AyuDirect wallet adapter', disbursedAt)),
    }))
    return true
  },
  requestCorrection: (applicationId, note) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || !['submitted', 'under_review'].includes(application.status)) return false
    const createdAt = now()
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? { ...item, status: 'needs_action', reviewerId: state.reviewer.id, reviewerNote: note } : item),
      notifications: appendUnique(current.notifications, { id: eventId('notification-correction', applicationId), beneficiaryId: application.beneficiaryId, type: 'correction', title: 'Correction requested', message: note || 'Please review your application.', read: false, createdAt, applicationId }),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'correction_requested', 'reviewer', state.reviewer.name, createdAt)),
    }))
    return true
  },
  resubmitCorrection: (applicationId) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || application.status !== 'needs_action') return false
    const submittedAt = now()
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? {
        ...item,
        status: 'submitted',
        submittedAt,
        reviewedAt: null,
      } : item),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'correction_submitted', 'beneficiary', state.beneficiary.name, submittedAt)),
      notifications: appendUnique(current.notifications, {
        id: eventId('notification-correction-submitted', applicationId),
        beneficiaryId: application.beneficiaryId,
        type: 'submission',
        title: 'Correction submitted',
        message: 'Your corrected application returned to the review queue.',
        read: false,
        createdAt: submittedAt,
        applicationId,
      }),
    }))
    return true
  },
  rejectApplication: (applicationId, note) => {
    const state = get()
    const application = state.applications.find((item) => item.id === applicationId)
    if (!application || !['submitted', 'under_review'].includes(application.status)) return false
    const createdAt = now()
    set((current) => ({
      applications: current.applications.map((item) => item.id === applicationId ? { ...item, status: 'rejected', reviewerId: state.reviewer.id, reviewerNote: note } : item),
      notifications: appendUnique(current.notifications, { id: eventId('notification-rejected', applicationId), beneficiaryId: application.beneficiaryId, type: 'rejection', title: 'Application not approved', message: note || 'The application was not approved.', read: false, createdAt, applicationId }),
      auditEvents: appendUnique(current.auditEvents, audit(applicationId, 'application_rejected', 'reviewer', state.reviewer.name, createdAt)),
    }))
    return true
  },
  markNotificationRead: (notificationId) => set((state) => ({
    notifications: state.notifications.map((item) => item.id === notificationId ? { ...item, read: true } : item),
  })),
  resetDemo: () => set(makeSeedState()),
})

const safeStorage = createJSONStorage(() => localStorage)

export function toPersistedState(state) {
  return {
    schemaVersion: state.schemaVersion,
    hasEnteredDemo: state.hasEnteredDemo,
    activeRole: state.activeRole,
    lastPathByRole: state.lastPathByRole,
    beneficiary: state.beneficiary,
    reviewer: state.reviewer,
    programs: state.programs,
    applications: state.applications.map((application) => ({
      id: application.id,
      beneficiaryId: application.beneficiaryId,
      programId: application.programId,
      assistanceEventId: application.assistanceEventId,
      status: application.status,
      consentAccepted: application.consentAccepted,
      personalDetailsConfirmed: application.personalDetailsConfirmed,
      documentCaptureComplete: application.documentCaptureComplete,
      selfieCaptureComplete: application.selfieCaptureComplete,
      identityVerification: application.identityVerification,
      livenessVerification: application.livenessVerification,
      duplicateCheck: application.duplicateCheck,
      createdAt: application.createdAt,
      submittedAt: application.submittedAt,
      reviewedAt: application.reviewedAt,
      approvedAt: application.approvedAt,
      disbursedAt: application.disbursedAt,
      reviewerId: application.reviewerId,
      reviewerNote: application.reviewerNote,
    })),
    wallet: state.wallet,
    notifications: state.notifications,
    auditEvents: state.auditEvents,
    duplicateBlockedFor: state.duplicateBlockedFor,
  }
}

export const useDemoStore = create(persist(createDemoState, {
  name: STORAGE_KEY,
  version: SCHEMA_VERSION,
  storage: safeStorage,
  migrate: () => makeSeedState(),
  partialize: toPersistedState,
}))

export const selectWalletBalance = (state) => state.wallet.startingBalance
  + state.wallet.transactions
    .filter((transaction) => transaction.status === 'completed')
    .reduce((sum, transaction) => sum + transaction.amount, 0)
