import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BadgeCheck, Check, FileCheck2, Fingerprint, LoaderCircle, MessageSquareWarning, ShieldCheck, WalletCards, XCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../../components/ui/StatusBadge'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { prepareAuditReceipt } from '../../services/auditMockService'
import { sendNotification } from '../../services/egovMockService'
import { prepareWalletCredit } from '../../services/walletMockService'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency, formatDateTime } from '../../utils/formatters'

function ReviewCheck({ icon: Icon, title, detail, simulated = false }) {
  return <div className="flex gap-3 border-b border-slate-100 py-3 last:border-0"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span><div><p className="flex flex-wrap items-center gap-2 text-sm font-bold">{title}{simulated && <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-civic-600">Prototype</span>}</p><p className="mt-1 text-xs leading-relaxed text-slate-500">{detail}</p></div></div>
}

export default function AdminApplicationReview() {
  const { applicationId } = useParams()
  const [note, setNote] = useState('Eligibility requirements confirmed.')
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const application = useDemoStore((state) => state.applications.find((item) => item.id === applicationId))
  const program = useDemoStore((state) => state.programs.find((item) => item.id === application?.programId))
  const beneficiary = useDemoStore((state) => state.beneficiary)
  const startReview = useDemoStore((state) => state.startReview)
  const approveApplication = useDemoStore((state) => state.approveApplication)
  const requestCorrection = useDemoStore((state) => state.requestCorrection)
  const rejectApplication = useDemoStore((state) => state.rejectApplication)
  const allAuditEvents = useDemoStore((state) => state.auditEvents)
  const auditEvents = useMemo(
    () => allAuditEvents.filter((item) => item.applicationId === applicationId),
    [allAuditEvents, applicationId],
  )

  useEffect(() => {
    if (application?.status === 'submitted') startReview(applicationId)
  }, [application?.status, applicationId, startReview])

  if (!application || !program) return <section className="page-pad"><div className="card">Application not found. <Link className="text-civic-600" to="/admin/dashboard">Return to queue</Link>.</div></section>

  async function approve() {
    setApproveOpen(false)
    setBusy(true)
    await Promise.all([
      prepareAuditReceipt({ applicationId, action: 'application_approved' }),
      prepareWalletCredit({ applicationId, amount: program.amount }),
      sendNotification({ beneficiaryId: beneficiary.id, type: 'disbursement' }),
    ])
    const approved = approveApplication(applicationId, note.trim())
    setBusy(false)
    setSuccess(approved || application.status === 'disbursed')
  }

  function correct() {
    if (!note.trim()) return window.alert('Add a reviewer note before requesting a correction.')
    if (!window.confirm('Request a correction for this application? No wallet credit will be created.')) return
    requestCorrection(applicationId, note.trim())
  }

  function reject() {
    if (!note.trim()) return window.alert('Add a reviewer note before rejecting the application.')
    if (!window.confirm('Reject this application? No wallet credit will be created.')) return
    rejectApplication(applicationId, note.trim())
  }

  const canDecide = ['submitted', 'under_review'].includes(application.status)
  const final = !canDecide
  return (
    <section className="page-pad">
      <Link to="/admin/dashboard" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Back to queue</Link>
      <div className="flex items-start justify-between gap-3"><div><p className="eyebrow">Application review</p><h1 className="mt-1 text-2xl font-extrabold">Maria Santos</h1></div><StatusBadge status={application.status} /></div>
      <p className="mt-2 text-xs text-slate-500">Application reference · {application.id}</p>

      {(success || application.status === 'disbursed') && <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p className="flex items-center gap-2 font-bold text-emerald-900"><BadgeCheck size={21} /> Approved and disbursed</p><p className="mt-2 text-sm leading-relaxed text-emerald-800">The decision was recorded before one wallet credit, notification, and audit event were created.</p></div>}

      <div className="card mt-5"><div className="flex items-start justify-between gap-3"><div><p className="text-xs text-slate-500">Program</p><p className="font-bold">{program.title}</p><p className="mt-1 text-sm text-slate-600">{program.issuer}</p></div><p className="text-lg font-extrabold text-civic-700">{formatCurrency(program.amount)}</p></div><div className="mt-4 border-t border-slate-100 pt-4 text-sm"><p><span className="text-slate-500">Applicant:</span> <strong>{beneficiary.name}</strong></p><p className="mt-2"><span className="text-slate-500">Citizen reference:</span> <strong>{beneficiary.citizenReference}</strong></p><p className="mt-2"><span className="text-slate-500">Submitted:</span> <strong>{formatDateTime(application.submittedAt)}</strong></p></div></div>

      <h2 className="mb-2 mt-7 font-extrabold">Review checks</h2>
      <div className="card py-1">
        <ReviewCheck icon={Check} title="Eligibility responses complete" detail="Bayani City residence and calamity impact were confirmed in the application." />
        <ReviewCheck icon={FileCheck2} title="Document capture completed" detail="Completion flag only. The temporary document image was not persisted." />
        <ReviewCheck icon={Fingerprint} title="Identity result: verified" detail="Prototype response from the eVerify integration adapter." simulated />
        <ReviewCheck icon={ShieldCheck} title="Liveness result: verified" detail="Prototype response from the AyuDirect liveness adapter." simulated />
        <ReviewCheck icon={BadgeCheck} title="Duplicate check: clear" detail={application.duplicateCheck.key} simulated />
      </div>

      <label className="mt-6 block text-sm font-bold" htmlFor="reviewer-note">Reviewer note</label>
      <textarea id="reviewer-note" value={note} onChange={(event) => setNote(event.target.value)} disabled={final} rows="3" className="mt-2 w-full resize-none rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none focus:border-civic-600 disabled:bg-slate-100" />

      {canDecide ? <><button type="button" disabled={busy} onClick={() => setApproveOpen(true)} className="btn-primary mt-4">{busy ? <><LoaderCircle className="animate-spin" size={18} /> Preparing decision…</> : <><WalletCards size={18} /> Approve & disburse ₱5,000</>}</button><details className="mt-3 rounded-xl border border-slate-200 bg-white"><summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold text-slate-700">Other decisions</summary><div className="grid gap-2 border-t border-slate-100 p-3"><button type="button" disabled={busy} onClick={correct} className="btn-secondary text-amber-800"><MessageSquareWarning size={18} /> Request correction</button><button type="button" disabled={busy} onClick={reject} className="btn-secondary text-red-700"><XCircle size={18} /> Reject application</button></div></details></> : <Link to="/admin/audit" className="btn-secondary mt-4">View audit trail</Link>}
      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">Confirmation is required. Repeated approval is idempotent and cannot create another credit.</p>

      <div className="mt-7"><h2 className="font-extrabold">Recorded events</h2><div className="mt-3 space-y-2">{auditEvents.map((event) => <div key={event.id} className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-sm font-bold">{event.action.replaceAll('_', ' ')}</p><p className="mt-1 text-xs text-slate-500">{formatDateTime(event.createdAt)} · {event.actorName}</p></div>)}</div></div>
      <ConfirmDialog open={approveOpen} title="Approve this application?" description="The decision will be recorded first, followed by exactly one prototype ₱5,000 wallet credit, notification, and audit event." confirmLabel="Approve & record disbursement" onConfirm={approve} onCancel={() => setApproveOpen(false)} />
    </section>
  )
}
