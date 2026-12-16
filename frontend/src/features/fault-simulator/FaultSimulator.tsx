import { useState } from 'react'
import {
  AlertCircle,
  Atom,
  Check,
  ChevronDown,
  Dices,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Zap,
} from 'lucide-react'
import FuturePreviewPanel from '../../components/common/FuturePreviewPanel'
import useModelInfo from '../../hooks/useModelInfo'
import type {
  ExperimentConfig,
  FaultInjectionMode,
  ProtectionTechnique,
} from '../../types'

const bitFlipRates = [
  { value: 1e-6, label: '1 × 10⁻⁶', percentage: '0.0001%' },
  { value: 1e-5, label: '1 × 10⁻⁵', percentage: '0.001%' },
  { value: 1e-4, label: '1 × 10⁻⁴', percentage: '0.01%' },
  { value: 1e-3, label: '1 × 10⁻³', percentage: '0.1%' },
  { value: 1e-2, label: '1 × 10⁻²', percentage: '1%' },
]

const bitPositions = Array.from({ length: 8 }, (_, position) => position)

const initialConfig: ExperimentConfig = {
  modelId: '',
  bitFlipProbability: 1e-4,
  bitPositions: [0],
  affectedLayers: [],
  injectionMode: 'random',
  protection: 'none',
  randomSeed: 42,
}

const injectionModes: {
  value: FaultInjectionMode
  title: string
  description: string
}[] = [
  {
    value: 'random',
    title: 'Random',
    description: 'Select bit flips stochastically',
  },
  {
    value: 'targeted',
    title: 'Targeted',
    description: 'Focus on selected bit positions',
  },
]

const protections: {
  value: ProtectionTechnique
  title: string
  description: string
}[] = [
  {
    value: 'none',
    title: 'None',
    description: 'Unprotected baseline',
  },
  {
    value: 'weight-clipping',
    title: 'Weight clipping',
    description: 'Clamp corrupted values',
  },
  {
    value: 'redundancy',
    title: 'Redundancy',
    description: 'Compare repeated predictions',
  },
]

function formatProbability(probability: number) {
  return probability.toExponential(0)
}

function percentageForProbability(probability: number) {
  return `${Number((probability * 100).toPrecision(4))}%`
}

