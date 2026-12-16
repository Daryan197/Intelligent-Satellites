import type { ReactNode } from 'react'
import { Eye } from 'lucide-react'

interface FuturePreviewPanelProps {
  title: string
  description: string
  children: ReactNode
}

export default function FuturePreviewPanel({
  title,
  description,
  children,
}: FuturePreviewPanelProps) {
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-space-900/80 p-5 shadow-xl shadow-black/10 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-white/[0.06] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500">
            {description}
          </p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-satellite-blue/15 bg-satellite-blue/[0.05] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-satellite-blue">
          <Eye size={12} />
          Preview only
        </span>
      </div>
      <div className="pt-5">{children}</div>
    </section>
  )
}
