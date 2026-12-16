import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ChevronRight, Menu, Satellite, X } from 'lucide-react'
import Sidebar from './Sidebar'
import BackendStatus from './BackendStatus'
import { navigationItems } from './navigation'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const activeItem =
    navigationItems.find((item) => item.path === location.pathname) ??
    navigationItems[0]

  return (
    <div className="min-h-screen bg-space-950 text-slate-200">
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onNavigate={() => setSidebarOpen(false)}
        onToggleCollapsed={() => setSidebarCollapsed((collapsed) => !collapsed)}
      />

      <div
        className={`min-h-screen transition-[padding] duration-300 ${
          sidebarCollapsed ? 'md:pl-20' : 'md:pl-72'
        }`}
      >
        <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-space-950/85 backdrop-blur-xl">
          <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:border-white/15 hover:bg-white/[0.07] md:hidden"
                aria-label={
                  sidebarOpen ? 'Close navigation' : 'Open navigation'
                }
                aria-expanded={sidebarOpen}
                aria-controls="dashboard-sidebar"
                onClick={() => setSidebarOpen((open) => !open)}
              >
                {sidebarOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
              <div className="hidden h-8 w-8 items-center justify-center rounded-lg border border-satellite-blue/15 bg-satellite-blue/[0.07] text-satellite-blue sm:flex md:hidden">
                <Satellite size={17} />
              </div>
              <div className="flex min-w-0 items-center gap-2 text-xs">
                <span className="hidden whitespace-nowrap font-medium uppercase tracking-[0.14em] text-slate-500 sm:inline">
                  Mission control
                </span>
                <ChevronRight
                  size={13}
                  className="hidden shrink-0 text-slate-600 sm:block"
                />
                <span className="truncate font-medium text-slate-200">
                  {activeItem.name}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <BackendStatus />
              <Link
                to="/simulator"
                className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-satellite-blue/30 hover:bg-satellite-blue/[0.08] hover:text-white"
              >
                <span className="hidden sm:inline">Open simulator</span>
                <span className="sm:hidden">Simulator</span>
                <ChevronRight size={14} className="text-satellite-blue" />
              </Link>
            </div>
          </div>
        </header>

        <main className="relative mx-auto min-h-[calc(100vh-68px)] w-full max-w-[1600px] px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
          <div className="pointer-events-none absolute right-0 top-0 -z-0 h-72 w-72 rounded-full bg-satellite-blue/[0.025] blur-3xl" />
          <div className="relative z-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
