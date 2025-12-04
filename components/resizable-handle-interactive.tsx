'use client'

import * as React from 'react'
import { useState, useCallback, useEffect, useRef, memo } from 'react'
import * as ResizablePrimitive from 'react-resizable-panels'
import { GripVertical, ChevronsLeftRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type HandleState = 'idle' | 'hover' | 'dragging'

interface InteractiveResizableHandleProps
  extends React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> {
  /**
   * Callback when double-click to reset
   */
  onDoubleClick?: () => void
  /**
   * Current panel sizes for display (chart, tradeFeed)
   */
  panelSizes?: { chart: number; tradeFeed: number }
}

// Memoized icon component to prevent unnecessary re-renders
const HandleIcon = memo(({ state }: { state: HandleState }) => {
  switch (state) {
    case 'idle':
      return <GripVertical className="h-4 w-4 transition-all" />
    case 'hover':
      return <ChevronsLeftRight className="h-5 w-5 transition-all animate-pulse-glow" />
    case 'dragging':
      return (
        <div className="flex items-center gap-0.5">
          <ChevronLeft className="h-3 w-3" />
          <GripVertical className="h-4 w-4" />
          <ChevronRight className="h-3 w-3" />
        </div>
      )
  }
})
HandleIcon.displayName = 'HandleIcon'

export function InteractiveResizableHandle({
  className,
  onDoubleClick,
  panelSizes,
  ...props
}: InteractiveResizableHandleProps) {
  const [state, setState] = useState<HandleState>('idle')
  const [showTooltip, setShowTooltip] = useState(false)
  const tooltipTimerRef = useRef<NodeJS.Timeout>()
  const rafRef = useRef<number>()

  // Clean up tooltip timer and RAF on unmount
  useEffect(() => {
    return () => {
      if (tooltipTimerRef.current) {
        clearTimeout(tooltipTimerRef.current)
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const handleMouseEnter = useCallback((e: React.MouseEvent) => {
    // Use RAF to batch state update
    rafRef.current = requestAnimationFrame(() => {
      setState('hover')
    })
    
    // Show tooltip after 500ms
    tooltipTimerRef.current = setTimeout(() => {
      setShowTooltip(true)
    }, 500)
  }, [])

  const handleMouseLeave = useCallback((e: React.MouseEvent) => {
    rafRef.current = requestAnimationFrame(() => {
      setState('idle')
      setShowTooltip(false)
    })
    
    if (tooltipTimerRef.current) {
      clearTimeout(tooltipTimerRef.current)
    }
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Immediate state update for dragging (critical for responsiveness)
    setState('dragging')
    setShowTooltip(false)
    
    if (tooltipTimerRef.current) {
      clearTimeout(tooltipTimerRef.current)
    }
  }, [])

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    rafRef.current = requestAnimationFrame(() => {
      setState('hover')
    })
  }, [])

  const handleDoubleClick = useCallback(() => {
    onDoubleClick?.()
  }, [onDoubleClick])

  // Memoize formatted sizes to prevent unnecessary recalculations
  const formattedSizes = React.useMemo(() => {
    if (!panelSizes) return null
    // Only show if we have the expected properties
    const chartSize = panelSizes.chart ?? panelSizes.topArea
    const feedSize = panelSizes.tradeFeed ?? panelSizes.bottomPanel
    return chartSize !== undefined && feedSize !== undefined
      ? `${Math.round(chartSize)}% | ${Math.round(feedSize)}%`
      : null
  }, [panelSizes])

  return (
    <ResizablePrimitive.PanelResizeHandle
      data-slot="resizable-handle"
      className={cn(
        'relative flex items-center justify-center',
        'focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden',
        'transition-all duration-200 ease-in-out',
        // Width and color based on state
        state === 'idle' && 'w-px bg-border/50',
        state === 'hover' && 'w-1 bg-border',
        state === 'dragging' && 'w-1.5 bg-accent',
        // Hover interaction area (invisible but clickable)
        'after:absolute after:inset-y-0 after:left-1/2 after:-translate-x-1/2 after:w-3',
        'data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full',
        'data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-3',
        'data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0',
        'data-[panel-group-direction=vertical]:after:-translate-y-1/2',
        className,
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onDoubleClick={handleDoubleClick}
      {...props}
    >
      {/* Icon and ratio display container - optimized with will-change */}
      <div
        className={cn(
          'z-10 flex flex-col items-center gap-1 rounded-sm px-1.5 py-1',
          'transition-all duration-200',
          state === 'idle' && 'bg-background/80 opacity-0',
          state === 'hover' && 'bg-background/95 opacity-100 backdrop-blur-sm',
          state === 'dragging' && 'bg-accent/20 opacity-100 backdrop-blur-sm',
        )}
        style={{ willChange: state === 'dragging' ? 'opacity, background-color' : 'auto' }}
      >
        {/* Icon */}
        <div
          className={cn(
            'text-muted-foreground transition-colors',
            state === 'hover' && 'text-foreground',
            state === 'dragging' && 'text-accent-foreground',
          )}
        >
          <HandleIcon state={state} />
        </div>

        {/* Ratio display (only on hover or dragging) */}
        {(state === 'hover' || state === 'dragging') && formattedSizes && (
          <div
            className={cn(
              'font-mono text-[10px] leading-none transition-opacity',
              state === 'hover' && 'text-muted-foreground',
              state === 'dragging' && 'text-accent-foreground font-semibold',
            )}
          >
            {formattedSizes}
          </div>
        )}
      </div>

      {/* Custom Tooltip - Simple div instead of Radix UI to avoid event conflicts */}
      {showTooltip && (
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 px-2 py-1 text-xs bg-popover text-popover-foreground border rounded-md shadow-md whitespace-nowrap pointer-events-none">
          拖动调整 | 双击重置
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  )
}





