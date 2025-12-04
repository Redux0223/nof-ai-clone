"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AI_MODELS, generateChartData, generateNextDataPoint } from "@/lib/mock-data"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import { useState, useEffect, useRef, useMemo, useLayoutEffect, useCallback } from "react"
import { DollarSign, Percent } from "lucide-react"
import Image from "next/image"
import { useTheme } from "next-themes"
import { getAdaptiveChartColor } from "@/lib/utils"

// Chart configuration constants
const CHART_CONFIG = {
  HEIGHT: "100%", // Dynamic height using flexbox
  MARGIN: { top: 5, right: 30, left: 20, bottom: 5 },
  Y_MIN: 0,
  Y_MAX: 20000,
  UPDATE_INTERVAL: 1000, // ms
  PULSE_DURATION: 1000, // ms
  MAX_DATA_POINTS: 168, // 7 days of hourly data
  // Hover focus styling
  HOVER_FADE_OPACITY: 0.2, // Opacity for non-focused curves/logos
  HOVER_FOCUSED_STROKE_WIDTH: 4.0, // Stroke width for focused curve
  HOVER_DEFAULT_STROKE_WIDTH: 3.0, // Default stroke width (increased for premium look)
  HOVER_TRANSITION_DURATION: 250, // ms
  HOVER_DISTANCE_THRESHOLD: 800, // Max distance (in value units) to trigger hover
} as const

