'use client'

import { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLayoutPreferences } from '@/hooks/use-layout-preferences'
import { SIDEBAR_COLLAPSED_WIDTH, SIDEBAR_EXPANDED_WIDTH } from '@/lib/types/layout'
import { Button } from '@/components/ui/button'

interface SidebarLayoutProps {
  sidebar: ReactNode
  children: ReactNode
}

export function SidebarLayout({ sidebar, children }: SidebarLayoutProps) {
  const { preferences, isLoaded, toggleSidebar } = useLayoutPreferences()

  const isCollapsed = preferences.sidebar?.collapsed ?? false
  const sidebarWidth = isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_EXPANDED_WIDTH

  // Avoid hydration mismatch by not rendering until loaded
  if (!isLoaded) {
    // Show collapsed state during loading (first visit will be collapsed)
    return (
      <div className="flex h-full w-full">
        <aside className="w-[60px] border-r border-border bg-background/95 backdrop-blur-sm flex-shrink-0 overflow-hidden">
          <div className="h-full flex flex-col">
            <div className="p-2 border-b border-border flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                disabled
                className="h-8 w-8 p-0"
                aria-label="Loading..."
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {sidebar}
            </div>
          </div>
        </aside>
        <div className="flex-1">{children}</div>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full relative">
      {/* Sidebar */}
      <aside
        className="border-r border-border bg-background/95 backdrop-blur-sm transition-all duration-300 ease-in-out flex-shrink-0 overflow-hidden"
        style={{ width: `${sidebarWidth}px` }}
      >
        {/* Sidebar Content */}
        <div className="h-full flex flex-col">
          {/* Collapse/Expand Button */}
          <div className="p-2 border-b border-border flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="h-8 w-8 p-0 hover:bg-accent"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Sidebar Content Area */}
          <div className="flex-1 overflow-y-auto py-2">
            {sidebar}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  )
}


