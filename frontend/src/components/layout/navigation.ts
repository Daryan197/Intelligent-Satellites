import {
  Activity,
  Flame,
  History,
  LayoutDashboard,
  Radiation,
  ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  name: string
  path: string
  icon: LucideIcon
}

export const navigationGroups: {
  label: string
  items: NavigationItem[]
}[] = [
  {
    label: 'Mission',
    items: [{ name: 'Overview', path: '/', icon: LayoutDashboard }],
  },
  {
    label: 'Operations',
    items: [
      { name: 'Wildfire Monitoring', path: '/monitoring', icon: Flame },
      { name: 'Fault Simulator', path: '/simulator', icon: Radiation },
    ],
  },
  {
    label: 'Reliability',
    items: [
      {
        name: 'Protection Comparison',
        path: '/protection',
        icon: ShieldCheck,
      },
      { name: 'Experiment History', path: '/experiments', icon: History },
    ],
  },
]

export const navigationItems = navigationGroups.flatMap((group) => group.items)

export const projectStatus = {
  label: 'Research build',
  detail: 'Health, model, and prediction APIs linked',
  icon: Activity,
}