export function MainChart() {
  const { theme } = useTheme()
  const [viewMode, setViewMode] = useState<"dollar" | "percent">("dollar")
  const [timeRange, setTimeRange] = useState<"all" | "72h">("all")
  const [chartData, setChartData] = useState(generateChartData())
  const [pulsingModels, setPulsingModels] = useState<Set<string>>(new Set())
  const [hoveredModelId, setHoveredModelId] = useState<string | null>(null)
  const [pulseKey, setPulseKey] = useState(0) // Key to force animation restart
  
  // Zoom state for horizontal (time) axis
  const [zoomLevel, setZoomLevel] = useState(1) // 1 = show all data, 2 = show half, etc.
  const [zoomOffset, setZoomOffset] = useState(0) // Offset for panning when zoomed in
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)
  const [dragStartOffset, setDragStartOffset] = useState(0)
  
  // Store actual SVG coordinates for logo positioning
  const [lineEndCoordinates, setLineEndCoordinates] = useState<Map<string, { x: number; y: number }>>(new Map())
  
  // Theme-aware color configuration
  const chartColors = useMemo(() => {
    if (theme === "light") {
      return {
        grid: "oklch(0.75 0.01 270)",
        axis: "oklch(0.45 0.01 270)",
        reference: "oklch(0.35 0.015 270)",
        tooltipBg: "oklch(0.98 0.005 270)",
        tooltipBorder: "oklch(0.85 0.01 270)",
        tooltipText: "oklch(0.15 0.01 270)",
      }
    }
    // Dark theme (default)
    return {
      grid: "oklch(0.28 0.015 270)",
      axis: "oklch(0.68 0.015 270)",
      reference: "oklch(0.78 0.025 270)",
      tooltipBg: "oklch(0.14 0.01 270)",
      tooltipBorder: "oklch(0.28 0.015 270)",
      tooltipText: "oklch(0.97 0.005 270)",
    }
  }, [theme])
  
  // Refs to track timers for proper cleanup
  const updateIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const pulseTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const hoverRafRef = useRef<number | null>(null)

  // Chart container ref for dynamic height calculation
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [chartRenderHeight, setChartRenderHeight] = useState(490) // 500 - margins default
  const [svgDimensions, setSvgDimensions] = useState<{ width: number; height: number } | null>(null)

  // Handle mouse wheel zoom
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    
    const zoomSensitivity = 0.001
    const zoomDelta = -e.deltaY * zoomSensitivity
    
    setZoomLevel(prevZoom => {
      const newZoom = Math.max(1, Math.min(10, prevZoom + zoomDelta * prevZoom))
      
      // Reset offset when zooming out to level 1
      if (newZoom === 1) {
        setZoomOffset(0)
      }
      
      return newZoom
    })
  }, [])

  // Calculate actual chart rendering area (considering margins)
  useEffect(() => {
    const updateHeight = () => {
      if (chartContainerRef.current) {
        const containerHeight = chartContainerRef.current.clientHeight
        const calculatedHeight = containerHeight - CHART_CONFIG.MARGIN.top - CHART_CONFIG.MARGIN.bottom
        // Only update if height actually changed to avoid unnecessary re-renders
        setChartRenderHeight(prev => prev !== calculatedHeight ? calculatedHeight : prev)
      }
    }
    
    // Initial update with slight delay to ensure DOM is ready
    const initialTimer = setTimeout(updateHeight, 100)
    
    // Update on window resize
    window.addEventListener('resize', updateHeight)
    
    // Use ResizeObserver for more precise container size tracking
    let resizeObserver: ResizeObserver | null = null
    if (chartContainerRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateHeight)
      resizeObserver.observe(chartContainerRef.current)
    }
    
    return () => {
      clearTimeout(initialTimer)
      window.removeEventListener('resize', updateHeight)
      if (resizeObserver) resizeObserver.disconnect()
    }
  }, [])
  
  // Bind wheel event for zooming
  useEffect(() => {
    const chartContainer = chartContainerRef.current
    if (!chartContainer) return
    
    // Add wheel event listener with passive: false to allow preventDefault
    chartContainer.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      chartContainer.removeEventListener('wheel', handleWheel)
    }
  }, [handleWheel])

  // Detect touch devices to disable hover on mobile
  const isTouchDevice = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: coarse)').matches
  }, [])

  // Capture SVG ref and measure dimensions for pixel-perfect alignment
  const captureSVGRef = useCallback(() => {
    if (chartContainerRef.current) {
      const svg = chartContainerRef.current.querySelector('svg')
      if (svg) {
        svgRef.current = svg
        const viewBox = svg.getAttribute('viewBox')
        if (viewBox) {
          const [, , width, height] = viewBox.split(' ').map(Number)
          setSvgDimensions({ width, height })
        } else {
          const rect = svg.getBoundingClientRect()
          setSvgDimensions({ width: rect.width, height: rect.height })
        }
      }
    }
  }, [])

  // Use useLayoutEffect for synchronous DOM measurements (critical for alignment)
  useLayoutEffect(() => {
    captureSVGRef()
  }, [chartData, captureSVGRef])

  // Recalculate height when chart data changes to ensure logo alignment
  useEffect(() => {
    if (chartContainerRef.current) {
      const containerHeight = chartContainerRef.current.clientHeight
      const calculatedHeight = containerHeight - CHART_CONFIG.MARGIN.top - CHART_CONFIG.MARGIN.bottom
      if (calculatedHeight !== chartRenderHeight) {
        setChartRenderHeight(calculatedHeight)
      }
    }
    // Also update SVG dimensions
    captureSVGRef()
  }, [chartData, chartRenderHeight, captureSVGRef])

  useEffect(() => {
    // Clear any existing timers
    if (updateIntervalRef.current) clearInterval(updateIntervalRef.current)
    if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current)

    updateIntervalRef.current = setInterval(() => {
      setChartData((prevData) => {
        // Generate next data point based on previous data
        const nextPoint = generateNextDataPoint(prevData)
        if (!nextPoint) return prevData

        // Keep only the last MAX_DATA_POINTS items (sliding window)
        const newData = [...prevData.slice(1), nextPoint]
        return newData
      })

      // Trigger pulse animation for all models
      const allModelIds = new Set(AI_MODELS.map((m) => m.id))
      setPulsingModels(allModelIds)
      setPulseKey(prev => prev + 1) // Increment key to force animation restart

      // Clear existing pulse timeout
      if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current)

      // Stop pulsing after animation duration
      pulseTimeoutRef.current = setTimeout(() => {
        setPulsingModels(new Set())
      }, CHART_CONFIG.PULSE_DURATION)
    }, CHART_CONFIG.UPDATE_INTERVAL)

    // Cleanup function to prevent memory leaks
    return () => {
      if (updateIntervalRef.current) clearInterval(updateIntervalRef.current)
      if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current)
      if (hoverRafRef.current) cancelAnimationFrame(hoverRafRef.current)
    }
  }, [])

  // Reset zoom to default
  const handleResetZoom = useCallback(() => {
    setZoomLevel(1)
    setZoomOffset(0)
  }, [])

  // Hover detection handlers
  const handleChartMouseMove = (state: any) => {
    // Skip on touch devices or when dragging
    if (isTouchDevice || isDragging || !state || !state.isTooltipActive) {
      return
    }

    // Throttle with requestAnimationFrame
    if (hoverRafRef.current) return

    hoverRafRef.current = requestAnimationFrame(() => {
      hoverRafRef.current = null

      const { chartY, activePayload } = state
      if (!chartY || !activePayload || activePayload.length === 0) return

      // Get current Y-axis range
      const [yMin, yMax] = yAxisConfig.domain
      
      // Calculate mouse Y position as a data value
      const mouseValueY = yMax - ((chartY - CHART_CONFIG.MARGIN.top) / chartRenderHeight) * (yMax - yMin)

      // Find the nearest model curve to the mouse position
      let nearestModelId: string | null = null
      let minDistance = Infinity

      activePayload.forEach((payload: any) => {
        const modelValue = payload.value
        const distance = Math.abs(modelValue - mouseValueY)
        
        if (distance < minDistance) {
          minDistance = distance
          nearestModelId = payload.dataKey
        }
      })

      // Adjust threshold based on view mode
      const threshold = viewMode === "percent" ? 10 : CHART_CONFIG.HOVER_DISTANCE_THRESHOLD

      // Only highlight if mouse is close enough to a curve (within threshold)
      if (minDistance <= threshold) {
        // Only update state if the nearest model changed
        if (nearestModelId && nearestModelId !== hoveredModelId) {
          setHoveredModelId(nearestModelId)
        }
      } else {
        // Mouse is too far from any curve, clear hover state
        if (hoveredModelId !== null) {
          setHoveredModelId(null)
        }
      }
    })
  }

  const handleChartMouseLeave = () => {
    if (isTouchDevice) return
    
    if (hoverRafRef.current) {
      cancelAnimationFrame(hoverRafRef.current)
      hoverRafRef.current = null
    }
    setHoveredModelId(null)
  }

  const handleLogoMouseEnter = (modelId: string) => {
    if (isTouchDevice) return
    setHoveredModelId(modelId)
  }

  const handleLogoMouseLeave = () => {
    if (isTouchDevice) return
    setHoveredModelId(null)
  }

  // Handle drag to pan when zoomed in
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoomLevel > 1) {
      setIsDragging(true)
      setDragStartX(e.clientX)
      setDragStartOffset(zoomOffset)
    }
  }, [zoomLevel, zoomOffset])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && zoomLevel > 1) {
      const chartContainer = chartContainerRef.current
      if (!chartContainer) return
      
      const containerWidth = chartContainer.clientWidth
      const deltaX = e.clientX - dragStartX
      const deltaOffset = -deltaX / containerWidth
      
      const newOffset = Math.max(0, Math.min(1, dragStartOffset + deltaOffset))
      setZoomOffset(newOffset)
    }
  }, [isDragging, zoomLevel, dragStartX, dragStartOffset])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  // Filter data based on time range and zoom level
  const filteredData = useMemo(() => {
    let baseData = chartData
    
    // Apply time range filter first
    if (timeRange === "72h") {
      baseData = chartData.slice(-72)
    }
    
    // Apply zoom if zoom level > 1
    if (zoomLevel > 1) {
      const totalPoints = baseData.length
      const visiblePoints = Math.max(10, Math.floor(totalPoints / zoomLevel)) // Minimum 10 points visible
      
      // Calculate start and end indices based on offset
      let startIdx = Math.floor(zoomOffset * (totalPoints - visiblePoints))
      startIdx = Math.max(0, Math.min(startIdx, totalPoints - visiblePoints))
      const endIdx = startIdx + visiblePoints
      
      return baseData.slice(startIdx, endIdx)
    }
    
    return baseData
  }, [chartData, timeRange, zoomLevel, zoomOffset])

  // Transform data based on view mode
  const displayData = useMemo(() => {
    if (viewMode === "percent") {
      // Convert dollar values to percentage change from initial $10,000
      return filteredData.map(point => {
        const transformed: any = {
          timestamp: point.timestamp,
          time: point.time
        }
        AI_MODELS.forEach(model => {
          const value = point[model.id]
          // Calculate percentage change from initial value (10000)
          const percentChange = ((value - 10000) / 10000) * 100
          transformed[model.id] = percentChange
        })
        return transformed
      })
    }
    return filteredData
  }, [filteredData, viewMode])

  // Calculate Y-axis configuration based on view mode
  const yAxisConfig = useMemo(() => {
    if (viewMode === "percent") {
      return {
        domain: [-80, 80] as [number, number],
        ticks: [-80, -60, -40, -20, 0, 20, 40, 60, 80],
        formatter: (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(0)}%`
      }
    }
    return {
      domain: [CHART_CONFIG.Y_MIN, CHART_CONFIG.Y_MAX] as [number, number],
      ticks: [0, 2000, 4000, 6000, 8000, 10000, 12000, 14000, 16000, 18000, 20000],
      formatter: (value: number) => `$${(value / 1000).toFixed(0)}${value >= 1000 ? "k" : ""}`
    }
  }, [viewMode])

  // Extract actual line end coordinates from SVG (with correct Bezier curve parsing)
  useEffect(() => {
    const extractLineCoordinates = () => {
      if (!chartContainerRef.current) return
      
      const svg = chartContainerRef.current.querySelector('svg')
      if (!svg) return
      
      const lines = svg.querySelectorAll('.recharts-line-curve')
      const coordinates = new Map<string, { x: number; y: number }>()
      
      // Build a map of stroke colors to model IDs
      const colorToModel = new Map<string, string>()
      const isDark = theme === "dark"
      AI_MODELS.forEach(model => {
        const modelColor = getAdaptiveChartColor(model.color, isDark)
        colorToModel.set(modelColor.toLowerCase(), model.id)
      })
      
      lines.forEach((line) => {
        const pathData = line.getAttribute('d')
        const stroke = line.getAttribute('stroke')
        
        if (!pathData || !stroke) return
        
        // Parse SVG path to find the rightmost point
        // Path format: M x,y C x1,y1,x2,y2,x,y C ...
        let maxX = -Infinity
        let yAtMaxX = 0
        
        // Match Move command: M x,y
        const moveMatch = pathData.match(/M([\d.-]+),([\d.-]+)/)
        if (moveMatch) {
          const x = parseFloat(moveMatch[1])
          const y = parseFloat(moveMatch[2])
          if (x > maxX) {
            maxX = x
            yAtMaxX = y
          }
        }
        
        // Match all Cubic Bezier curve end points: C x1,y1,x2,y2,x,y
        // We need to extract the last x,y pair from each C command
        const curveMatches = pathData.matchAll(/C([\d\s.,\-]+?)(?=[C]|$)/g)
        for (const match of curveMatches) {
          // Extract all numbers from the C command
          const numbers = match[1].match(/([\d.-]+)/g)
          if (numbers && numbers.length >= 6) {
            // The last two numbers are the end point x,y
            const x = parseFloat(numbers[numbers.length - 2])
            const y = parseFloat(numbers[numbers.length - 1])
            if (x > maxX) {
              maxX = x
              yAtMaxX = y
            }
          }
        }
        
        // Match stroke color to model ID
        const modelId = colorToModel.get(stroke.toLowerCase())
        if (modelId) {
          coordinates.set(modelId, { x: maxX, y: yAtMaxX })
        }
      })
      
      setLineEndCoordinates(coordinates)
    }
    
    // Use requestAnimationFrame to ensure SVG is fully rendered
    const rafId = requestAnimationFrame(() => {
      setTimeout(extractLineCoordinates, 50) // Small delay to ensure Recharts has finished rendering
    })
    
    return () => cancelAnimationFrame(rafId)
  }, [displayData, theme, viewMode, timeRange, zoomLevel, zoomOffset])

  return (
    <Card className="p-3 lg:p-4 shadow-lg border-2 border-b-0 enhanced-card flex flex-col lg:min-h-0 h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <h2 className="text-xl lg:text-2xl font-bold tracking-wider font-impact">TOTAL ACCOUNT VALUE</h2>
        <div className="flex items-center gap-2">
          <div className="flex border border-border rounded overflow-hidden">
            <Button
              variant={viewMode === "dollar" ? "default" : "ghost"}
              size="sm"
              className="rounded-none h-8 w-8 p-0 border-r border-border transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => setViewMode("dollar")}
            >
              <DollarSign className="h-3.5 w-3.5 transition-transform duration-200 ease-in-out" />
            </Button>
            <Button
              variant={viewMode === "percent" ? "default" : "ghost"}
              size="sm"
              className="rounded-none h-8 w-8 p-0 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => setViewMode("percent")}
            >
              <Percent className="h-3.5 w-3.5 transition-transform duration-200 ease-in-out" />
            </Button>
          </div>
          <div className="flex border border-border rounded overflow-hidden">
            <Button
              variant={timeRange === "all" ? "default" : "ghost"}
              size="sm"
              className="rounded-none h-8 px-3 border-r border-border font-bold text-[10px] tracking-wider transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => setTimeRange("all")}
            >
              ALL
            </Button>
            <Button
              variant={timeRange === "72h" ? "default" : "ghost"}
              size="sm"
              className="rounded-none h-8 px-3 font-bold text-[10px] tracking-wider transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => setTimeRange("72h")}
            >
              72H
            </Button>
          </div>
        </div>
      </div>

      <div 
        className="relative flex-1 min-h-[300px] lg:min-h-0 overflow-hidden" 
        ref={chartContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={(e) => {
          handleMouseMove(e)
          // Don't trigger chart hover detection while dragging
          if (!isDragging) {
            // Chart hover will be handled by LineChart's onMouseMove
          }
        }}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
      >
        {/* Zoom indicator and reset button */}
        {zoomLevel > 1 && (
          <div className="absolute top-2 left-2 z-10 bg-background/90 backdrop-blur-sm border-2 border-border rounded-lg shadow-lg flex items-center gap-2 px-3 py-1.5">
            <div className="text-xs font-mono text-muted-foreground">
              ZOOM: {zoomLevel.toFixed(1)}x
            </div>
            <button
              onClick={handleResetZoom}
              className="text-xs px-2 py-0.5 rounded bg-primary/10 hover:bg-primary/20 text-primary font-mono transition-colors"
              style={{ pointerEvents: 'auto' }}
            >
              RESET
            </button>
          </div>
        )}
        
        <ResponsiveContainer width="100%" height="100%">
          <LineChart 
            data={displayData} 
            margin={CHART_CONFIG.MARGIN}
            onMouseMove={handleChartMouseMove}
            onMouseLeave={handleChartMouseLeave}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} strokeWidth={1} opacity={0.25} />
            <XAxis
              dataKey="time"
              stroke={chartColors.axis}
              tick={{ fontSize: 11, fontFamily: "var(--font-jetbrains-mono)" }}
              tickFormatter={(value) => {
                // Format: "Oct 17, 06:00 PM" -> "Oct 17 6PM" or "Oct 18 12AM"
                const parts = value.split(" ")
                if (parts.length >= 4) {
                  const month = parts[0] // "Oct"
                  const day = parts[1].replace(',', '') // "17," -> "17"
                  const time = parts[2] // "06:00"
                  const period = parts[3] // "PM"
                  
                  // Extract hour and format concisely
                  const hour = parseInt(time.split(':')[0])
                  return `${month} ${day} ${hour}${period}`
                }
                return value
              }}
            />
            <YAxis
              stroke={chartColors.axis}
              tick={{ fontSize: 11, fontFamily: "var(--font-jetbrains-mono)" }}
              domain={yAxisConfig.domain}
              ticks={yAxisConfig.ticks}
              tickFormatter={yAxisConfig.formatter}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: chartColors.tooltipBg,
                border: `1px solid ${chartColors.tooltipBorder}`,
                borderRadius: "8px",
                fontSize: "12px",
                fontFamily: "var(--font-jetbrains-mono)",
                boxShadow: theme === "light" ? "0 4px 6px -1px rgb(0 0 0 / 0.1)" : "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                color: chartColors.tooltipText,
              }}
              formatter={(value: any, name: any, item: any) => {
                const modelId = item?.dataKey as string | undefined
                const model = modelId ? AI_MODELS.find((m) => m.id === modelId) : undefined
                const shortLabel = model
                  ? model.name.split(" ")[0].toLowerCase()
                  : (typeof name === "string" ? name.split(" ")[0].toLowerCase() : "")

                if (viewMode === "percent") {
                  return [
                    `${(value as number) >= 0 ? '+' : ''}${(value as number).toFixed(2)}%`,
                    shortLabel,
                  ]
                }

                return [
                  `$${(value as number).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                  shortLabel,
                ]
              }}
            />
            <ReferenceLine 
              y={viewMode === "percent" ? 0 : 10000} 
              stroke={chartColors.reference} 
              strokeDasharray="5 5" 
              strokeWidth={1.5} 
              opacity={0.5} 
            />
            {AI_MODELS.map((model) => {
              const isHovered = hoveredModelId === model.id
              const isFaded = hoveredModelId && !isHovered
              const isDark = theme === "dark"
              const lineColor = getAdaptiveChartColor(model.color, isDark)
              
              return (
                <Line
                  key={model.id}
                  type="monotone"
                  dataKey={model.id}
                  stroke={lineColor}
                  strokeWidth={isHovered ? CHART_CONFIG.HOVER_FOCUSED_STROKE_WIDTH : CHART_CONFIG.HOVER_DEFAULT_STROKE_WIDTH}
                  strokeOpacity={isFaded ? CHART_CONFIG.HOVER_FADE_OPACITY : 1}
                  dot={false}
                  name={model.name}
                  isAnimationActive={false}
                  style={{
                    transition: `stroke-opacity ${CHART_CONFIG.HOVER_TRANSITION_DURATION}ms ease-in-out, stroke-width ${CHART_CONFIG.HOVER_TRANSITION_DURATION}ms ease-in-out`
                  }}
                />
              )
            })}
          </LineChart>
        </ResponsiveContainer>

        {/* Floating model logos positioned at the end of each line */}
        <div className="absolute inset-0 pointer-events-none">
          {AI_MODELS.map((model) => {
            // Use actual SVG coordinates for pixel-perfect alignment
            const coords = lineEndCoordinates.get(model.id)
            
            // If coordinates not yet extracted, don't render (prevents flash of misalignment)
            if (!coords) return null

            const isPulsing = pulsingModels.has(model.id)
            const isHovered = hoveredModelId === model.id
            const isFaded = hoveredModelId && !isHovered
            const isDark = theme === "dark"
            const borderColor = getAdaptiveChartColor(model.color, isDark)

            // Logo dimensions
            const logoSize = 28 // pixels
            const logoHalfSize = logoSize / 2 // 14px, for centering

            return (
              <div
                key={model.id}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  // Position logo so its center aligns with the curve endpoint
                  // X: curve endpoint X coordinate minus half of logo width
                  // Y: curve endpoint Y coordinate minus half of logo height
                  left: `${coords.x - logoHalfSize}px`,
                  top: `${coords.y - logoHalfSize}px`,
                  transition: `left 0.5s cubic-bezier(0.4, 0.0, 0.2, 1), top 0.5s cubic-bezier(0.4, 0.0, 0.2, 1), opacity ${CHART_CONFIG.HOVER_TRANSITION_DURATION}ms ease-in-out`,
                  opacity: isFaded ? CHART_CONFIG.HOVER_FADE_OPACITY : 1,
                  willChange: 'left, top, opacity', // Optimize rendering performance
                }}
                onMouseEnter={() => handleLogoMouseEnter(model.id)}
                onMouseLeave={handleLogoMouseLeave}
              >
                <div 
                  key={isPulsing ? `pulse-${pulseKey}` : 'idle'}
                  className={isPulsing ? "animate-logo-pulse" : ""}
                >
                  <Image
                    src={model.logo || "/placeholder.svg"}
                    alt={model.name}
                    width={logoSize}
                    height={logoSize}
                    className="rounded-full border-2 shadow-lg"
                    style={{ borderColor }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
