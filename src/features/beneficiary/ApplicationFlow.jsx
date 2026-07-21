import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle, ArrowLeft, BadgeCheck, Check, LoaderCircle, LockKeyhole, UserRound } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import CameraCapture from '../../components/camera/CameraCapture'
import ProgressSteps from '../../components/ui/ProgressSteps'
import StatusBadge from '../../components/ui/StatusBadge'
import { verifyIdentity, verifyLiveness } from '../../services/verificationMockService'
import { useDemoStore } from '../../store/useDemoStore'
import { formatCurrency } from '../../utils/formatters'

function DuplicateBlocked({ application }) {
  return (
    <section className="page-pad">
      <div className="mx-auto mt-6 grid size-16 place-items-center rounded-full bg-red-100 text-red-700"><AlertTriangle size={31} /></div>
      <div className="mt-4 text-center"><StatusBadge status="duplicate_blocked" /><h1 className="mt-3 text-2xl font-extrabold">Another claim is blocked</h1><p className="mt-3 leading-relaxed text-slate-600">You already have an active or completed application for this assistance event. AyuDirect prevents multiple claims for the same benefit while allowing you to apply for other eligible programs.</p></div>
      <div className="card mt-6"><p className="text-xs font-semibold text-slate-500">Existing application</p><p className="mt-1 font-bold">{application.id}</p><div className="mt-3"><StatusBadge status={application.status} /></div></div>
      <Link to={`/beneficiary/applications/${application.id}`} className="btn-primary mt-5">View existing application</Link>
      <Link to="/beneficiary/home" className="btn-secondary mt-3">Return home</Link>
    </section>
  )
}

