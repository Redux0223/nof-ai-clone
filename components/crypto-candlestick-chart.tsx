"use client"

import { useEffect, useRef } from "react"
import { 
  createChart, 
  IChartApi, 
  ISeriesApi, 
  CandlestickData, 
  Time,
  CandlestickSeries 
} from "lightweight-charts"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

// Rounded Candle Series Plugin
// Based on TradingView lightweight-charts plugin examples
class RoundedCandleSeries {
  private _series: ISeriesApi<"Candlestick">
  private _borderRadius: number = 2

  constructor(series: ISeriesApi<"Candlestick">, borderRadius: number = 2) {
    this._series = series
    this._borderRadius = borderRadius
  }

  // Custom renderer for rounded candles
  // Note: This is a simplified version. Full implementation would require
  // custom primitive rendering which is more complex
  applyOptions(options: any) {
    this._series.applyOptions(options)
  }

  setData(data: CandlestickData<Time>[]) {
    this._series.setData(data)
  }

  update(data: CandlestickData<Time>) {
    this._series.update(data)
  }
}

export interface CryptoCandlestickData {
  time: Time
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

interface CryptoCandlestickChartProps {
  symbol: string
  icon: string
  data: CryptoCandlestickData[]
  onClose?: () => void
  showCloseButton?: boolean
}

export function CryptoCandlestickChart({ symbol, icon, data, onClose, showCloseButton = true }: CryptoCandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current) return

    // Create chart instance
    // Using standard color formats (hex/rgb) instead of oklch for compatibility
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: "transparent" },
        textColor: "#9ca3af", // Equivalent to oklch(0.68 0.015 270)
      },
      grid: {
        vertLines: { color: "rgba(75, 85, 99, 0.25)" }, // Equivalent to oklch(0.28 0.015 270 / 0.25)
        horzLines: { color: "rgba(75, 85, 99, 0.25)" },
      },
      crosshair: {
        mode: 1, // Normal crosshair mode
      },
      rightPriceScale: {
        borderColor: "#4b5563", // Equivalent to oklch(0.28 0.015 270)
        visible: true,
        scaleMargins: {
          top: 0.1,
          bottom: 0.1,
        },
      },
      timeScale: {
        borderColor: "#4b5563",
        timeVisible: true,
        secondsVisible: false,
        visible: true,
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      handleScale: {
        axisPressedMouseMove: {
          time: true,
          price: true,
        },
      },
    })

    // Create candlestick series using v5 API
    // In v5, use chart.addSeries(CandlestickSeries, options) instead of addCandlestickSeries
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderUpColor: "#22c55e",
      borderDownColor: "#ef4444",
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    })

    // Set data
    candlestickSeries.setData(data)

    // Fit content to view
    chart.timeScale().fitContent()

    chartRef.current = chart
    seriesRef.current = candlestickSeries

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        })
      }
    }

    window.addEventListener("resize", handleResize)

    // Also observe container size changes (e.g., when panel collapses/expands)
    const containerEl = chartContainerRef.current
    let resizeTimeout: NodeJS.Timeout | null = null
    const resizeObserver = new ResizeObserver(() => {
      if (!chartRef.current || !containerEl) return
      
      // Debounce resize to avoid excessive updates during animation
      if (resizeTimeout) clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        if (!chartRef.current || !containerEl) return
        const rect = containerEl.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          chartRef.current.applyOptions({
            width: Math.max(0, Math.floor(rect.width)),
            height: Math.max(0, Math.floor(rect.height)),
          })
          // Ensure content fits after resize
          chartRef.current.timeScale().fitContent()
        }
      }, 150)
    })
    resizeObserver.observe(containerEl)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (resizeTimeout) clearTimeout(resizeTimeout)
      chart.remove()
      resizeObserver.disconnect()
    }
  }, [data])

  return (
    <Card className="p-1.5 lg:p-2 shadow-lg border-2 border-b-0 enhanced-card flex flex-col h-full overflow-hidden relative">
      <div className="flex items-center justify-between mb-1 flex-shrink-0 px-0.5">
        <div className="flex items-center gap-1 lg:gap-1.5">
          <img src={icon} alt={symbol} className="w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full" />
          <h2 className="text-xs lg:text-sm font-bold tracking-wide font-impact">{symbol} K-LINE</h2>
        </div>
        {showCloseButton && onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-5 w-5 lg:h-6 lg:w-6 p-0 hover:bg-destructive/10 transition-colors"
          >
            <X className="h-2.5 w-2.5 lg:h-3 lg:w-3" />
          </Button>
        )}
      </div>

      <div ref={chartContainerRef} className="relative flex-1 min-h-[300px] lg:min-h-[320px]" />
    </Card>
  )
}

