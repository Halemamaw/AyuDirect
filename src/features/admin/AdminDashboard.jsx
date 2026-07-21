import { ArrowRight, CheckCircle2, Clock3, Inbox, ShieldCheck, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../../components/ui/StatusBadge'
import IntegrationBadges from '../../components/ui/IntegrationBadges'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency, formatDateTime } from '../../utils/formatters'

export default function AdminDashboard() {
  const reviewer = useDemoStore((state) => state.reviewer)
  const applications = useDemoStore((state) => state.applications)
  const programs = useDemoStore((state) => state.programs)
  const counts = {
    pending: applications.filter((item) => ['submitted', 'under_review'].includes(item.status)).length,
    rejected: applications.filter((item) => ['rejected', 'needs_action'].includes(item.status)).length,
    approved: applications.filter((item) => item.status === 'approved').length,
    disbursed: applications.filter((item) => item.status === 'disbursed').length,
  }
  const reviewable = applications.filter((item) => ['submitted', 'under_review'].includes(item.status))
  return (
    <section className="page-pad">
      <p className="eyebrow">Authorized reviewer</p>
      <h1 className="mt-1 text-2xl font-extrabold">Review queue</h1>
      <div className="mt-3 flex items-center gap-3 rounded-2xl bg-civic-700 p-4 text-white">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15"><ShieldCheck size={23} /></span>
        <div><p className="font-bold">{reviewer.name}</p><p className="text-xs text-blue-100">{reviewer.position} · {reviewer.reference}</p></div>
      </div>
      <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-civic-700">Review service checks</p>
        <IntegrationBadges className="mt-3" />
        <p className="mt-3 text-xs leading-relaxed text-blue-900">Queue decisions use eVerify identity results, FaceLiveness confirmation, COMPASS duplicate screening, and eGovChain audit references.</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="card"><Clock3 className="text-amber-600" size={20} /><p className="mt-3 text-2xl font-extrabold">{counts.pending}</p><p className="text-xs font-semibold text-slate-500">Pending review</p></div>
        <div className="card"><XCircle className="text-red-600" size={20} /><p className="mt-3 text-2xl font-extrabold">{counts.rejected}</p><p className="text-xs font-semibold text-slate-500">Rejected</p></div>
        <div className="card"><CheckCircle2 className="text-blue-600" size={20} /><p className="mt-3 text-2xl font-extrabold">{counts.approved}</p><p className="text-xs font-semibold text-slate-500">Approved</p></div>
        <div className="card"><CheckCircle2 className="text-emerald-600" size={20} /><p className="mt-3 text-2xl font-extrabold">{counts.disbursed}</p><p className="text-xs font-semibold text-slate-500">Disbursed</p></div>
      </div>

      <div className="mt-7 flex items-center justify-between"><h2 className="font-extrabold">Pending applications</h2><span className="text-xs font-semibold text-slate-500">COMPASS queue</span></div>
      {reviewable.length === 0 ? (
        <div className="card mt-4 py-8 text-center"><Inbox className="mx-auto text-slate-300" size={38} /><p className="mt-3 font-bold">No applications waiting</p><p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-slate-500">New beneficiary submissions appear here after eVerify, FaceLiveness, and COMPASS checks complete.</p></div>
      ) : <div className="mt-4 space-y-3">{reviewable.map((application) => {
        const program = programs.find((item) => item.id === application.programId)
        return <Link key={application.id} to={`/admin/applications/${application.id}`} className="card block transition hover:border-blue-300"><div className="flex items-start justify-between gap-3"><div><p className="font-bold">Maria Santos</p><p className="mt-0.5 text-sm text-slate-600">{program?.title}</p><p className="mt-1 text-xs font-semibold text-civic-700">eVerify · FaceLiveness · COMPASS</p></div><StatusBadge status={application.status} /></div><div className="mt-4 flex items-end justify-between gap-3"><div><p className="font-extrabold text-civic-700">{formatCurrency(program?.amount || 0)}</p><p className="text-xs text-slate-500">eGovChain submitted {formatDateTime(application.submittedAt)}</p></div><span className="flex items-center gap-1 text-sm font-bold text-civic-600">Review APIs <ArrowRight size={16} /></span></div></Link>
      })}</div>}

      {applications.some((item) => item.status === 'disbursed') && <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"><strong>Decision complete.</strong> eGovChain audit, eGov Wallet credit, and notification events were recorded once.</div>}
    </section>
  )
}
