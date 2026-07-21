import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({ open, title, description, confirmLabel, danger = false, onConfirm, onCancel }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-4 sm:items-center" role="presentation">
      <section role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-description" className="w-full max-w-sm rounded-2xl bg-white p-5 text-slate-900 shadow-2xl">
        <div className="flex items-start gap-3"><span className={`grid size-11 shrink-0 place-items-center rounded-full ${danger ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-civic-600'}`}><AlertTriangle size={22} /></span><div className="min-w-0 flex-1"><h2 id="confirm-title" className="text-lg font-extrabold">{title}</h2><p id="confirm-description" className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p></div><button type="button" onClick={onCancel} className="grid size-11 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100" aria-label="Close confirmation"><X size={19} /></button></div>
        <div className="mt-5 grid gap-2"><button type="button" onClick={onConfirm} className={danger ? 'inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-red-700 px-4 py-3 font-bold text-white hover:bg-red-800' : 'btn-primary'}>{confirmLabel}</button><button type="button" onClick={onCancel} className="btn-secondary">Cancel</button></div>
      </section>
    </div>
  )
}
