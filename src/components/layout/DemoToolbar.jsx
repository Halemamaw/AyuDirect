import { useState } from 'react'
import { RotateCcw, Users } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'
import ConfirmDialog from '../ui/ConfirmDialog'

export default function DemoToolbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [resetOpen, setResetOpen] = useState(false)
  const activeRole = useDemoStore((state) => state.activeRole)
  const lastPathByRole = useDemoStore((state) => state.lastPathByRole)
  const setActiveRole = useDemoStore((state) => state.setActiveRole)
  const rememberRoute = useDemoStore((state) => state.rememberRoute)
  const resetDemo = useDemoStore((state) => state.resetDemo)

  function switchRole(role) {
    if (role === activeRole) return
    rememberRoute(activeRole, `${location.pathname}${location.search}`)
    setActiveRole(role)
    navigate(lastPathByRole[role] || (role === 'admin' ? '/admin/dashboard' : '/beneficiary/home'))
  }

  function handleReset() {
    window.dispatchEvent(new Event('ayudirect:reset'))
    resetDemo()
    setResetOpen(false)
    navigate('/demo/welcome', { replace: true })
  }

  return (
    <section className="border-b border-blue-800 bg-civic-700 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] text-white" aria-label="Presentation controls">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold"><Users size={14} /> Demo role</p>
        <button type="button" onClick={() => setResetOpen(true)} className="flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold hover:bg-white/10">
          <RotateCcw size={14} /> Reset Demo
        </button>
      </div>
      <div className="grid grid-cols-2 rounded-xl bg-blue-950/40 p-1" role="group" aria-label="Select demo role">
        {['beneficiary', 'admin'].map((role) => (
          <button
            type="button"
            key={role}
            onClick={() => switchRole(role)}
            aria-pressed={activeRole === role}
            className={`min-h-10 rounded-lg text-sm font-semibold capitalize transition ${activeRole === role ? 'bg-white text-civic-700 shadow-sm' : 'text-blue-100 hover:bg-white/10'}`}
          >
            {role}
          </button>
        ))}
      </div>
      <ConfirmDialog open={resetOpen} title="Reset the presentation?" description="This clears local applications, wallet credits, notifications, audit events, and saved role routes, then restores the fictional seed data." confirmLabel="Reset Demo" danger onConfirm={handleReset} onCancel={() => setResetOpen(false)} />
    </section>
  )
}
