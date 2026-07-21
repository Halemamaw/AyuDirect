import { Check } from 'lucide-react'

export default function ProgressSteps({ current, total = 5 }) {
  return (
    <div className="mb-5" aria-label={`Application step ${current} of ${total}`}>
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500"><span>Application progress</span><span>Step {current} of {total}</span></div>
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, index) => index + 1).map((step) => (
          <span key={step} className={`grid h-2 flex-1 place-items-center rounded-full ${step <= current ? 'bg-civic-600' : 'bg-slate-200'}`}>
            <span className="sr-only">{step < current ? <Check /> : `Step ${step}`}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
