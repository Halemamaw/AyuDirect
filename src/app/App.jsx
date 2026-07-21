import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import MobileShell from '../components/layout/MobileShell'
import { useDemoStore } from '../store/useDemoStore'
import BeneficiaryHome from '../features/beneficiary/BeneficiaryHome'
import ProgramDetails from '../features/beneficiary/ProgramDetails'
import ApplicationFlow from '../features/beneficiary/ApplicationFlow'
import ApplicationStatus from '../features/beneficiary/ApplicationStatus'
import AdminDashboard from '../features/admin/AdminDashboard'
import AdminApplicationReview from '../features/admin/AdminApplicationReview'
import Wallet from '../features/beneficiary/Wallet'
import WalletTransaction from '../features/beneficiary/WalletTransaction'
import Notifications from '../features/beneficiary/Notifications'
import AuditLog from '../features/admin/AuditLog'

function Welcome() {
  const enterDemo = useDemoStore((state) => state.enterDemo)
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col justify-between overflow-hidden bg-white px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4rem,env(safe-area-inset-top))] shadow-shell sm:my-4 sm:min-h-[calc(100dvh-2rem)] sm:rounded-[2rem]">
      <div>
        <div className="mb-8 grid size-16 place-items-center rounded-2xl bg-civic-600 text-white shadow-lg"><ShieldCheck size={34} /></div>
        <p className="eyebrow">A civic technology concept</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-civic-700">AyuDirect</h1>
        <p className="mt-3 text-xl font-semibold leading-snug text-slate-800">Fraud-resistant government aid, delivered with a clear trail.</p>
        <p className="mt-5 leading-relaxed text-slate-600">Explore a single-browser demonstration of applying, reviewing, and disbursing calamity cash assistance.</p>
      </div>
      <div className="space-y-4">
        <Link to="/beneficiary/home" onClick={enterDemo} className="btn-primary">Continue as demo beneficiary</Link>
        <p className="text-center text-xs leading-relaxed text-slate-500">Presentation demo — no real government data, identity check, payment, or endorsement.</p>
      </div>
    </main>
  )
}

function Placeholder({ title }) {
  return <section className="page-pad"><p className="eyebrow">AyuDirect demo</p><h1 className="mt-1 text-2xl font-bold">{title}</h1><div className="card mt-5 text-sm text-slate-600">This presentation screen is ready for the next implementation phase.</div></section>
}

function RootRedirect() {
  const hasEnteredDemo = useDemoStore((state) => state.hasEnteredDemo)
  const activeRole = useDemoStore((state) => state.activeRole)
  const lastPathByRole = useDemoStore((state) => state.lastPathByRole)
  return <Navigate to={hasEnteredDemo ? lastPathByRole[activeRole] : '/demo/welcome'} replace />
}

function UnknownRedirect() {
  const location = useLocation()
  const activeRole = useDemoStore((state) => state.activeRole)
  const lastPathByRole = useDemoStore((state) => state.lastPathByRole)
  if (location.pathname === '/') return <RootRedirect />
  return <Navigate to={lastPathByRole[activeRole] || (activeRole === 'admin' ? '/admin/dashboard' : '/beneficiary/home')} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/demo/welcome" element={<Welcome />} />
      <Route element={<MobileShell />}>
        <Route path="/beneficiary/home" element={<BeneficiaryHome />} />
        <Route path="/beneficiary/programs/:programId" element={<ProgramDetails />} />
        <Route path="/beneficiary/apply/:programId" element={<ApplicationFlow />} />
        <Route path="/beneficiary/applications/:applicationId" element={<ApplicationStatus />} />
        <Route path="/beneficiary/wallet" element={<Wallet />} />
        <Route path="/beneficiary/wallet/:transactionId" element={<WalletTransaction />} />
        <Route path="/beneficiary/notifications" element={<Notifications />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/applications/:applicationId" element={<AdminApplicationReview />} />
        <Route path="/admin/audit" element={<AuditLog />} />
      </Route>
      <Route path="*" element={<UnknownRedirect />} />
    </Routes>
  )
}
