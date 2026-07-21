export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDateTime(value) {
  if (!value) return 'Not yet recorded'
  return new Intl.DateTimeFormat('en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Manila',
  }).format(new Date(value))
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('en-PH', {
    dateStyle: 'long',
    timeZone: 'Asia/Manila',
  }).format(new Date(value))
}

export function statusLabel(status) {
  return ({
    draft: 'Draft', submitted: 'Submitted', under_review: 'Under review',
    needs_action: 'Needs action', rejected: 'Rejected', approved: 'Approved',
    disbursed: 'Disbursed', duplicate_blocked: 'Duplicate blocked',
  })[status] || status
}
