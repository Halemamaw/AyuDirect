import { ClipboardList, Home, Landmark, LayoutDashboard, ScrollText } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

export default function BottomNavigation() {
  const location = useLocation()
  const role = location.pathname.startsWith('/admin') ? 'reviewer' : 'beneficiary'
  const beneficiaryItems = [
    { to: '/beneficiary/home', label: 'Home', icon: Home },
    { to: '/beneficiary/wallet', label: 'Wallet', icon: Landmark },
    { to: '/beneficiary/notifications', label: 'Updates', icon: ClipboardList },
  ]
  const adminItems = [
    { to: '/admin/dashboard', label: 'Queue', icon: LayoutDashboard },
    { to: '/admin/audit', label: 'Audit', icon: ScrollText },
  ]
  const items = role === 'reviewer' ? adminItems : beneficiaryItems
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 grid border-t border-slate-200 bg-white px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }} aria-label={`${role} navigation`}>
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold ${isActive ? 'text-civic-600' : 'text-slate-500 hover:bg-slate-50'}`}>
          <Icon size={20} /> {label}
        </NavLink>
      ))}
    </nav>
  )
}
