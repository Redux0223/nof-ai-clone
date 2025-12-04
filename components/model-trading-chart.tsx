'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import {
  createChart,
  IChartApi,
  ISeriesApi,
  CandlestickData,
  Time,
  CandlestickSeries,
  SeriesMarker,
} from 'lightweight-charts'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { X, TrendingUp, TrendingDown, ZoomIn, ZoomOut, Maximize2, Tag } from 'lucide-react'
import Image from 'next/image'

export interface ModelTradingSignal {
  time: Time
  type: 'LONG' | 'SHORT' // 买入或卖出
  price: number
  pnl?: number // 如果是平仓，显示盈亏
  position?: 'entry' | 'exit' // 开仓或平仓
}

export interface CandlestickDataPoint {
  time: Time
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

interface ModelTradingChartProps {
  model: {
    id: string
    name: string
    logo: string
    color: string
  }
  cryptoSymbol: string // 正在交易的加密货币 (BTC, ETH, etc.)
  candlestickData: CandlestickDataPoint[]
  tradingSignals: ModelTradingSignal[]
  onClose: () => void
}

export function ModelTradingChart({
  model,
  cryptoSymbol,
  candlestickData,
  tradingSignals,
  onClose,
}: ModelTradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)
  const priceLinesRef = useRef<any[]>([])
  const [selectedSignal, setSelectedSignal] = useState<ModelTradingSignal | null>(null)
  
  // Chart zoom state (controls overall chart height)
  const [chartHeight, setChartHeight] = useState(500)
  const MIN_HEIGHT = 300
  const MAX_HEIGHT = 1200
  const ZOOM_STEP = 100

  // Price lines toggle
  const [showPriceLabels, setShowPriceLabels] = useState(true)

  const handleZoomIn = useCallback(() => {
    setChartHeight((prev) => Math.min(prev + ZOOM_STEP, MAX_HEIGHT))
  }, [])

  const handleZoomOut = useCallback(() => {
    setChartHeight((prev) => Math.max(prev - ZOOM_STEP, MIN_HEIGHT))
  }, [])

  const handleResetZoom = useCallback(() => {
    setChartHeight(500)
  }, [])

