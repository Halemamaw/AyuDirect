import { statusLabel } from '../../utils/formatters'

const styles = {
  draft: 'bg-slate-100 text-slate-700',
  submitted: 'bg-amber-100 text-amber-800',
  under_review: 'bg-amber-100 text-amber-800',
  needs_action: 'bg-orange-100 text-orange-800',
  approved: 'bg-emerald-100 text-emerald-800',
  disbursed: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
  duplicate_blocked: 'bg-red-100 text-red-800',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${styles[status] || styles.draft}`}>
      {statusLabel(status)}
    </span>
  )
}
