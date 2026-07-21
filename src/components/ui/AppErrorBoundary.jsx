import { Component } from 'react'
import { AlertTriangle } from 'lucide-react'

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.error('AyuDirect render recovery', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-[100dvh] w-full max-w-[430px] items-center bg-[#F4F7FB] p-6">
          <div className="card w-full text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-amber-100 text-amber-800"><AlertTriangle size={28} /></span>
            <h1 className="mt-4 text-xl font-extrabold">This demo screen needs recovery</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Your safe workflow state remains in this browser. Return home and continue the presentation.</p>
            <button type="button" className="btn-primary mt-5" onClick={() => window.location.assign('/beneficiary/home')}>Return to demo home</button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
