import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Cpu,
  Flame,
  FlaskConical,
  Images,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import MetricCard from '../../components/common/MetricCard'
import useModelInfo from '../../hooks/useModelInfo'

export default function Overview() {
  const { modelInfo, isLoading, errorMessage } = useModelInfo()

  return (
    <div className="space-y-8">
      <header>
        <p className="mb-2 text-sm text-satellite-blue">
          Mission Control / Overview
        </p>
        <h1 className="text-3xl font-bold text-white">
          Satellite Monitoring Dashboard
        </h1>
        <p className="mt-2 text-slate-400">
          Wildfire detection and radiation fault-tolerance research.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Images Analyzed"
          value="—"
          description="No analysis-count API available"
          icon={Images}
        />
        <MetricCard
          title="Wildfire Detections"
          value="—"
          description="No persisted detection feed"
          icon={Flame}
        />
        <MetricCard
          title="Wildfire Recall"
          value="N/A"
          description="No evaluation metrics available"
          icon={BrainCircuit}
        />
        <MetricCard
          title="Experiments"
          value="—"
          description="No experiment API available"
          icon={FlaskConical}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-space-700 bg-space-900 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Active Model</h2>
            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] ${
                modelInfo
                  ? 'border-satellite-green/20 bg-satellite-green/[0.06] text-satellite-green'
                  : 'border-satellite-orange/20 bg-satellite-orange/[0.06] text-satellite-orange'
              }`}
            >
              {isLoading
                ? 'Checking model'
                : modelInfo?.trained
                  ? 'Model ready'
                  : 'Unavailable'}
            </span>
          </div>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Architecture</span>
              <span>{modelInfo?.architecture ?? '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Precision</span>
              <span>{modelInfo?.precision ?? '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Model</span>
              <span className="max-w-[60%] truncate text-right">
                {modelInfo?.name ?? (isLoading ? 'Loading…' : 'Unavailable')}
              </span>
            </div>
            {modelInfo && (
              <div className="flex justify-between">
                <span className="text-slate-400">Artifact size</span>
                <span>{modelInfo.sizeMB.toFixed(2)} MB</span>
              </div>
            )}
          </div>
          {errorMessage && (
            <p
              role="alert"
              className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-satellite-orange"
            >
              Could not load model information: {errorMessage}
            </p>
          )}
        </section>

        <section className="rounded-xl border border-space-700 bg-space-900 p-6">
          <h2 className="text-lg font-semibold">Recent Experiments</h2>
          <div className="py-10 text-center text-slate-500">
            The backend does not expose experiment history yet.
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-space-700 bg-space-900 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-satellite-blue">
              Connected services
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              What the backend can do
            </h2>
          </div>
          <span className="w-fit rounded-full border border-satellite-green/15 bg-satellite-green/[0.05] px-2.5 py-1 text-[10px] font-medium text-satellite-green">
            3 supported API routes
          </span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <article className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-satellite-green/10 text-satellite-green">
              <Activity size={17} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-100">
              Service health
            </h3>
            <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">
              Checks whether the FastAPI service is reachable. The live status
              appears in the dashboard header.
            </p>
            <p className="mt-3 font-mono text-[10px] text-slate-600">
              GET /api/health
            </p>
          </article>

          <article className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-satellite-blue/10 text-satellite-blue">
              <Cpu size={17} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-100">
              Model information
            </h3>
            <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">
              {modelInfo
                ? `${modelInfo.name} · ${modelInfo.architecture} · ${modelInfo.precision}`
                : errorMessage
                  ? 'Model information could not be loaded.'
                  : 'Loading model information…'}
            </p>
            <p className="mt-3 font-mono text-[10px] text-slate-600">
              GET /api/model/info
            </p>
          </article>

          <article className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-satellite-orange/10 text-satellite-orange">
              <Flame size={17} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-100">
              Wildfire image inference
            </h3>
            <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">
              Classifies an uploaded image and returns the predicted class,
              confidence, and wildfire probability.
            </p>
            <Link
              to="/monitoring"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-satellite-blue transition hover:text-white"
            >
              Analyze an image
              <ArrowRight size={13} />
            </Link>
            <p className="mt-2 font-mono text-[10px] text-slate-600">
              POST /api/predict
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-xl border border-space-700 bg-space-900 p-6">
        <h2 className="text-lg font-semibold">Project Overview</h2>
        <p className="mt-3 leading-relaxed text-slate-400">
          This project investigates how radiation-induced bit flips affect
          quantized machine learning models used for onboard wildfire detection.
          Weight clipping and redundancy will be evaluated to determine their
          effectiveness in improving model reliability.
        </p>
      </section>
    </div>
  )
}
