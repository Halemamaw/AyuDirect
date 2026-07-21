import { ArrowRight, BadgeCheck, BellRing, Landmark, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../../components/ui/StatusBadge'
import IntegrationBadges from '../../components/ui/IntegrationBadges'
import { useDemoStore, selectWalletBalance } from '../../store/useDemoStore'
import { formatCurrency } from '../../utils/formatters'

export default function BeneficiaryHome() {
  const profile = useDemoStore((state) => state.beneficiary)
  const program = useDemoStore((state) => state.programs[0])
  const application = useDemoStore((state) => state.applications[0])
  const balance = useDemoStore(selectWalletBalance)
  return (
    <section className="page-pad space-y-5">
      <div>
        <p className="text-sm text-slate-500">Good day,</p>
        <h1 className="text-2xl font-extrabold tracking-tight">Maria 👋</h1>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><MapPin size={13} /> {profile.location}</p>
      </div>

      <div className="card flex items-center gap-3 border-emerald-200 bg-emerald-50/80">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><BadgeCheck size={23} /></span>
        <div><p className="font-bold text-emerald-900">Identity profile ready</p><p className="text-xs leading-relaxed text-emerald-800">Profile details are ready for application processing</p></div>
      </div>
      <IntegrationBadges />

      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-civic-700 via-civic-600 to-blue-500 p-5 text-white shadow-lg shadow-blue-900/15">
        <div className="mb-10 flex items-center justify-between"><span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">Now open</span><span className="text-xs font-semibold">{formatCurrency(program.amount)}</span></div>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-100">Assistance announcement</p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight">{program.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-blue-50">Immediate help for active 4Ps members, with decisions and disbursements recorded for transparency.</p>
        <Link to={`/beneficiary/programs/${program.id}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-bold text-civic-700">View assistance <ArrowRight size={18} /></Link>
      </div>

      {application && (
        <Link to={`/beneficiary/applications/${application.id}`} className="card block transition hover:border-blue-300">
          <div className="flex items-start justify-between gap-3"><div><p className="eyebrow">Current application</p><h2 className="mt-1 font-bold">{program.title}</h2></div><StatusBadge status={application.status} /></div>
          <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-civic-600">View live status <ArrowRight size={16} /></p>
        </Link>
      )}

      <Link to="/beneficiary/wallet" className="card flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-civic-600"><Landmark size={24} /></span>
        <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-slate-500">eGov Wallet</p><p className="text-xl font-extrabold">{formatCurrency(balance)}</p></div><ArrowRight className="text-slate-400" size={19} />
      </Link>

      <Link to="/beneficiary/notifications" className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-civic-600"><BellRing size={17} /> View application updates</Link>
    </section>
  )
}
