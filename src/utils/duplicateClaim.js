export function duplicateKey(beneficiaryId, assistanceEventId) {
  return `${beneficiaryId}:${assistanceEventId}`
}

export const duplicateBlockingStatuses = new Set([
  'submitted', 'under_review', 'needs_action', 'approved', 'disbursed', 'rejected',
])

export function findExistingClaim(applications, beneficiaryId, assistanceEventId) {
  return applications.find((application) => (
    application.beneficiaryId === beneficiaryId
    && application.assistanceEventId === assistanceEventId
  ))
}