  // Separate effect to update chart height without recreating the entire chart
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.applyOptions({ height: chartHeight })
    }
  }, [chartHeight])

  useEffect(() => {
    if (!chartContainerRef.current) return

    const container = chartContainerRef.current
    if (!container.clientWidth || !container.clientHeight) {
      console.warn('Chart container has no dimensions')
      return
    }

    try {
      // Create chart without autoSize - we use ResizeObserver instead
      const chart = createChart(container, {
        width: container.clientWidth,
        height: chartHeight,
        layout: {
          background: { color: 'transparent' },
          textColor: '#9ca3af',
        },
        grid: {
          vertLines: { color: 'rgba(75, 85, 99, 0.25)' },
          horzLines: { color: 'rgba(75, 85, 99, 0.25)' },
        },
        crosshair: {
          mode: 1,
        },
        rightPriceScale: {
          borderColor: '#4b5563',
        },
        timeScale: {
          borderColor: '#4b5563',
          timeVisible: true,
          secondsVisible: false,
        },
        height: chartHeight,
      })

      // Create candlestick series
      const candlestickSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#22c55e',
        downColor: '#ef4444',
        borderUpColor: '#22c55e',
        borderDownColor: '#ef4444',
        wickUpColor: '#22c55e',
        wickDownColor: '#ef4444',
      })

      // Set candlestick data
      candlestickSeries.setData(candlestickData as CandlestickData<Time>[])

      // Convert trading signals to markers
      const markers: SeriesMarker<Time>[] = tradingSignals.map((signal) => {
        const isLong = signal.type === 'LONG'
        const isEntry = signal.position === 'entry'

        return {
          time: signal.time,
          position: isLong ? 'belowBar' : 'aboveBar',
          color: isEntry
            ? isLong
              ? '#22c55e' // Green for LONG entry
              : '#ef4444' // Red for SHORT entry
            : isLong
            ? '#3b82f6' // Blue for LONG exit
            : '#f97316', // Orange for SHORT exit
          shape: isEntry ? 'arrowUp' : 'arrowDown',
          text: isEntry
            ? `${signal.type} @ $${signal.price.toFixed(2)}`
            : `CLOSE ${signal.type} ${signal.pnl ? (signal.pnl >= 0 ? '+' : '') + '$' + signal.pnl.toFixed(2) : ''}`,
        }
      })

      // Set markers on the series - with error handling
      try {
        if (typeof candlestickSeries.setMarkers === 'function') {
          candlestickSeries.setMarkers(markers)
        } else {
          console.warn('setMarkers method not available on series, markers will not be displayed')
        }
      } catch (error) {
        console.error('Error setting markers:', error)
      }

      // Fit content first
      chart.timeScale().fitContent()

      // Clear old price lines
      priceLinesRef.current.forEach((line) => {
        try {
          candlestickSeries.removePriceLine(line)
        } catch (e) {
          // Ignore errors when removing price lines
        }
      })
      priceLinesRef.current = []

      // Add Price Lines with labels for each trading signal
      if (showPriceLabels) {
        tradingSignals.forEach((signal) => {
          const isLong = signal.type === 'LONG'
          const isEntry = signal.position === 'entry'

          let lineColor: string
          let labelText: string
          let lineStyle: 0 | 1 | 2 | 3 | 4 = 2 // 2 = dashed

          if (isEntry) {
            // Entry signals - solid lines
            lineStyle = 0 // Solid
            if (isLong) {
              lineColor = '#22c55e' // Green
              labelText = `LONG ENTRY $${signal.price.toFixed(2)}`
            } else {
              lineColor = '#ef4444' // Red
              labelText = `SHORT ENTRY $${signal.price.toFixed(2)}`
            }
          } else {
            // Exit signals - dashed lines
            lineStyle = 2 // Dashed
            const pnlText = signal.pnl
              ? ` P&L ${signal.pnl >= 0 ? '+' : ''}$${signal.pnl.toFixed(2)}`
              : ''
            if (isLong) {
              lineColor = '#3b82f6' // Blue
              labelText = `LONG EXIT $${signal.price.toFixed(2)}${pnlText}`
            } else {
              lineColor = '#f97316' // Orange
              labelText = `SHORT EXIT $${signal.price.toFixed(2)}${pnlText}`
            }
          }

          // Create price line with prominent label
          try {
            const priceLine = candlestickSeries.createPriceLine({
              price: signal.price,
              color: lineColor,
              lineWidth: 2,
              lineStyle: lineStyle,
              axisLabelVisible: true,
              title: labelText,
            })
            priceLinesRef.current.push(priceLine)
          } catch (e) {
            console.error('Error creating price line:', e)
          }
        })
      }

      chartRef.current = chart
      seriesRef.current = candlestickSeries

      // Use ResizeObserver for reliable container width tracking (with debounce and fitContent)
      let resizeTimeout: NodeJS.Timeout | null = null
      const resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0]
        if (!entry || !chartRef.current) return
        const width = Math.max(0, Math.floor(entry.contentRect.width))
        if (width <= 0) return

        // Debounce frequent updates during drag
        if (resizeTimeout) clearTimeout(resizeTimeout)
        resizeTimeout = setTimeout(() => {
          if (!chartRef.current) return
          chartRef.current.applyOptions({ width })
          // Ensure full series remains visible when shrinking
          chartRef.current.timeScale().fitContent()
        }, 120)
      })
      
      resizeObserver.observe(container)

      // Subscribe to crosshair move for hover info
      chart.subscribeCrosshairMove((param) => {
        if (!param.time) {
          setSelectedSignal(null)
          return
        }

        // Find if there's a signal at this time
        const signal = tradingSignals.find((s) => s.time === param.time)
        if (signal) {
          setSelectedSignal(signal)
        } else {
          setSelectedSignal(null)
        }
      })

      return () => {
        // Disconnect ResizeObserver
        if (resizeTimeout) clearTimeout(resizeTimeout)
        resizeObserver.disconnect()
        
        // Clear price lines
        priceLinesRef.current.forEach((line) => {
          try {
            if (seriesRef.current) {
              seriesRef.current.removePriceLine(line)
            }
          } catch (e) {
            // Ignore errors
          }
        })
        priceLinesRef.current = []
        
        chart.remove()
      }
    } catch (error) {
      console.error('Error creating model trading chart:', error)
    }
  }, [candlestickData, tradingSignals, showPriceLabels])

  return (
    <Card className="p-3 lg:p-4 shadow-lg border-2 enhanced-card flex flex-col h-full min-h-0 relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Image src={model.logo} alt={model.name} width={32} height={32} className="rounded" />
          <div>
            <h2 className="text-lg lg:text-xl font-bold tracking-wider font-geometric">
              {model.name} TRADING
            </h2>
            <p className="text-xs text-muted-foreground">{cryptoSymbol} Operations</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Price Labels Toggle */}
          <Button
            variant={showPriceLabels ? 'default' : 'outline'}
            size="sm"
            onClick={() => setShowPriceLabels(!showPriceLabels)}
            className="h-7 px-2 text-xs"
            title={showPriceLabels ? 'Hide Labels' : 'Show Labels'}
          >
            <Tag className="h-3.5 w-3.5 mr-1" />
            Labels
          </Button>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-background/50 rounded-md p-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              disabled={chartHeight <= MIN_HEIGHT}
              className="h-7 w-7 p-0"
              title="缩小图表"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetZoom}
              className="h-7 w-7 p-0"
              title="重置缩放"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              disabled={chartHeight >= MAX_HEIGHT}
              className="h-7 w-7 p-0"
              title="放大图表"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 hover:bg-destructive/10 transition-colors"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-2 text-xs flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">LONG Entry</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-muted-foreground">SHORT Entry</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-muted-foreground">LONG Exit</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-muted-foreground">SHORT Exit</span>
        </div>
      </div>

      {/* Scrollable Chart Container */}
      <ScrollArea className="flex-1 w-full">
        <div className="relative w-full" style={{ height: `${chartHeight}px`, minHeight: `${chartHeight}px` }}>
          {/* Chart container with fixed dimensions */}
          <div ref={chartContainerRef} className="w-full h-full" />

          {/* Signal Info (hover display) */}
          {selectedSignal && (
            <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl z-10 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="flex items-center gap-2 mb-1">
                {selectedSignal.type === 'LONG' ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className="font-bold text-sm">
                  {selectedSignal.position === 'entry' ? 'OPEN' : 'CLOSE'} {selectedSignal.type}
                </span>
              </div>
              <div className="text-xs text-muted-foreground space-y-0.5">
                <div>Price: ${selectedSignal.price.toFixed(2)}</div>
                {selectedSignal.pnl !== undefined && (
                  <div
                    className={`font-bold ${
                      selectedSignal.pnl >= 0 ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    P&L: {selectedSignal.pnl >= 0 ? '+' : ''}${selectedSignal.pnl.toFixed(2)}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Stats Summary */}
      <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-border text-xs flex-shrink-0">
        <div>
          <span className="text-muted-foreground">Total Signals: </span>
          <span className="font-bold">{tradingSignals.length}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Entries: </span>
          <span className="font-bold">
            {tradingSignals.filter((s) => s.position === 'entry').length}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Exits: </span>
          <span className="font-bold">
            {tradingSignals.filter((s) => s.position === 'exit').length}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Height: </span>
          <span className="font-bold font-mono text-[10px]">{chartHeight}px</span>
        </div>
      </div>
    </Card>
  )
}

