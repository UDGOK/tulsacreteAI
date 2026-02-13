'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Search,
  MapPin,
  Share2,
  FileText,
  BarChart3,
  Mail,
  Users,
  Sparkles,
  Target,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Phone,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDashboardStore } from '@/store/dashboard-store'
import type { ModuleType } from '@/types'
import { BUSINESS_CONFIG } from '@/types'

interface NavItem {
  id: ModuleType
  label: string
  icon: React.ReactNode
  description: string
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" />, description: 'Overview & metrics' },
  { id: 'seo', label: 'SEO Analysis', icon: <Search className="h-5 w-5" />, description: 'Search engine optimization' },
  { id: 'geo', label: 'Local SEO', icon: <MapPin className="h-5 w-5" />, description: 'Local & map rankings' },
  { id: 'social', label: 'Social Media', icon: <Share2 className="h-5 w-5" />, description: 'Social marketing' },
  { id: 'content', label: 'Content', icon: <FileText className="h-5 w-5" />, description: 'Blog & content ideas' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-5 w-5" />, description: 'Reports & insights' },
  { id: 'email', label: 'Email Marketing', icon: <Mail className="h-5 w-5" />, description: 'Email campaigns' },
  { id: 'competitors', label: 'Competitors', icon: <Users className="h-5 w-5" />, description: 'Competitive analysis' },
  { id: 'ai', label: 'AI Tools', icon: <Sparkles className="h-5 w-5" />, description: 'AI content generation' },
  { id: 'leads', label: 'Leads', icon: <Target className="h-5 w-5" />, description: 'Lead management' },
]

export function Sidebar() {
  const { sidebarOpen, toggleSidebar, activeModule, setActiveModule } = useDashboardStore()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-950',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      {/* Logo Header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white font-bold text-sm">
              TC
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 dark:text-white">TulsaCrete</h1>
              <p className="text-[10px] text-slate-500">Marketing Dashboard</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-8 w-8 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-slate-100 dark:hover:bg-slate-800',
              activeModule === item.id
                ? 'bg-orange-50 text-orange-600 dark:bg-orange-950/20 dark:text-orange-500'
                : 'text-slate-600 dark:text-slate-400',
              !sidebarOpen && 'justify-center px-2'
            )}
            title={!sidebarOpen ? item.label : undefined}
          >
            {item.icon}
            {sidebarOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Business Info Footer */}
      {sidebarOpen && (
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2">
              <Clock className="h-4 w-4 text-orange-500" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Business Hours</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mon-Fri: 7AM - 6PM</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Sat: 8AM - 4PM</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-orange-600">
              <Phone className="h-3 w-3" />
              <a href={`tel:${BUSINESS_CONFIG.phone}`} className="hover:underline">
                {BUSINESS_CONFIG.phone}
              </a>
            </div>
          </div>
          <a
            href={`https://${BUSINESS_CONFIG.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-1 text-xs text-slate-500 hover:text-orange-500"
          >
            <ExternalLink className="h-3 w-3" />
            Visit {BUSINESS_CONFIG.website}
          </a>
        </div>
      )}
    </aside>
  )
}