export default function ApplicationFlow() {
  const { programId } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedStep = Number(searchParams.get('step') || 1)
  const [busy, setBusy] = useState(false)
  const [consentChecked, setConsentChecked] = useState(false)
  const program = useDemoStore((state) => state.programs.find((item) => item.id === programId))
  const application = useDemoStore((state) => state.applications.find((item) => item.programId === programId))
  const duplicateBlockedFor = useDemoStore((state) => state.duplicateBlockedFor)
  const startOrResume = useDemoStore((state) => state.startOrResumeApplication)
  const acceptConsent = useDemoStore((state) => state.acceptConsent)
  const confirmPersonalDetails = useDemoStore((state) => state.confirmPersonalDetails)
  const completeDocumentCapture = useDemoStore((state) => state.completeDocumentCapture)
  const completeSelfieCapture = useDemoStore((state) => state.completeSelfieCapture)
  const setVerificationResults = useDemoStore((state) => state.setVerificationResults)
  const submitApplication = useDemoStore((state) => state.submitApplication)

  useEffect(() => {
    if (!application) startOrResume(programId)
  }, [application, programId, startOrResume])

  const allowedStep = useMemo(() => {
    if (!application) return 1
    if (!application.consentAccepted) return 1
    if (!application.personalDetailsConfirmed) return 2
    if (!application.documentCaptureComplete) return 3
    if (!application.selfieCaptureComplete || application.identityVerification.status !== 'verified' || application.livenessVerification.status !== 'verified') return 4
    return 5
  }, [application])
  const step = Math.min(Math.max(requestedStep, 1), allowedStep)

  useEffect(() => {
    if (requestedStep !== step) setSearchParams({ step: String(step) }, { replace: true })
  }, [requestedStep, setSearchParams, step])

  if (!program || !application) return <section className="page-pad"><div className="card flex items-center gap-3"><LoaderCircle className="animate-spin text-civic-600" /> Preparing your application…</div></section>
  if (duplicateBlockedFor === application.id && application.status !== 'draft') return <DuplicateBlocked application={application} />
  if (application.status !== 'draft') return <DuplicateBlocked application={application} />

  function go(next) { setSearchParams({ step: String(next) }) }

  async function confirmSelfie() {
    completeSelfieCapture(application.id)
    setBusy(true)
    const [identity, liveness] = await Promise.all([
      verifyIdentity({ beneficiaryId: application.beneficiaryId }),
      verifyLiveness({ captureComplete: true }),
    ])
    setVerificationResults(application.id, identity, liveness)
    setBusy(false)
    go(5)
  }

  function submit() {
    setBusy(true)
    const submitted = submitApplication(application.id)
    setBusy(false)
    if (submitted) navigate(`/beneficiary/applications/${application.id}`, { replace: true })
  }

  return (
    <section className="page-pad">
      <Link to={`/beneficiary/programs/${program.id}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-civic-600"><ArrowLeft size={18} /> Program details</Link>
      <ProgressSteps current={step} />

      {step === 1 && <div><p className="eyebrow">Eligibility & consent</p><h1 className="mt-1 text-2xl font-extrabold">Before you continue</h1><p className="mt-3 text-sm leading-relaxed text-slate-600">Review how your information is used for eVerify identity matching, COMPASS duplicate screening, FaceLiveness confirmation, and eGovChain audit recording.</p><label className="card mt-5 flex cursor-pointer items-start gap-3"><input type="checkbox" checked={consentChecked} onChange={(event) => setConsentChecked(event.target.checked)} className="mt-1 size-5 accent-[#0B4EA2]" /><span className="text-sm leading-relaxed"><strong className="block text-slate-900">I understand and consent to processing</strong>eGov service responses are simulated. Temporary document and selfie captures are discarded after confirmation.</span></label><button type="button" disabled={!consentChecked} onClick={() => { acceptConsent(application.id); go(2) }} className="btn-primary mt-5"><LockKeyhole size={18} /> Accept eGov processing</button></div>}

      {step === 2 && <div><p className="eyebrow">eVerify profile</p><h1 className="mt-1 text-2xl font-extrabold">Confirm your profile</h1><p className="mt-3 text-sm leading-relaxed text-slate-600">These citizen details are matched through eVerify before the application can continue.</p><div className="card mt-5 space-y-4"><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-full bg-blue-50 text-civic-600"><UserRound /></span><div><p className="font-bold">Maria Santos</p><p className="text-xs text-slate-500">eVerify beneficiary account</p></div></div><dl className="space-y-3 text-sm"><div><dt className="text-xs text-slate-500">Citizen reference</dt><dd className="font-semibold">EGOV-1048-AYU</dd></div><div><dt className="text-xs text-slate-500">Address</dt><dd className="font-semibold">Barangay Pag-asa, Bayani City</dd></div><div><dt className="text-xs text-slate-500">Mobile</dt><dd className="font-semibold">09•• ••• ••48</dd></div></dl></div><button type="button" onClick={() => { confirmPersonalDetails(application.id); go(3) }} className="btn-primary mt-5"><Check size={18} /> Confirm eVerify profile</button></div>}

      {step === 3 && <div><p className="eyebrow">Document capture</p><h1 className="mt-1 text-2xl font-extrabold">Capture your supporting document</h1><p className="mb-5 mt-3 text-sm leading-relaxed text-slate-600">Position the document inside the frame for the eVerify evidence check. You may also select an image or use the sample capture.</p>{application.documentCaptureComplete ? <div className="card border-emerald-200 bg-emerald-50"><p className="flex items-center gap-2 font-bold text-emerald-900"><BadgeCheck size={20} /> eVerify document step complete</p><p className="mt-2 text-sm text-emerald-800">The image was discarded; only this completion flag was securely saved.</p><button type="button" onClick={() => go(4)} className="btn-primary mt-4">Continue to FaceLiveness</button></div> : <CameraCapture type="document" onConfirm={() => { completeDocumentCapture(application.id); go(4) }} />}</div>}

      {step === 4 && <div><p className="eyebrow">FaceLiveness</p><h1 className="mt-1 text-2xl font-extrabold">Take a selfie</h1><p className="mb-5 mt-3 text-sm leading-relaxed text-slate-600">Center your face in the guide to complete FaceLiveness and confirm the eVerify profile belongs to the person applying.</p>{busy ? <div className="card py-8 text-center"><LoaderCircle className="mx-auto animate-spin text-civic-600" size={31} /><p className="mt-3 font-bold">Checking FaceLiveness…</p><p className="mt-1 text-sm text-slate-500">Secure eVerify and FaceLiveness response</p></div> : application.livenessVerification.status === 'verified' ? <div className="card border-emerald-200 bg-emerald-50"><BadgeCheck className="text-emerald-700" size={28} /><p className="mt-2 font-bold text-emerald-900">FaceLiveness verified</p><p className="mt-1 text-sm text-emerald-800">No selfie image was retained.</p><button type="button" onClick={() => go(5)} className="btn-primary mt-4">Continue to COMPASS review</button></div> : <CameraCapture type="selfie" onConfirm={confirmSelfie} />}</div>}

      {step === 5 && <div><p className="eyebrow">COMPASS review</p><h1 className="mt-1 text-2xl font-extrabold">Check your application</h1><div className="card mt-5 space-y-4"><div><p className="text-xs text-slate-500">Assistance</p><p className="font-bold">{program.title}</p><p className="text-lg font-extrabold text-civic-600">{formatCurrency(program.amount)}</p></div><div className="border-t border-slate-100 pt-4"><p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><Check size={17} /> eVerify profile confirmed</p><p className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"><Check size={17} /> eVerify document step completed</p><p className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"><Check size={17} /> FaceLiveness verified</p><p className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"><Check size={17} /> COMPASS duplicate check: clear</p></div></div><div className="mt-4 rounded-xl bg-blue-50 p-3 text-xs leading-relaxed text-blue-900">Submission creates an eGovChain audit reference before review and disbursement activity is recorded.</div><button type="button" disabled={busy} onClick={submit} className="btn-primary mt-5">{busy ? <><LoaderCircle className="animate-spin" size={18} /> Submitting to eGovChain…</> : 'Submit application'}</button></div>}
    </section>
  )
}
