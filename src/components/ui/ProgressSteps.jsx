import { Check } from 'lucide-react'

const defaultSteps = [
  'Consent',
  'eVerify profile',
  'Document capture',
  'FaceLiveness',
  'COMPASS review',
]

export default function ProgressSteps({ current, total = 5 }) {
  const labels = defaultSteps.slice(0, total)
  const activeLabel = labels[current - 1] || `Step ${current}`

  return (
    <div className="mb-5" aria-label={`Application step ${current} of ${total}`}>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-slate-500"><span>Application progress</span><span className="shrink-0">Step {current} of {total}</span></div>
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, index) => index + 1).map((step) => (
          <span key={step} className={`grid h-2 flex-1 place-items-center rounded-full ${step <= current ? 'bg-civic-600' : 'bg-slate-200'}`}>
            <span className="sr-only">{step < current ? <Check /> : `Step ${step}`}</span>
          </span>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="min-w-0 truncate text-xs font-bold text-civic-700">{activeLabel}</p>
        <p className="shrink-0 text-[11px] font-semibold text-slate-500">eGov service flow</p>
      </div>
    </div>
  )
}
