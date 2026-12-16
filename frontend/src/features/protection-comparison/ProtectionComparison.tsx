import { Activity, Shield } from 'lucide-react'
import FuturePreviewPanel from '../../components/common/FuturePreviewPanel'

export default function ProtectionComparison() {
  const methods = [
    'Baseline',
    'Fault injected',
    'Weight clipping',
    'Redundancy',
  ]
  const metrics = ['Accuracy', 'Wildfire recall', 'Model size']

  return (
    <div className="space-y-7">
      <header className="border-b border-white/[0.07] pb-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-satellite-blue">
          Mission / Reliability
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Fault protection comparison
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Compare baseline, fault-injected, and protected model performance
          after evaluation data and comparison services are connected.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {['Baseline accuracy', 'After fault injection', 'With protection'].map(
          (title) => (
            <article
              key={title}
              className="rounded-xl border border-white/[0.07] bg-space-900/80 p-4"
            >
              <p className="text-xs text-slate-500">{title}</p>
              <p className="mt-3 font-mono text-2xl text-slate-600">—</p>
              <p className="mt-1 text-[10px] text-slate-600">
                Awaiting evaluation
              </p>
            </article>
          ),
        )}
      </div>

      <FuturePreviewPanel
        title="Future protection comparison"
        description="Illustrative chart and metric layout only. No model evaluation results are available from the backend."
      >
        <div className="flex flex-wrap gap-2">
          {methods.map((method, index) => (
            <span
              key={method}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] ${
                index === 0
                  ? 'border-satellite-blue/15 bg-satellite-blue/[0.045] text-slate-300'
                  : 'border-white/[0.07] bg-white/[0.02] text-slate-500'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  index === 0 ? 'bg-satellite-blue/60' : 'bg-slate-600'
                }`}
              />
              {method}
            </span>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#080d19]/50 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-satellite-blue" />
            <h3 className="text-xs font-medium text-slate-300">
              Model performance by protection method
            </h3>
          </div>
          <div
            role="img"
            aria-label="Illustrative empty chart; no performance values are plotted"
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
                Measured chart data will appear here
              </p>
            </div>
          </div>
          <div className="mt-2 flex justify-between px-1 text-[9px] text-slate-600">
            <span>Baseline</span>
            <span>Fault injected</span>
            <span>Protected</span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06]">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-white/[0.025]">
              <tr>
                <th className="px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Model variant
                </th>
                {metrics.map((metric) => (
                  <th
                    key={metric}
                    className="px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                  >
                    {metric}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {methods.map((method) => (
                <tr key={method}>
                  <th className="px-4 py-3 text-xs font-medium text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <Shield size={13} className="text-slate-600" />
                      {method}
                    </span>
                  </th>
                  {metrics.map((metric) => (
                    <td
                      key={metric}
                      className="px-4 py-3 font-mono text-xs text-slate-600"
                    >
                      —
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FuturePreviewPanel>
    </div>
  )
}
