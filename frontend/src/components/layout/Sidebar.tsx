import { NavLink } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Satellite,
} from 'lucide-react'
import { navigationGroups, projectStatus } from './navigation'

interface SidebarProps {
  isOpen: boolean
  isCollapsed: boolean
  onNavigate: () => void
  onToggleCollapsed: () => void
}

export default function Sidebar({
  isOpen,
  isCollapsed,
  onNavigate,
  onToggleCollapsed,
}: SidebarProps) {
  const StatusIcon = projectStatus.icon

  return (
    <aside
      id="dashboard-sidebar"
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/[0.07] bg-[#0c1422] px-4 py-5 shadow-2xl shadow-black/30 transition-[transform,width] duration-300 md:translate-x-0 ${
        isCollapsed ? 'md:w-20' : 'md:w-72'
      } ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      aria-label="Primary navigation"
    >
      <div
        className={`mb-9 flex items-center ${
          isCollapsed
            ? 'justify-center md:flex-col md:gap-3'
            : 'justify-between gap-2'
        }`}
      >
        <div
          className={`flex min-w-0 items-center gap-3 ${
            isCollapsed ? 'md:justify-center' : ''
          }`}
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-satellite-blue/20 bg-satellite-blue/[0.09] text-satellite-blue shadow-[0_0_24px_rgba(56,189,248,0.12)]">
            <Satellite size={23} strokeWidth={1.8} />
            <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0c1422] bg-satellite-green" />
          </div>
          <div className={`min-w-0 ${isCollapsed ? 'md:hidden' : ''}`}>
            <p className="truncate text-sm font-semibold tracking-wide text-white">
              Intelligent Satellites
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Radiation fault research
            </p>
          </div>
        </div>
        <button
          type="button"
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:border-satellite-blue/25 hover:bg-satellite-blue/[0.07] hover:text-satellite-blue md:flex"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-controls="dashboard-sidebar"
          aria-expanded={!isCollapsed}
          onClick={onToggleCollapsed}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div className="mb-5 flex items-center justify-between px-3">
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 ${
            isCollapsed ? 'md:sr-only' : ''
          }`}
        >
          Mission control
        </p>
        <span
          className={`rounded-md border border-white/[0.07] px-1.5 py-0.5 font-mono text-[9px] text-slate-500 ${
            isCollapsed ? 'md:hidden' : ''
          }`}
        >
          IS-01
        </span>
      </div>

      <nav className="flex-1 space-y-6" aria-label="Dashboard sections">
        {navigationGroups.map((group) => (
          <div key={group.label}>
            <p
              className={`mb-2 px-3 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-600 ${
                isCollapsed ? 'md:sr-only' : ''
              }`}
            >
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  title={isCollapsed ? item.name : undefined}
                  aria-label={item.name}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-satellite-blue/[0.11] text-satellite-blue shadow-[inset_0_0_0_1px_rgba(56,189,248,0.12)]'
                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                    } ${isCollapsed ? 'md:justify-center md:px-0' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute -left-4 h-6 w-[2px] rounded-r bg-satellite-blue shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
                      )}
                      <item.icon
                        size={17}
                        strokeWidth={isActive ? 2 : 1.7}
                        className={
                          isActive
                            ? 'text-satellite-blue'
                            : 'text-slate-500 transition-colors group-hover:text-slate-300'
                        }
                      />
                      <span
                        className={`flex-1 ${isCollapsed ? 'md:sr-only' : ''}`}
                      >
                        {item.name}
                      </span>
                      {isActive && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full bg-satellite-blue shadow-[0_0_8px_rgba(56,189,248,0.8)] ${
                            isCollapsed ? 'md:hidden' : ''
                          }`}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div
        className={`mt-6 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.045] to-transparent p-3.5 ${
          isCollapsed ? 'md:p-2' : ''
        }`}
        title={
          isCollapsed
            ? `${projectStatus.label}: ${projectStatus.detail}`
            : undefined
        }
      >
        <div
          className={`flex items-start gap-3 ${
            isCollapsed ? 'md:justify-center' : ''
          }`}
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-satellite-orange/10 text-satellite-orange">
            <StatusIcon size={16} />
          </div>
          <div className={`min-w-0 flex-1 ${isCollapsed ? 'md:hidden' : ''}`}>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-satellite-orange" />
              <p className="text-xs font-medium text-slate-200">
                {projectStatus.label}
              </p>
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
              {projectStatus.detail}
            </p>
          </div>
          <ArrowUpRight
            size={13}
            className={`text-slate-600 ${isCollapsed ? 'md:hidden' : ''}`}
          />
        </div>
      </div>
    </aside>
  )
}
