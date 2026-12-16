import { Download, Filter, Search } from 'lucide-react'
import FuturePreviewPanel from '../../components/common/FuturePreviewPanel'

export default function ExperimentHistory() {
  const summaryCards = ['Total runs', 'Completed runs', 'Failed runs']
  const columns = [
    'Run',
    'Date',
    'Model',
    'Bit-flip rate',
    'Protection',
    'Status',
  ]

  return (
    <div className="space-y-7">
      <header className="border-b border-white/[0.07] pb-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-satellite-blue">
          Mission / Reliability
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Experiment history
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Review saved radiation fault runs, configurations, and measured
          performance when experiment services are available.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {summaryCards.map((title) => (
          <article
            key={title}
            className="rounded-xl border border-white/[0.07] bg-space-900/80 p-4"
          >
            <p className="text-xs text-slate-500">{title}</p>
            <p className="mt-3 font-mono text-2xl text-slate-600">—</p>
            <p className="mt-1 text-[10px] text-slate-600">No live data</p>
          </article>
        ))}
      </div>

      <FuturePreviewPanel
        title="Future experiment log"
        description="Illustrative table layout only. The backend does not save or return experiment history."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-xs">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
            />
            <input
              aria-label="Search experiment preview"
              disabled
              placeholder="Search runs"
              className="h-10 w-full rounded-lg border border-white/[0.07] bg-[#080d19]/60 pl-9 pr-3 text-xs text-slate-500 placeholder:text-slate-600"
            />
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              disabled
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.07] px-3 text-xs text-slate-600"
            >
              <Filter size={13} />
              Filter
            </button>
            <button
              type="button"
              disabled
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.07] px-3 text-xs text-slate-600"
            >
              <Download size={13} />
              Export
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06]">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-white/[0.025]">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody aria-hidden="true" className="divide-y divide-white/[0.04]">
              {[0, 1, 2].map((row) => (
                <tr key={row}>
                  {columns.map((column, index) => (
                    <td key={column} className="px-4 py-4">
                      <span
                        className={`block h-2.5 rounded bg-white/[0.055] ${
                          index === 0 ? 'w-24' : index < 3 ? 'w-20' : 'w-14'
                        }`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[10px] text-slate-600">
          Shaded rows are layout placeholders, not saved experiment records.
        </p>
      </FuturePreviewPanel>
    </div>
  )
}
