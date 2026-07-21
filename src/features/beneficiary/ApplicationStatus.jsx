import { ArrowLeft, Check, Circle, Landmark, ReceiptText } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../../components/ui/StatusBadge'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency, formatDateTime } from '../../utils/formatters'

const timelineItems = [
  { field: 'submittedAt', title: 'Application submitted', detail: 'Sent to the demo social welfare queue.' },
  { field: 'reviewedAt', title: 'Review started', detail: 'Opened by an authorized demo reviewer.' },
  { field: 'approvedAt', title: 'Application approved', detail: 'Decision recorded before disbursement.' },
  { field: 'disbursedAt', title: 'Wallet disbursement', detail: 'Simulated credit added to the Demo eGov Wallet.' },
]

export default function ApplicationStatus() {
  const { applicationId } = useParams()
  const application = useDemoStore((state) => state.applications.find((item) => item.id === applicationId))
  const program = useDemoStore((state) => state.programs.find((item) => item.id === application?.programId))
  const transaction = useDemoStore((state) => state.wallet.transactions.find((item) => item.applicationId === applicationId))
  const resubmitCorrection = useDemoStore((state) => state.resubmitCorrection)
  if (!application || !program) return <section className="page-pad"><div className="card">Application not found. <Link className="text-civic-600" to="/beneficiary/home">Return home</Link>.</div></section>
  return (
    <section className="page-pad">
      <Link to="/beneficiary/home" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Back home</Link>
      <div className="flex items-start justify-between gap-3"><div><p className="eyebrow">Application status</p><h1 className="mt-1 text-2xl font-extrabold">{program.title}</h1></div><StatusBadge status={application.status} /></div>
      <div className="card mt-5 bg-gradient-to-br from-white to-blue-50"><p className="text-sm text-slate-500">Assistance amount</p><p className="mt-1 text-3xl font-extrabold text-civic-700">{formatCurrency(program.amount)}</p><p className="mt-2 text-xs text-slate-500">{application.id} · Demonstration record</p></div>

      {application.reviewerNote && <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4"><p className="text-xs font-bold uppercase tracking-wide text-amber-800">Reviewer message</p><p className="mt-1 text-sm text-amber-950">{application.reviewerNote}</p></div>}

      <div className="mt-7"><h2 className="font-extrabold">Application timeline</h2><ol className="mt-4 space-y-0">{timelineItems.map((item, index) => { const complete = Boolean(application[item.field]); return <li key={item.field} className="relative flex gap-3 pb-5"><div className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 bg-white text-xs font-bold text-slate-400" style={{ borderColor: complete ? '#15803D' : '#CBD5E1', color: complete ? '#15803D' : '#94A3B8' }}>{complete ? <Check size={16} /> : <Circle size={11} />}</div>{index < timelineItems.length - 1 && <span className={`absolute left-[15px] top-8 h-full w-0.5 ${complete ? 'bg-emerald-300' : 'bg-slate-200'}`} />}<div className="pt-1"><p className={`text-sm font-bold ${complete ? 'text-slate-900' : 'text-slate-400'}`}>{item.title}</p><p className="mt-0.5 text-xs leading-relaxed text-slate-500">{complete ? `${item.detail} ${formatDateTime(application[item.field])}` : 'Waiting for this step'}</p></div></li>})}</ol></div>

      {application.status === 'disbursed' && <div className="space-y-3"><Link to="/beneficiary/wallet" className="btn-primary"><Landmark size={18} /> Open Demo eGov Wallet</Link>{transaction && <Link to={`/beneficiary/wallet/${transaction.id}`} className="btn-secondary"><ReceiptText size={18} /> View demo audit receipt</Link>}</div>}
      {application.status === 'needs_action' && <button type="button" onClick={() => resubmitCorrection(application.id)} className="btn-primary">Submit demo correction</button>}
      <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">Status changes are stored only in this browser. Government checks, notifications, wallet transfers, and audit anchoring are simulated.</p>
    </section>
  )
}
