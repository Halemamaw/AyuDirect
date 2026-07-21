import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, Check, FileImage, RefreshCcw, ShieldAlert, Video, VideoOff } from 'lucide-react'

const CAMERA_MESSAGES = {
  NotAllowedError: 'Camera permission was denied. Choose an image or use the sample capture.',
  NotFoundError: 'No compatible camera was found. Choose an image or use the sample capture.',
  NotReadableError: 'The camera may be in use by another app. Choose a fallback below.',
  SecurityError: 'Camera access requires a secure HTTPS connection.',
}

export default function CameraCapture({ type, onConfirm }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const inputRef = useRef(null)
  const objectUrlRef = useRef(null)
  const [mode, setMode] = useState('idle')
  const [previewUrl, setPreviewUrl] = useState(null)
  const [error, setError] = useState('')
  const isSelfie = type === 'selfie'

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  const clearPreview = useCallback(() => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current)
    objectUrlRef.current = null
    setPreviewUrl(null)
  }, [])

  useEffect(() => {
    const handleReset = () => {
      stopCamera()
      clearPreview()
    }
    window.addEventListener('ayudirect:reset', handleReset)
    return () => {
      window.removeEventListener('ayudirect:reset', handleReset)
      stopCamera()
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current)
    }
  }, [clearPreview, stopCamera])

  useEffect(() => {
    if (mode === 'live' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch(() => setError('Camera preview could not start. Please use a fallback.'))
    }
  }, [mode])

  async function startCamera() {
    setError('')
    clearPreview()
    stopCamera()
    if (!window.isSecureContext && location.hostname !== 'localhost') {
      setError(CAMERA_MESSAGES.SecurityError)
      return
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('This browser does not support camera access. Choose a fallback below.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: isSelfie ? 'user' : 'environment' } },
        audio: false,
      })
      streamRef.current = stream
      setMode('live')
    } catch (cameraError) {
      setError(CAMERA_MESSAGES[cameraError.name] || 'The camera could not start. Choose a fallback below.')
      setMode('idle')
    }
  }

  function captureFrame() {
    const video = videoRef.current
    if (!video?.videoWidth) {
      setError('Camera is still starting. Try the capture button again.')
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d').drawImage(video, 0, 0)
    canvas.toBlob((blob) => {
      if (!blob) {
        setError('The frame could not be captured. Please use a fallback.')
        return
      }
      clearPreview()
      const url = URL.createObjectURL(blob)
      objectUrlRef.current = url
      setPreviewUrl(url)
      setMode('preview')
      stopCamera()
    }, 'image/jpeg', 0.82)
  }

  function chooseFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    stopCamera()
    clearPreview()
    const url = URL.createObjectURL(file)
    objectUrlRef.current = url
    setPreviewUrl(url)
    setError('')
    setMode('preview')
  }

  function useSampleCapture() {
    stopCamera()
    clearPreview()
    setError('')
    setMode('sample-preview')
  }

  function retake() {
    clearPreview()
    setMode('idle')
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  function confirm() {
    stopCamera()
    clearPreview()
    onConfirm({ method: mode === 'sample-preview' ? 'sample' : 'camera-or-file' })
  }

  const frameClasses = isSelfie
    ? 'absolute inset-x-[22%] inset-y-[10%] rounded-[50%] border-2 border-dashed border-white/90 shadow-[0_0_0_999px_rgba(0,0,0,0.12)]'
    : 'absolute inset-x-[8%] inset-y-[17%] rounded-xl border-2 border-dashed border-white/90 shadow-[0_0_0_999px_rgba(0,0,0,0.12)]'

  if (mode === 'live') {
    return (
      <div className="space-y-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900">
          <video ref={videoRef} muted playsInline className={`size-full object-cover ${isSelfie ? '-scale-x-100' : ''}`} aria-label="Live camera preview" />
          <div className={frameClasses} aria-hidden="true" />
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white"><span className="size-2 animate-pulse rounded-full bg-white" /> Camera active</span>
        </div>
        <button type="button" onClick={captureFrame} className="btn-primary"><Camera size={19} /> Capture photo</button>
        <button type="button" onClick={() => { stopCamera(); setMode('idle') }} className="btn-secondary"><VideoOff size={18} /> Cancel camera</button>
      </div>
    )
  }

  if (mode === 'preview' || mode === 'sample-preview') {
    return (
      <div className="space-y-3">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 to-civic-600">
          {previewUrl ? <img src={previewUrl} alt="Temporary capture preview; this image will not be stored" className="size-full object-cover" /> : (
            <div className="px-8 text-center text-white"><ShieldAlert className="mx-auto mb-3" size={36} /><p className="font-bold">Sample capture ready</p><p className="mt-1 text-xs text-blue-100">No image was captured or stored.</p></div>
          )}
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">Temporary preview only</span>
        </div>
        <button type="button" onClick={confirm} className="btn-primary"><Check size={19} /> Confirm {isSelfie ? 'selfie' : 'document'}</button>
        <button type="button" onClick={retake} className="btn-secondary"><RefreshCcw size={18} /> Retake or choose another</button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={startCamera} className="btn-primary"><Video size={19} /> Open {isSelfie ? 'front' : 'rear'} camera</button>
      <button type="button" onClick={() => inputRef.current?.click()} className="btn-secondary"><FileImage size={18} /> Choose image instead</button>
      <input ref={inputRef} type="file" accept="image/*" capture={isSelfie ? 'user' : 'environment'} onChange={chooseFile} className="sr-only" aria-label={`Choose ${isSelfie ? 'selfie' : 'document'} image`} />
      <button type="button" onClick={useSampleCapture} className="btn-secondary border-dashed text-civic-700"><ShieldAlert size={18} /> Use sample capture</button>
      {error && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">{error}</p>}
      <p className="text-xs leading-relaxed text-slate-500">Images stay in temporary browser memory for preview only and are discarded after confirmation or when you leave this step.</p>
    </div>
  )
}
