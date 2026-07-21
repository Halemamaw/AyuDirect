import { ArrowLeft, CalendarDays, CheckCircle2, CircleDollarSign, ShieldAlert } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import StatusBadge from '../../components/ui/StatusBadge'
import IntegrationBadges from '../../components/ui/IntegrationBadges'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function ProgramDetails() {
  const { programId } = useParams()
  const navigate = useNavigate()
  const program = useDemoStore((state) => state.programs.find((item) => item.id === programId))
  const application = useDemoStore((state) => state.applications.find((item) => item.programId === programId))
  const startOrResume = useDemoStore((state) => state.startOrResumeApplication)
  if (!program) return <section className="page-pad"><p className="card">Program not found.</p></section>

  function apply() {
    startOrResume(programId)
    navigate(`/beneficiary/apply/${programId}`)
  }

  const completed = application && application.status !== 'draft'
  return (
    <section className="page-pad">
      <Link to="/beneficiary/home" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Back home</Link>
      <div className="flex items-center justify-between gap-3"><p className="eyebrow">Bayani City assistance</p><span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">Open</span></div>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight">{program.title}</h1>
      <p className="mt-3 leading-relaxed text-slate-600">{program.summary}</p>

      <div className="my-5 grid grid-cols-2 gap-3">
        <div className="card"><CircleDollarSign className="mb-3 text-civic-600" size={22} /><p className="text-xs text-slate-500">Benefit</p><p className="font-extrabold">{formatCurrency(program.amount)}</p></div>
        <div className="card"><CalendarDays className="mb-3 text-civic-600" size={22} /><p className="text-xs text-slate-500">Apply by</p><p className="text-sm font-extrabold">{formatDate(program.deadline)}</p></div>
      </div>
      <p className="text-sm"><span className="font-bold">Issued by:</span> {program.issuer}</p>

      <div className="mt-6 space-y-5">
        <div><h2 className="font-bold">Who may apply</h2><ul className="mt-3 space-y-2">{program.eligibility.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-600"><CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />{item}</li>)}</ul></div>
        <div><h2 className="font-bold">What you’ll need</h2><ul className="mt-3 space-y-2">{program.requirements.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-600"><CheckCircle2 className="mt-0.5 shrink-0 text-civic-600" size={17} />{item}</li>)}</ul></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4"><p className="flex items-center gap-2 font-bold text-amber-900"><ShieldAlert size={19} /> One claim per payout cycle</p><p className="mt-2 text-sm leading-relaxed text-amber-900">AyuDirect checks your beneficiary reference and 4Ps payout cycle to prevent duplicate claims. Other eligible programs remain unaffected.</p></div>
        <div><h2 className="font-bold">Connected services</h2><IntegrationBadges className="mt-3" /></div>
      </div>

      {application && <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-100 p-3"><span className="text-sm font-semibold">Existing application</span><StatusBadge status={application.status} /></div>}
      {completed ? (
        <div className="mt-4 space-y-3"><button type="button" onClick={apply} className="btn-primary">Attempt another claim</button><Link to={`/beneficiary/applications/${application.id}`} className="btn-secondary">View existing application</Link></div>
      ) : <button type="button" onClick={apply} className="btn-primary mt-6">{application ? 'Resume application' : 'Apply now'}</button>}
      <p className="mt-3 text-center text-xs text-slate-500">Integration disclosure: identity, eligibility, and connected-service responses are simulated.</p>
    </section>
  )
}
