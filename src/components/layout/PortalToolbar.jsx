import { useState } from 'react'
import { Building2, RotateCcw, UserRound } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDemoStore } from '../../store/useDemoStore'
import ConfirmDialog from '../ui/ConfirmDialog'

export default function PortalToolbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [resetOpen, setResetOpen] = useState(false)
  const resetWorkspace = useDemoStore((state) => state.resetDemo)
  const isReviewer = location.pathname.startsWith('/admin')
  const PortalIcon = isReviewer ? Building2 : UserRound

  function handleReset() {
    window.dispatchEvent(new Event('ayudirect:reset'))
    resetWorkspace()
    setResetOpen(false)
    navigate(isReviewer ? '/admin/dashboard' : '/beneficiary/home', { replace: true })
  }

  return (
    <section className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-blue-800 bg-civic-700 px-4 pt-[max(0.5rem,env(safe-area-inset-top))] text-white" aria-label="Portal controls">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]"><PortalIcon size={15} /> {isReviewer ? 'Reviewer portal' : 'Beneficiary portal'}</p>
      <button type="button" onClick={() => setResetOpen(true)} className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold hover:bg-white/10">
        <RotateCcw size={14} /> Reset workspace
      </button>
      <ConfirmDialog open={resetOpen} title="Reset the workspace?" description="This clears applications, wallet credits, notifications, audit events, and saved routes, then restores the initial state." confirmLabel="Reset workspace" danger onConfirm={handleReset} onCancel={() => setResetOpen(false)} />
    </section>
  )
}
