import { useEffect, useId, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  CloudUpload,
  Flame,
  Image,
  LoaderCircle,
  MapPin,
  ScanSearch,
  Trash2,
} from 'lucide-react'
import { getApiErrorMessage, predictWildfire } from '../../services/api'
import type { WildfirePrediction } from '../../types'

const maxImageSizeBytes = 20 * 1024 * 1024
const acceptedImageTypes = ['image/jpeg', 'image/png', 'image/webp']

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(0)} KB`
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

export default function WildfireMonitoring() {
  const fileInputId = useId()
  const [selectedImage, setSelectedImage] = useState<{
    file: File
    previewUrl: string
  } | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<WildfirePrediction | null>(null)
  const [analysisError, setAnalysisError] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const analysisController = useRef<AbortController | null>(null)
  const imageFile = selectedImage?.file ?? null
  const previewUrl = selectedImage?.previewUrl ?? null

  useEffect(() => {
    if (!selectedImage) return
    return () => URL.revokeObjectURL(selectedImage.previewUrl)
  }, [selectedImage])

  useEffect(() => () => analysisController.current?.abort(), [])

  function selectImage(file: File | undefined) {
    if (!file) return

    if (!acceptedImageTypes.includes(file.type)) {
      setErrorMessage('Choose a JPG, PNG, or WebP image.')
      return
    }

    if (file.size > maxImageSizeBytes) {
      setErrorMessage('The image must be smaller than 20 MB.')
      return
    }

    analysisController.current?.abort()
    analysisController.current = null
    setSelectedImage({
      file,
      previewUrl: URL.createObjectURL(file),
    })
    setErrorMessage(null)
    setPrediction(null)
    setAnalysisError(null)
    setIsAnalyzing(false)
  }

  function clearImage() {
    analysisController.current?.abort()
    analysisController.current = null
    setSelectedImage(null)
    setErrorMessage(null)
    setPrediction(null)
    setAnalysisError(null)
    setIsAnalyzing(false)
  }

  async function runAnalysis() {
    if (!imageFile || isAnalyzing) return

    const controller = new AbortController()
    analysisController.current?.abort()
    analysisController.current = controller
    setIsAnalyzing(true)
    setAnalysisError(null)
    setPrediction(null)

    try {
      const result = await predictWildfire(imageFile, controller.signal)
      if (!controller.signal.aborted) setPrediction(result)
    } catch (error: unknown) {
      if (!controller.signal.aborted) {
        setAnalysisError(getApiErrorMessage(error))
      }
    } finally {
      if (!controller.signal.aborted) {
        analysisController.current = null
        setIsAnalyzing(false)
      }
    }
  }

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-satellite-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-satellite-blue" />
            Mission / Operations
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Wildfire monitoring
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Submit satellite or aerial imagery to the backend for wildfire
            classification using the loaded INT8 model.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-satellite-blue/15 bg-satellite-blue/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-satellite-blue">
          <span className="h-1.5 w-1.5 rounded-full bg-satellite-blue" />
          AI inference enabled
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(310px,0.8fr)]">
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-space-900/80 shadow-xl shadow-black/10">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-satellite-blue/10 text-satellite-blue">
                <Image size={17} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">
                  Satellite imagery
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Analyze with AI · JPG, PNG, WebP · up to 20 MB
                </p>
              </div>
            </div>
            {imageFile && (
              <button
                type="button"
                onClick={clearImage}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs text-slate-400 transition hover:bg-satellite-red/10 hover:text-satellite-red"
              >
                <Trash2 size={14} />
                <span className="hidden sm:inline">Remove image</span>
              </button>
            )}
          </div>

          <div className="p-4 sm:p-6">
            {previewUrl && imageFile ? (
              <div className="space-y-4">
                <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-[#080d19] p-3 sm:min-h-[340px]">
                  <img
                    src={previewUrl}
                    alt={`Uploaded satellite image: ${imageFile.name}`}
                    className="max-h-[440px] w-full rounded-lg object-contain"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-space-950/85 px-2.5 py-1.5 text-[10px] font-medium text-slate-300 backdrop-blur">
                    <CheckCircle2 size={12} className="text-satellite-green" />
                    Image ready
                  </div>
                </div>
                <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Image size={16} className="shrink-0 text-slate-500" />
                    <span className="truncate text-xs text-slate-300">
                      {imageFile.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-slate-500">
                    {formatFileSize(imageFile.size)}
                  </span>
                </div>
              </div>
            ) : (
              <div
                className={`flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-colors sm:min-h-[380px] ${
                  isDragging
                    ? 'border-satellite-blue/60 bg-satellite-blue/[0.07]'
                    : 'border-white/[0.13] bg-[#080d19]/55 hover:border-satellite-blue/30'
                }`}
                onDragOver={(event) => {
                  event.preventDefault()
                  setIsDragging(true)
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                  event.preventDefault()
                  setIsDragging(false)
                  selectImage(event.dataTransfer.files[0])
                }}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-satellite-blue/15 bg-satellite-blue/[0.07] text-satellite-blue shadow-[0_0_30px_rgba(56,189,248,0.08)]">
                  <CloudUpload size={25} strokeWidth={1.6} />
                </div>
                <h3 className="text-sm font-semibold text-slate-200">
                  Drop an image to inspect
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
                  Choose satellite or aerial imagery to preview it in this
                  browser. The image is sent to the backend only when you run
                  analysis.
                </p>
                <label
                  htmlFor={fileInputId}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-satellite-blue/25 bg-satellite-blue/[0.09] px-4 py-2.5 text-xs font-medium text-satellite-blue transition hover:border-satellite-blue/45 hover:bg-satellite-blue/[0.14]"
                >
                  <Image size={15} />
                  Browse files
                </label>
                <input
                  id={fileInputId}
                  type="file"
                  accept={acceptedImageTypes.join(',')}
                  className="sr-only"
                  onChange={(event) => {
                    selectImage(event.currentTarget.files?.[0])
                    event.currentTarget.value = ''
                  }}
                />
                <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-600">
                  JPG / PNG / WEBP
                </p>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-lg border border-satellite-red/15 bg-satellite-red/[0.06] px-3 py-2.5 text-xs text-satellite-red"
              >
                <AlertCircle size={15} />
                {errorMessage}
              </div>
            )}

            {imageFile && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-satellite-orange/15 bg-satellite-orange/[0.045] px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    size={15}
                    className="mt-0.5 shrink-0 text-satellite-orange"
                  />
                  <p className="text-xs leading-5 text-slate-400">
                    The selected image is ready to send to the wildfire model.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void runAnalysis()}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-2 rounded-lg border border-satellite-blue/20 bg-satellite-blue/[0.08] px-3 py-2 text-[11px] font-medium text-satellite-blue transition hover:border-satellite-blue/40 hover:bg-satellite-blue/[0.13] disabled:cursor-wait disabled:opacity-60"
                >
                  {isAnalyzing ? (
                    <LoaderCircle size={14} className="animate-spin" />
                  ) : (
                    <ScanSearch size={14} />
                  )}
                  {isAnalyzing ? 'Analyzing…' : 'Run analysis'}
                </button>
              </div>
            )}
          </div>
        </section>

        <div className="grid content-start gap-5">
          <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-500">
                  Model output
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white">
                  AI prediction
                </h2>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-satellite-orange/10 text-satellite-orange">
                <Flame size={17} />
              </div>
            </div>

            <div
              aria-live="polite"
              className={`mt-5 rounded-xl border px-4 py-6 ${
                prediction
                  ? 'border-satellite-green/15 bg-satellite-green/[0.035]'
                  : 'border-dashed border-white/[0.1] bg-[#080d19]/45'
              }`}
            >
              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] ${
                  isAnalyzing ? 'text-satellite-blue' : 'text-slate-600'
                }`}
              >
                {isAnalyzing ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <ScanSearch size={17} />
                )}
              </div>
              <p className="mt-3 text-center text-xs font-medium text-slate-200">
                {isAnalyzing
                  ? 'Analyzing image…'
                  : prediction
                    ? prediction.prediction
                    : analysisError
                      ? 'Analysis failed'
                      : 'No prediction available'}
              </p>
              <p className="mx-auto mt-1.5 max-w-xs text-center text-[11px] leading-5 text-slate-500">
                {isAnalyzing
                  ? 'The backend is running the image through the wildfire model.'
                  : prediction
                    ? `Classified by ${prediction.model}.`
                    : analysisError
                      ? analysisError
                      : 'Upload an image and run analysis to see the model prediction.'}
              </p>
            </div>

            <dl className="mt-5 divide-y divide-white/[0.06]">
              <div className="flex items-center justify-between py-3">
                <dt className="text-xs text-slate-500">Classification</dt>
                <dd
                  className={`text-xs ${
                    prediction?.prediction === 'Wildfire'
                      ? 'text-satellite-orange'
                      : prediction
                        ? 'text-satellite-green'
                        : 'text-slate-600'
                  }`}
                >
                  {prediction?.prediction ?? '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-xs text-slate-500">Confidence</dt>
                <dd className="font-mono text-xs text-slate-300">
                  {prediction ? `${prediction.confidence.toFixed(2)}%` : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-xs text-slate-500">Wildfire probability</dt>
                <dd className="font-mono text-xs text-slate-300">
                  {prediction
                    ? `${prediction.wildfire_probability.toFixed(2)}%`
                    : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-xs text-slate-500">Model</dt>
                <dd className="text-xs text-slate-300">
                  {prediction?.model ?? '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-xs text-slate-500">Coordinates</dt>
                <dd className="inline-flex items-center gap-1 text-xs text-slate-600">
                  <MapPin size={12} />—
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-500">
                  Geospatial view
                </p>
                <h2 className="mt-2 text-sm font-semibold text-white">
                  Detection map
                </h2>
              </div>
              <MapPin size={16} className="text-slate-500" />
            </div>
            <div className="relative mt-4 flex min-h-36 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#080d19]/65 px-4 py-6 text-center">
              <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-space-900 text-slate-500">
                <MapPin size={15} />
              </div>
              <p className="relative mt-3 text-[11px] font-medium text-slate-400">
                No geolocated detections
              </p>
              <p className="relative mt-1 text-[10px] text-slate-600">
                Map points appear when results include coordinates.
              </p>
            </div>
          </section>
        </div>
      </div>

      <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 shadow-xl shadow-black/10">
        <div className="flex flex-col gap-3 border-b border-white/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-500">
              Observation log
            </p>
            <h2 className="mt-1.5 text-sm font-semibold text-white">
              Recent detections
            </h2>
          </div>
          <span className="w-fit rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[10px] text-slate-500">
            No live feed connected
          </span>
        </div>
        <div className="grid grid-cols-[1.4fr_0.8fr_0.7fr_0.8fr] gap-3 border-b border-white/[0.05] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600 sm:px-6">
          <span>Observation</span>
          <span>Class</span>
          <span className="hidden sm:block">Confidence</span>
          <span>Location</span>
        </div>
        <div className="px-5 py-8 text-center sm:px-6">
          <p className="text-xs text-slate-500">
            The prediction API returns one result per request; it does not
            provide a saved detection feed.
          </p>
          <p className="mt-1.5 text-[10px] text-slate-600">
            This result is not persisted as detection history.
          </p>
        </div>
      </section>
    </div>
  )
}
