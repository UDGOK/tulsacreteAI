'use client'

import { Bell, Moon, Sun, HelpCircle, Menu } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDashboardStore } from '@/store/dashboard-store'
import { BUSINESS_CONFIG } from '@/types'
import { cn } from '@/lib/utils'

export function DashboardHeader() {
  const { theme, setTheme } = useTheme()
  const { sidebarOpen, setSidebarOpen, activeModule, notifications } = useDashboardStore()
  
  const unreadCount = notifications.filter((n) => !n.read).length
  
  const moduleTitles: Record<string, string> = {
    overview: 'Dashboard Overview',
    seo: 'SEO Analysis & Optimization',
    geo: 'Local SEO & GEO Marketing',
    social: 'Social Media Marketing',
    content: 'Content Marketing & Blog',
    analytics: 'Analytics & Reporting',
    email: 'Email Marketing',
    competitors: 'Competitor Analysis',
    ai: 'AI Content Generation',
    leads: 'Lead Management',
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex items-center gap-4">
        {!sidebarOpen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            {moduleTitles[activeModule] || 'Dashboard'}
          </h2>
          <p className="text-xs text-slate-500">
            {BUSINESS_CONFIG.name} • {BUSINESS_CONFIG.location}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Health Score Badge */}
        <div className="hidden items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 dark:bg-green-950/30 sm:flex">
          <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-xs font-medium text-green-700 dark:text-green-400">Marketing Health: 85%</span>
        </div>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-slate-500" />
              {unreadCount > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-orange-500 p-0 text-[10px] text-white">
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length > 0 ? (
              notifications.slice(0, 5).map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className={cn(
                    'flex flex-col items-start p-3',
                    !notification.read && 'bg-slate-50 dark:bg-slate-900'
                  )}
                >
                  <span className="font-medium text-sm">{notification.title}</span>
                  <span className="text-xs text-slate-500">{notification.message}</span>
                </DropdownMenuItem>
              ))
            ) : (
              <div className="p-4 text-center text-sm text-slate-500">
                No new notifications
              </div>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-slate-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-500" />
          )}
        </Button>

        {/* Help */}
        <Button variant="ghost" size="icon">
          <HelpCircle className="h-5 w-5 text-slate-500" />
        </Button>
      </div>
    </header>
  )
}
