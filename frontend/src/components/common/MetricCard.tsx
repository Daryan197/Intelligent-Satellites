import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
}

export default function MetricCard({
  title,
  value,
  description,
  icon: Icon,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-space-700 bg-space-900 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <Icon size={20} className="text-satellite-blue" />
      </div>
      <h2 className="mt-4 text-3xl font-semibold text-white">{value}</h2>
      <p className="mt-2 text-xs text-slate-500">{description}</p>
    </div>
  )
}