export default function FaultSimulator() {
  const [config, setConfig] = useState<ExperimentConfig>(initialConfig)
  const {
    modelInfo,
    isLoading: isModelLoading,
    errorMessage: modelError,
  } = useModelInfo()

  function updateConfig<Key extends keyof ExperimentConfig>(
    key: Key,
    value: ExperimentConfig[Key],
  ) {
    setConfig((current) => ({ ...current, [key]: value }))
  }

  function toggleBitPosition(position: number) {
    const nextPositions = config.bitPositions.includes(position)
      ? config.bitPositions.filter((bit) => bit !== position)
      : [...config.bitPositions, position].sort((a, b) => a - b)

    updateConfig('bitPositions', nextPositions)
  }

  function setInjectionMode(value: FaultInjectionMode) {
    updateConfig('injectionMode', value)
  }

  function setProtection(value: ProtectionTechnique) {
    updateConfig('protection', value)
  }

  const selectedRate = bitFlipRates.find(
    (rate) => rate.value === config.bitFlipProbability,
  )

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-satellite-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-satellite-blue" />
            Mission / Reliability
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Radiation fault simulator
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Configure single-event upset parameters for quantized model
            experiments. Settings update locally and are not submitted.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-satellite-orange/15 bg-satellite-orange/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-satellite-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-satellite-orange" />
          Simulation unavailable
        </div>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.75fr)]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 shadow-xl shadow-black/10">
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-satellite-blue/10 text-satellite-blue">
                <SlidersHorizontal size={17} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">
                  Experiment configuration
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Define the model and injected fault parameters
                </p>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div>
                <label
                  htmlFor="model-select"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Quantized model
                </label>
                <div className="relative">
                  <select
                    id="model-select"
                    value={config.modelId || modelInfo?.id || ''}
                    disabled={isModelLoading || !modelInfo}
                    onChange={(event) =>
                      updateConfig('modelId', event.currentTarget.value)
                    }
                    className="h-11 w-full appearance-none rounded-xl border border-white/[0.08] bg-[#080d19]/70 px-3.5 pr-10 text-xs text-slate-200 outline-none disabled:text-slate-500"
                  >
                    <option value="">
                      {isModelLoading
                        ? 'Loading model information…'
                        : modelInfo
                          ? 'Select a model'
                          : 'Model information unavailable'}
                    </option>
                    {modelInfo && (
                      <option value={modelInfo.id}>
                        {modelInfo.name} · {modelInfo.precision}
                      </option>
                    )}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600"
                  />
                </div>
                <p
                  className={`mt-2 text-[10px] ${
                    modelError ? 'text-satellite-orange' : 'text-slate-600'
                  }`}
                >
                  {modelError
                    ? `Unable to load model information: ${modelError}`
                    : modelInfo
                      ? `${modelInfo.architecture} · ${modelInfo.sizeMB.toFixed(2)} MB · available for prediction`
                      : 'Loading model details from the backend.'}
                </p>
              </div>

              <div>
                <label
                  htmlFor="fault-rate"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Bit-flip probability
                </label>
                <div className="relative">
                  <select
                    id="fault-rate"
                    value={config.bitFlipProbability}
                    onChange={(event) =>
                      updateConfig(
                        'bitFlipProbability',
                        Number(event.currentTarget.value),
                      )
                    }
                    className="h-11 w-full appearance-none rounded-xl border border-white/[0.09] bg-[#080d19]/70 px-3.5 pr-10 text-xs text-slate-200 outline-none transition focus:border-satellite-blue/40 focus:ring-2 focus:ring-satellite-blue/10"
                  >
                    {bitFlipRates.map((rate) => (
                      <option key={rate.value} value={rate.value}>
                        {rate.label} · {rate.percentage}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                  Probability of an individual bit being flipped. The percent
                  shown is the equivalent probability per bit.
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-300">
                    Injection mode
                  </p>
                  <span className="text-[10px] text-slate-600">
                    How faults are selected
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {injectionModes.map((mode) => {
                    const selected = config.injectionMode === mode.value

                    return (
                      <button
                        key={mode.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setInjectionMode(mode.value)}
                        className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? 'border-satellite-blue/30 bg-satellite-blue/[0.07]'
                            : 'border-white/[0.07] bg-white/[0.015] hover:border-white/[0.13] hover:bg-white/[0.035]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-satellite-blue bg-satellite-blue text-space-950'
                              : 'border-slate-600'
                          }`}
                        >
                          {selected && <Check size={10} strokeWidth={3} />}
                        </span>
                        <span>
                          <span className="block text-xs font-medium text-slate-200">
                            {mode.title}
                          </span>
                          <span className="mt-1 block text-[10px] leading-relaxed text-slate-500">
                            {mode.description}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 flex w-full flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-300">
                  Bit positions
                  <span className="text-[10px] font-normal text-slate-600">
                    {config.bitPositions.length} selected · 8-bit weights
                  </span>
                </legend>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {bitPositions.map((position) => {
                    const selected = config.bitPositions.includes(position)
                    const inputId = `bit-position-${position}`

                    return (
                      <label
                        key={position}
                        htmlFor={inputId}
                        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border px-2 py-3 transition ${
                          selected
                            ? 'border-satellite-blue/25 bg-satellite-blue/[0.06] text-satellite-blue'
                            : 'border-white/[0.07] bg-white/[0.015] text-slate-500 hover:border-white/[0.13]'
                        }`}
                      >
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleBitPosition(position)}
                          className="sr-only"
                        />
                        <span className="font-mono text-xs">{position}</span>
                        <span className="text-[9px] uppercase tracking-wider">
                          Bit
                        </span>
                      </label>
                    )
                  })}
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-slate-600">
                  Select one or more positions. Position 0 is the least
                  significant bit.
                </p>
              </fieldset>

              <div className="border-t border-white/[0.06] pt-5">
                <div className="max-w-sm">
                  <label
                    htmlFor="random-seed"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Random seed
                  </label>
                  <div className="relative">
                    <Dices
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      id="random-seed"
                      type="number"
                      min="0"
                      max="4294967295"
                      step="1"
                      value={config.randomSeed}
                      onChange={(event) =>
                        updateConfig(
                          'randomSeed',
                          Math.max(
                            0,
                            Math.min(
                              4294967295,
                              Math.floor(
                                Number(event.currentTarget.value) || 0,
                              ),
                            ),
                          ),
                        )
                      }
                      className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#080d19]/70 pl-10 pr-3.5 font-mono text-xs text-slate-200 outline-none transition focus:border-satellite-blue/40 focus:ring-2 focus:ring-satellite-blue/10"
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-slate-600">
                    Reuse a seed for reproducible random runs.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-500">
                  Configuration
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white">
                  Run summary
                </h2>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-satellite-blue/10 text-satellite-blue">
                <Atom size={17} />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#080d19]/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500">
                  Bit-flip probability
                </span>
                <span className="font-mono text-xs font-medium text-satellite-blue">
                  {formatProbability(config.bitFlipProbability)}
                </span>
              </div>
              <p className="mt-2 text-right font-mono text-[10px] text-slate-600">
                {selectedRate?.percentage ??
                  percentageForProbability(config.bitFlipProbability)}
              </p>
            </div>

            <dl className="mt-4 divide-y divide-white/[0.06]">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-slate-500">Model</dt>
                <dd className="max-w-[60%] truncate text-right text-xs text-slate-300">
                  {modelInfo
                    ? modelInfo.name
                    : isModelLoading
                      ? 'Loading…'
                      : 'Unavailable'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-slate-500">Injection</dt>
                <dd className="text-xs capitalize text-slate-300">
                  {config.injectionMode}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-slate-500">Selected bits</dt>
                <dd className="max-w-[55%] truncate font-mono text-right text-xs text-slate-300">
                  {config.bitPositions.length
                    ? config.bitPositions.join(', ')
                    : 'None'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-slate-500">Protection</dt>
                <dd className="text-right text-xs text-slate-300">
                  {protections.find(
                    (protection) => protection.value === config.protection,
                  )?.title ?? 'None'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-slate-500">Random seed</dt>
                <dd className="font-mono text-xs text-slate-300">
                  {config.randomSeed}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled
              title="Simulation requires a backend experiment endpoint"
              className="mt-5 inline-flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.035] text-xs font-medium text-slate-600"
            >
              <Zap size={15} />
              Run simulation
            </button>
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-satellite-orange/10 bg-satellite-orange/[0.04] px-3 py-2.5">
              <AlertCircle
                size={14}
                className="mt-0.5 shrink-0 text-satellite-orange"
              />
              <p className="text-[10px] leading-relaxed text-slate-500">
                {modelInfo
                  ? 'The model is available. Fault-injection runs need an experiment endpoint, which is not implemented yet.'
                  : 'Model information could not be loaded. A working backend is required before configuring a run.'}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-satellite-green/10 text-satellite-green">
                <Shield size={15} />
              </div>
              <div>
                <h2 className="text-xs font-semibold text-slate-200">
                  Protection methods
                </h2>
                <p className="mt-0.5 text-[10px] text-slate-600">
                  Available configuration options
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {protections.map((protection) => (
                <button
                  key={protection.value}
                  type="button"
                  onClick={() => setProtection(protection.value)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                    config.protection === protection.value
                      ? 'border-satellite-green/20 bg-satellite-green/[0.045]'
                      : 'border-transparent hover:bg-white/[0.025]'
                  }`}
                >
                  <span>
                    <span className="block text-[11px] font-medium text-slate-300">
                      {protection.title}
                    </span>
                    <span className="mt-1 block text-[10px] text-slate-600">
                      {protection.description}
                    </span>
                  </span>
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full border ${
                      config.protection === protection.value
                        ? 'border-satellite-green bg-satellite-green shadow-[0_0_8px_rgba(52,211,153,0.4)]'
                        : 'border-slate-700'
                    }`}
                  />
                </button>
              ))}
            </div>
          </section>

          <button
            type="button"
            onClick={() =>
              setConfig({
                ...initialConfig,
                modelId: modelInfo?.id ?? '',
                bitPositions: [...initialConfig.bitPositions],
              })
            }
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] text-xs font-medium text-slate-400 transition hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-slate-200"
          >
            <RotateCcw size={14} />
            Reset configuration
          </button>
        </aside>
      </div>

      <FuturePreviewPanel
        title="Future simulation results"
        description="This is the planned results layout. Values will appear only after a real experiment endpoint runs the selected configuration."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            'Baseline accuracy',
            'After fault injection',
            'With selected protection',
          ].map((title) => (
            <article
              key={title}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
            >
              <p className="text-xs text-slate-500">{title}</p>
              <p className="mt-3 font-mono text-2xl text-slate-600">—</p>
              <p className="mt-1 text-[10px] text-slate-600">
                No simulation data
              </p>
            </article>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#080d19]/50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-medium text-slate-300">
              Model performance across protection stages
            </h3>
            <span className="text-[9px] uppercase tracking-[0.12em] text-slate-600">
              No values plotted
            </span>
          </div>
          <div
            role="img"
            aria-label="Illustrative empty chart; no simulation results are plotted"
            className="relative mt-4 h-48 overflow-hidden rounded-lg border border-white/[0.04]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col justify-between"
            >
              {[0, 1, 2, 3].map((line) => (
                <span
                  key={line}
                  className="block border-t border-dashed border-white/[0.07]"
                />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="rounded-lg border border-white/[0.07] bg-space-900/90 px-4 py-2 text-center text-[10px] text-slate-500">
                Simulation results will appear here
              </p>
            </div>
          </div>
          <div className="mt-2 flex justify-between px-1 text-[9px] text-slate-600">
            <span>Baseline</span>
            <span>Faulted</span>
            <span>Protected</span>
          </div>
        </div>
      </FuturePreviewPanel>
    </div>
  )
}
