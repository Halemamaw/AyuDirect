import { ArrowLeft, BadgeCheck, CalendarClock, Landmark, ReceiptText, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency, formatDateTime } from '../../utils/formatters'

export default function WalletTransaction() {
  const { transactionId } = useParams()
  const transaction = useDemoStore((state) => state.wallet.transactions.find((item) => item.id === transactionId))
  const application = useDemoStore((state) => state.applications.find((item) => item.id === transaction?.applicationId))
  if (!transaction) return <section className="page-pad"><div className="card">Transaction not found. <Link className="text-civic-600" to="/beneficiary/wallet">Return to wallet</Link>.</div></section>
  return (
    <section className="page-pad">
      <Link to="/beneficiary/wallet" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Back to wallet</Link>
      <div className="text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><BadgeCheck size={31} /></span><p className="eyebrow mt-4">Simulated credit completed</p><h1 className="mt-2 text-4xl font-extrabold text-emerald-700">+{formatCurrency(transaction.amount)}</h1><p className="mt-2 font-bold">{transaction.title}</p></div>

      <div className="card mt-6"><dl className="divide-y divide-slate-100 text-sm"><div className="flex gap-3 py-3 first:pt-0"><Landmark className="shrink-0 text-civic-600" size={19} /><div><dt className="text-xs text-slate-500">Approving office</dt><dd className="mt-0.5 font-bold">{transaction.issuer}</dd></div></div><div className="flex gap-3 py-3"><CalendarClock className="shrink-0 text-civic-600" size={19} /><div><dt className="text-xs text-slate-500">Completion time</dt><dd className="mt-0.5 font-bold">{formatDateTime(transaction.createdAt)}</dd></div></div><div className="flex gap-3 py-3"><ReceiptText className="shrink-0 text-civic-600" size={19} /><div className="min-w-0"><dt className="text-xs text-slate-500">Application reference</dt><dd className="mt-0.5 break-all font-bold">{application?.id}</dd></div></div><div className="flex gap-3 py-3 last:pb-0"><ShieldCheck className="shrink-0 text-civic-600" size={19} /><div className="min-w-0"><dt className="text-xs text-slate-500">Demo audit reference</dt><dd className="mt-0.5 break-all font-mono text-xs font-bold">{transaction.auditReference}</dd></div></div></dl></div>

      <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4"><p className="flex items-center gap-2 font-bold text-blue-950"><ShieldCheck size={19} /> Audit receipt prepared</p><p className="mt-2 text-sm leading-relaxed text-blue-900">Prepared for eGovChain anchoring — simulated. No blockchain transaction was submitted or confirmed.</p></div>
      <Link to={`/beneficiary/applications/${application?.id}`} className="btn-secondary mt-5">View application timeline</Link>
      <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">No real funds, bank rails, government wallet API, or blockchain service were used.</p>
    </section>
  )
}
