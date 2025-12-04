'use client'

import { useEffect, useRef } from 'react'
import { createChart, ColorType, IChartApi, ISeriesApi } from 'lightweight-charts'

interface ModelPerformanceChartProps {
  data: Array<{
    date: string
    value: number
  }>
  color?: string
}

export function ModelPerformanceChart({ data, color = '#2962FF' }: ModelPerformanceChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current) return
    
    // Ensure container has dimensions
    const container = chartContainerRef.current
    if (!container.clientWidth || !container.clientHeight) {
      console.warn('Chart container has no dimensions')
      return
    }

    try {
      // Create chart
      const chart = createChart(container, {
        layout: {
          background: { type: ColorType.Solid, color: 'transparent' },
          textColor: '#9CA3AF',
        },
        grid: {
          vertLines: { color: 'rgba(42, 46, 57, 0.3)' },
          horzLines: { color: 'rgba(42, 46, 57, 0.3)' },
        },
        width: container.clientWidth,
        height: 300,
        timeScale: {
          timeVisible: true,
          secondsVisible: false,
        },
        rightPriceScale: {
          borderColor: 'rgba(197, 203, 206, 0.3)',
        },
        crosshair: {
          vertLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.1)',
            style: 0,
          },
          horzLine: {
            width: 1,
            color: 'rgba(224, 227, 235, 0.1)',
            style: 0,
          },
        },
      })

      // Verify chart was created successfully
      if (!chart || typeof chart.addAreaSeries !== 'function') {
        console.error('Chart creation failed or addAreaSeries not available')
        return
      }

      chartRef.current = chart

      // Create area series
      const areaSeries = chart.addAreaSeries({
        lineColor: color,
        topColor: color + '80',
        bottomColor: color + '00',
        lineWidth: 2,
        priceFormat: {
          type: 'price',
          precision: 2,
          minMove: 0.01,
        },
      })

      seriesRef.current = areaSeries

      // Format and set data
      const formattedData = data.map((item) => ({
        time: item.date as any,
        value: item.value,
      }))

      areaSeries.setData(formattedData)

      // Fit content
      chart.timeScale().fitContent()

      // Handle resize
      const handleResize = () => {
        if (chartContainerRef.current && chartRef.current) {
          chartRef.current.applyOptions({
            width: chartContainerRef.current.clientWidth,
          })
        }
      }

      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
        if (chartRef.current) {
          chartRef.current.remove()
        }
      }
    } catch (error) {
      console.error('Error creating chart:', error)
    }
  }, [data, color])

  return <div ref={chartContainerRef} className="w-full" />
}

