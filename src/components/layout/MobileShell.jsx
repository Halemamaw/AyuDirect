import { Outlet, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useDemoStore } from '../../store/useDemoStore'
import DemoToolbar from './DemoToolbar'
import AppHeader from './AppHeader'
import BottomNavigation from './BottomNavigation'

export default function MobileShell() {
  const location = useLocation()
  const activeRole = useDemoStore((state) => state.activeRole)
  const lastPathByRole = useDemoStore((state) => state.lastPathByRole)
  const rememberRoute = useDemoStore((state) => state.rememberRoute)
  const routeRole = location.pathname.startsWith('/admin') ? 'admin' : location.pathname.startsWith('/beneficiary') ? 'beneficiary' : null

  useEffect(() => {
    if (routeRole) rememberRoute(routeRole, `${location.pathname}${location.search}`)
  }, [location.pathname, location.search, rememberRoute, routeRole])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.search])

  if (routeRole && routeRole !== activeRole) {
    return <Navigate to={lastPathByRole[activeRole] || (activeRole === 'admin' ? '/admin/dashboard' : '/beneficiary/home')} replace />
  }

  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[430px] overflow-x-hidden bg-[#F4F7FB] shadow-shell sm:my-4 sm:min-h-[calc(100dvh-2rem)] sm:rounded-[2rem] sm:border sm:border-white/80">
      <DemoToolbar />
      <AppHeader />
      <div className="relative min-h-[calc(100dvh-9.5rem)]">
        <main><Outlet /></main>
        <BottomNavigation />
      </div>
    </div>
  )
}
