import { createStore } from 'zustand/vanilla'
import { beforeEach, describe, expect, it } from 'vitest'
import { createDemoState, selectWalletBalance, toPersistedState } from './useDemoStore'
import { duplicateKey } from '../utils/duplicateClaim'

let store

function submitReadyApplication() {
  const programId = store.getState().programs[0].id
  store.getState().startOrResumeApplication(programId)
  const applicationId = store.getState().applications[0].id
  store.getState().acceptConsent(applicationId)
  store.getState().confirmPersonalDetails(applicationId)
  store.getState().completeDocumentCapture(applicationId)
  store.getState().completeSelfieCapture(applicationId)
  store.getState().setVerificationResults(
    applicationId,
    { verified: true, provider: 'eVerify integration adapter' },
    { verified: true, provider: 'FaceLiveness integration adapter' },
  )
  expect(store.getState().submitApplication(applicationId)).toBe(true)
  return applicationId
}

beforeEach(() => {
  store = createStore(createDemoState)
})

describe('duplicate claim policy', () => {
  it('uses beneficiaryId plus assistanceEventId as the key', () => {
    expect(duplicateKey('beneficiary-1', 'event-1')).toBe('beneficiary-1:event-1')
  })

  it('blocks an active second attempt without creating another application', () => {
    const applicationId = submitReadyApplication()
    const programId = store.getState().programs[0].id
    store.getState().startOrResumeApplication(programId)
    expect(store.getState().applications).toHaveLength(1)
    expect(store.getState().duplicateBlockedFor).toBe(applicationId)
  })
})

describe('approval and wallet invariants', () => {
  it('creates exactly one ₱5,000 transaction and reaches ₱6,250', () => {
    const applicationId = submitReadyApplication()
    store.getState().startReview(applicationId)
    expect(store.getState().approveApplication(applicationId, 'Approved')).toBe(true)
    expect(store.getState().wallet.transactions).toHaveLength(1)
    expect(store.getState().wallet.transactions[0].amount).toBe(5000)
    expect(selectWalletBalance(store.getState())).toBe(6250)
    expect(store.getState().applications[0].status).toBe('disbursed')
  })

  it('does not double-credit when approval and disbursement are repeated', () => {
    const applicationId = submitReadyApplication()
    store.getState().approveApplication(applicationId)
    store.getState().approveApplication(applicationId)
    store.getState().disburseApplication(applicationId)
    expect(store.getState().wallet.transactions).toHaveLength(1)
    expect(store.getState().notifications.filter((item) => item.type === 'disbursement')).toHaveLength(1)
    expect(store.getState().auditEvents.filter((item) => item.action === 'wallet_disbursed')).toHaveLength(1)
  })

  it('creates no wallet credit when rejected', () => {
    const applicationId = submitReadyApplication()
    store.getState().startReview(applicationId)
    expect(store.getState().rejectApplication(applicationId, 'Not eligible')).toBe(true)
    expect(store.getState().wallet.transactions).toHaveLength(0)
    expect(selectWalletBalance(store.getState())).toBe(1250)
  })

  it('returns a correction to submitted without creating a wallet credit', () => {
    const applicationId = submitReadyApplication()
    store.getState().startReview(applicationId)
    expect(store.getState().requestCorrection(applicationId, 'Confirm the current address')).toBe(true)
    expect(store.getState().resubmitCorrection(applicationId)).toBe(true)
    expect(store.getState().applications[0].status).toBe('submitted')
    expect(store.getState().wallet.transactions).toHaveLength(0)
  })
})

describe('demo persistence state', () => {
  it('keeps role-specific route memory', () => {
    store.getState().rememberRoute('beneficiary', '/beneficiary/applications/application-AYU-001')
    store.getState().rememberRoute('admin', '/admin/audit')
    store.getState().setActiveRole('admin')
    expect(store.getState().lastPathByRole).toEqual({
      beneficiary: '/beneficiary/applications/application-AYU-001',
      admin: '/admin/audit',
    })
  })

  it('resets balance, applications, route history, and audit changes', () => {
    const applicationId = submitReadyApplication()
    store.getState().approveApplication(applicationId)
    store.getState().rememberRoute('admin', `/admin/applications/${applicationId}`)
    store.getState().resetDemo()
    expect(store.getState().applications).toHaveLength(0)
    expect(store.getState().auditEvents).toHaveLength(0)
    expect(store.getState().notifications).toHaveLength(0)
    expect(selectWalletBalance(store.getState())).toBe(1250)
    expect(store.getState().lastPathByRole.admin).toBe('/admin/dashboard')
  })

  it('stores capture completion only and contains no captured media data', () => {
    const applicationId = submitReadyApplication()
    store.setState((state) => ({ applications: state.applications.map((item) => item.id === applicationId ? {
      ...item,
      capturedDocumentImage: 'data:image/jpeg;base64,unsafe',
      selfieBlobUrl: 'blob:unsafe',
      mediaStream: { active: true },
    } : item) }))
    const serialized = JSON.stringify(toPersistedState(store.getState()))
    expect(serialized).toContain('documentCaptureComplete')
    expect(serialized).not.toMatch(/base64|blob:|data:image|mediaStream|previewUrl/i)
  })
})
