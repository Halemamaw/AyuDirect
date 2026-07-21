import { useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Building2, ShieldCheck, UserRound } from 'lucide-react'
import MobileShell from '../components/layout/MobileShell'
import IntegrationBadges from '../components/ui/IntegrationBadges'
import { STORAGE_KEY } from '../data/seedData'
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

function PortalLanding() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col justify-between overflow-hidden bg-white px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4rem,env(safe-area-inset-top))] shadow-shell sm:my-4 sm:min-h-[calc(100dvh-2rem)] sm:rounded-[2rem]">
      <div>
        <div className="mb-8 grid size-16 place-items-center rounded-2xl bg-civic-600 text-white shadow-lg"><ShieldCheck size={34} /></div>
        <p className="eyebrow">Direct public assistance</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-civic-700">AyuDirect</h1>
        <p className="mt-3 text-xl font-semibold leading-snug text-slate-800">Transparent government assistance, from application to disbursement.</p>
        <p className="mt-5 leading-relaxed text-slate-600">Apply for 4Ps financial assistance, follow every review decision, and receive approved support through one accountable service.</p>
        <IntegrationBadges className="mt-5" />
      </div>
      <div className="space-y-4">
        <Link to="/beneficiary/home" className="btn-primary"><UserRound size={19} /> Open beneficiary portal</Link>
        <Link to="/admin/dashboard" target="_blank" rel="noreferrer" className="btn-secondary"><Building2 size={19} /> Open reviewer portal</Link>
        <p className="text-center text-xs leading-relaxed text-slate-500">Integration disclosure: external verification, wallet transfer, notification, and audit API responses are simulated.</p>
      </div>
    </main>
  )
}

function RootRedirect() {
  return <Navigate to="/welcome" replace />
}

function UnknownRedirect() {
  const location = useLocation()
  if (location.pathname === '/') return <RootRedirect />
  if (location.pathname.startsWith('/admin')) return <Navigate to="/admin/dashboard" replace />
  if (location.pathname.startsWith('/beneficiary')) return <Navigate to="/beneficiary/home" replace />
  return <Navigate to="/welcome" replace />
}

function CrossTabSync() {
  useEffect(() => {
    const rehydrate = () => useDemoStore.persist.rehydrate()
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) rehydrate()
    }
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') rehydrate()
    }
    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', rehydrate)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', rehydrate)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])
  return null
}

export default function App() {
  return (
    <><CrossTabSync /><Routes>
      <Route path="/welcome" element={<PortalLanding />} />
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
    </Routes></>
  )
}
