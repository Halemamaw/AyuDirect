import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useDemoStore } from '../../store/useDemoStore'
import PortalToolbar from './PortalToolbar'
import AppHeader from './AppHeader'
import BottomNavigation from './BottomNavigation'

export default function MobileShell() {
  const location = useLocation()
  const rememberRoute = useDemoStore((state) => state.rememberRoute)
  const routeRole = location.pathname.startsWith('/admin') ? 'admin' : location.pathname.startsWith('/beneficiary') ? 'beneficiary' : null

  useEffect(() => {
    if (routeRole) rememberRoute(routeRole, `${location.pathname}${location.search}`)
  }, [location.pathname, location.search, rememberRoute, routeRole])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.search])

  return (
    <div className="mx-auto flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-[#F4F7FB] shadow-shell sm:my-4 sm:h-[calc(100dvh-2rem)] sm:rounded-[2rem] sm:border sm:border-white/80">
      <PortalToolbar />
      <AppHeader />
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <main><Outlet /></main>
      </div>
      <BottomNavigation />
    </div>
  )
}
