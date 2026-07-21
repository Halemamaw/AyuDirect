import { Bell, ShieldCheck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'

export default function AppHeader() {
  const location = useLocation()
  const isReviewer = location.pathname.startsWith('/admin')
  const unread = useDemoStore((state) => state.notifications.filter((item) => !item.read).length)
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur">
      <Link to={isReviewer ? '/admin/dashboard' : '/beneficiary/home'} className="flex items-center gap-2" aria-label="AyuDirect home">
        <span className="grid size-9 place-items-center rounded-xl bg-civic-600 text-white"><ShieldCheck size={21} /></span>
        <span><strong className="block leading-none text-civic-700">AyuDirect</strong><small className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{isReviewer ? 'Reviewer services' : 'Citizen services'}</small></span>
      </Link>
      {!isReviewer && (
        <Link to="/beneficiary/notifications" className="relative grid size-11 place-items-center rounded-full text-slate-700 hover:bg-slate-100" aria-label={`${unread} unread notifications`}>
          <Bell size={21} />
          {unread > 0 && <span className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-red-600 text-[10px] font-bold text-white">{unread}</span>}
        </Link>
      )}
    </header>
  )
}
