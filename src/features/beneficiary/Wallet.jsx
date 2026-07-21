import { ArrowDownLeft, ArrowLeft, ArrowRight, Landmark, ReceiptText, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDemoStore, selectWalletBalance } from '../../store/useDemoStore'
import { formatCurrency, formatDateTime } from '../../utils/formatters'

export default function Wallet() {
  const wallet = useDemoStore((state) => state.wallet)
  const balance = useDemoStore(selectWalletBalance)
  return (
    <section className="page-pad">
      <Link to="/beneficiary/home" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Back home</Link>
      <p className="eyebrow">Simulated wallet</p>
      <h1 className="mt-1 text-2xl font-extrabold">Demo eGov Wallet</h1>
      <div className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-civic-700 via-civic-600 to-blue-500 p-5 text-white shadow-lg shadow-blue-900/20">
        <div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><WalletCards size={24} /></span><span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">No real funds</span></div>
        <p className="mt-9 text-sm text-blue-100">Available demo balance</p>
        <p className="mt-1 text-4xl font-extrabold tracking-tight">{formatCurrency(balance)}</p>
        <p className="mt-5 text-xs text-blue-100">Wallet {wallet.id} · Local browser simulation</p>
      </div>

      <div className="mt-7 flex items-center justify-between"><h2 className="font-extrabold">Transactions</h2><span className="text-xs text-slate-500">Most recent first</span></div>
      {wallet.transactions.length === 0 ? (
        <div className="card mt-4 py-8 text-center"><Landmark className="mx-auto text-slate-300" size={38} /><p className="mt-3 font-bold">No assistance credits yet</p><p className="mt-1 text-sm leading-relaxed text-slate-500">The starting demo balance is {formatCurrency(wallet.startingBalance)}. An approved claim will add one simulated credit here.</p></div>
      ) : <div className="mt-4 space-y-3">{[...wallet.transactions].reverse().map((transaction) => (
        <Link key={transaction.id} to={`/beneficiary/wallet/${transaction.id}`} className="card flex items-center gap-3 transition hover:border-blue-300">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><ArrowDownLeft size={21} /></span>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{transaction.title}</p><p className="mt-0.5 text-xs text-slate-500">{formatDateTime(transaction.createdAt)}</p><p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-civic-600"><ReceiptText size={12} /> Demo audit receipt</p></div>
          <div className="text-right"><p className="font-extrabold text-emerald-700">+{formatCurrency(transaction.amount)}</p><p className="text-[10px] font-bold uppercase text-emerald-700">Completed</p></div><ArrowRight className="shrink-0 text-slate-400" size={17} />
        </Link>
      ))}</div>}
      <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">This is a local demonstration of a future approved wallet integration. No money was transferred.</p>
    </section>
  )
}
