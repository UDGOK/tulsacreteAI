import { create } from 'zustand'
import type { ModuleType, ActivityItem, Notification } from '@/types'

interface DashboardState {
  activeModule: ModuleType
  sidebarOpen: boolean
  activities: ActivityItem[]
  notifications: Notification[]
  isLoading: boolean
  
  // Actions
  setActiveModule: (module: ModuleType) => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  addActivity: (activity: ActivityItem) => void
  addNotification: (notification: Notification) => void
  markNotificationRead: (id: string) => void
  clearNotifications: () => void
  setLoading: (loading: boolean) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  activeModule: 'overview',
  sidebarOpen: true,
  activities: [],
  notifications: [],
  isLoading: false,
  
  setActiveModule: (module) => set({ activeModule: module }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  addActivity: (activity) => set((state) => ({ 
    activities: [activity, ...state.activities].slice(0, 50) 
  })),
  addNotification: (notification) => set((state) => ({ 
    notifications: [notification, ...state.notifications] 
  })),
  markNotificationRead: (id) => set((state) => ({ 
    notifications: state.notifications.map((n) => 
      n.id === id ? { ...n, read: true } : n
    ) 
  })),
  clearNotifications: () => set({ notifications: [] }),
  setLoading: (loading) => set({ isLoading: loading }),
}))
