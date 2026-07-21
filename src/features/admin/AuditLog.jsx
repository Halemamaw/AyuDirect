import { ScrollText, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'
import { formatDateTime } from '../../utils/formatters'

export default function AuditLog() {
  const events = useDemoStore((state) => state.auditEvents)
  return (
    <section className="page-pad">
      <p className="eyebrow">Transparent record</p>
      <h1 className="mt-1 text-2xl font-extrabold">Reviewer audit trail</h1>
      <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4"><p className="flex items-center gap-2 font-bold text-blue-950"><ShieldCheck size={19} /> eGovChain audit receipt</p><p className="mt-2 text-sm leading-relaxed text-blue-900">Stable system references provide a transparent decision trail for eVerify, FaceLiveness, COMPASS, reviewer approval, and eGov Wallet disbursement activity.</p></div>
      {events.length === 0 ? (
        <div className="card mt-6 py-9 text-center"><ScrollText className="mx-auto text-slate-300" size={38} /><p className="mt-3 font-bold">No events recorded</p><p className="mt-1 text-sm text-slate-500">Start a beneficiary application to create the first eGovChain audit event.</p></div>
      ) : <ol className="mt-6 space-y-3">{[...events].reverse().map((event) => (
        <li key={event.id} className="card"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-bold capitalize">{event.action.replaceAll('_', ' ')}</p><p className="mt-1 text-xs text-slate-500">{event.actorType} · {event.actorName}</p></div><span className="rounded bg-blue-50 px-1.5 py-1 text-[10px] font-bold uppercase text-civic-600">eGovChain record</span></div><p className="mt-3 text-xs text-slate-500">{formatDateTime(event.createdAt)}</p><p className="mt-2 break-all rounded-lg bg-slate-50 p-2 font-mono text-[10px] text-slate-600">{event.reference}</p><Link to={`/admin/applications/${event.applicationId}`} className="mt-2 inline-flex min-h-9 items-center text-xs font-bold text-civic-600">View API review</Link></li>
      ))}</ol>}
    </section>
  )
}
