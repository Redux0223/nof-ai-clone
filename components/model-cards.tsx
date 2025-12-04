"use client"

import { Card } from "@/components/ui/card"
import { AI_MODELS, generate24hPerformanceData } from "@/lib/mock-data"
import Image from "next/image"
import { useState, useEffect, useMemo, memo, useRef } from "react"
import { ScrambleNumber } from "./scramble-number"
import { ResponsiveContainer, AreaChart, Area } from "recharts"

interface ModelCardsProps {
  onModelSelect?: (model: typeof AI_MODELS[0]) => void
}

const getNumber = (value: unknown, fallback = 0) => {
  if (typeof value === "number" && Number.isFinite(value)) return value
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

// 🚀 性能优化：使用 memo 避免不必要的重渲染
const ModelCardWithEffect = memo(function ModelCardWithEffect({ 
  children, 
  className,
  ...props 
}: { 
  children: React.ReactNode
  className?: string
  [key: string]: any
}) {
  return (
    <Card 
      className={className}
      {...props}
    >
      <div className="absolute inset-0 z-40 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-400">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/15 to-transparent dark:via-purple-500/10 animate-gradient-sweep" />
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </Card>
  )
})

export function ModelCards({ onModelSelect }: ModelCardsProps = {}) {
  const [modelData, setModelData] = useState(AI_MODELS)
  const [btcValue, setBtcValue] = useState(10411.15)
  
  // 🚀 性能优化：使用 useRef 追踪 previous values，避免额外的状态更新
  const previousValuesRef = useRef<Record<string, number>>({})

  // Generate 24h performance data for each model (memoized)
  const performanceData = useMemo(() => {
    const data: Record<string, ReturnType<typeof generate24hPerformanceData>> = {}
    AI_MODELS.forEach(model => {
      data[model.id] = generate24hPerformanceData(getNumber(model.accountValue))
    })
    data['btc'] = generate24hPerformanceData(10411.15)
    return data
  }, [])

  useEffect(() => {
    // Initialize previous values
    AI_MODELS.forEach(model => {
      previousValuesRef.current[model.id] = getNumber(model.accountValue)
    })
    previousValuesRef.current['btc'] = 10411.15

    const interval = setInterval(() => {
      // 🚀 性能优化：批量更新，保存旧值到 ref，然后一次性更新状态
      setModelData((prev) => {
        return prev.map((model) => {
          const currentValue = getNumber(model.accountValue)
          // 保存当前值作为下一次的 previous value
          previousValuesRef.current[model.id] = currentValue
          return {
            ...model,
            accountValue: currentValue * (1 + (Math.random() - 0.5) * 0.002),
          }
        })
      })

      setBtcValue((prev) => {
        // 保存当前值作为下一次的 previous value
        previousValuesRef.current['btc'] = prev
        return prev * (1 + (Math.random() - 0.5) * 0.001)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:grid-cols-7 lg:gap-1.5">
        {modelData.map((model, idx) => {
          const currentValue = getNumber(model.accountValue)
          const previousValue = previousValuesRef.current[model.id] ?? currentValue
          const isUp = currentValue > previousValue
          const isDown = currentValue < previousValue
          const trendColor = isUp ? 'text-green-500' : isDown ? 'text-red-500' : ''
          const name = model.name ?? model.id ?? 'Model'
          const logo = model.logo ?? "/placeholder.svg"

          return (
            <button
              key={model.id}
              onClick={() => onModelSelect?.(model)}
              style={{ animationDelay: `${idx * 50}ms` }}
              className="animate-in fade-in slide-in-from-bottom-2 duration-300 w-full text-left"
            >
            <ModelCardWithEffect className="model-card-gradient enhanced-card h-full p-1.5 lg:p-1.5 transition-all duration-300 ease-in-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 group/card overflow-hidden">
              <div className="flex flex-col gap-1 h-full min-h-[48px] lg:min-h-0">
                <div className="flex items-center gap-1.5 lg:gap-2">
                  <Image
                    src={logo}
                    alt={name}
                    width={32}
                    height={32}
                    className="rounded transition-transform duration-200 ease-in-out group-hover/card:scale-110 flex-shrink-0 lg:w-8 lg:h-8"
                  />
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <h3 className="text-[9px] lg:text-[10px] font-bold leading-tight font-geometric transition-colors duration-200 ease-in-out group-hover/card:text-primary truncate">{name}</h3>
                    <p className={`text-xs lg:text-sm font-mono font-bold ${trendColor} leading-tight`}>
                      <ScrambleNumber value={currentValue} decimals={2} prefix="$" />
                    </p>
                  </div>
                </div>
                {/* Mini Chart */}
                <div className="h-[40px] w-full hidden lg:block">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData[model.id] || []} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id={`gradient-${model.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={model.color} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={model.color} stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={model.color}
                        strokeWidth={1.5}
                        fill={`url(#gradient-${model.id})`}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </ModelCardWithEffect>
          </button>
        )
      })}
      <ModelCardWithEffect 
        className="model-card-gradient enhanced-card h-full p-1.5 lg:p-1.5 transition-all duration-300 ease-in-out animate-in fade-in slide-in-from-bottom-2 duration-300 group/card overflow-hidden"
        style={{ animationDelay: `${modelData.length * 50}ms` }}
      >
        <div className="flex flex-col gap-1 h-full min-h-[48px] lg:min-h-0">
          <div className="flex items-center gap-1.5 lg:gap-2">
            <Image src="/bitcoin-icon.png" alt="BTC" width={32} height={32} className="transition-transform duration-200 ease-in-out group-hover/card:scale-110 flex-shrink-0 lg:w-8 lg:h-8" />
            <div className="flex flex-col justify-center min-w-0 flex-1">
              <h3 className="text-[9px] lg:text-[10px] font-bold leading-tight font-geometric truncate">BTC BUYHOLD</h3>
              <p className={`text-xs lg:text-sm font-mono font-bold ${
                btcValue > getNumber(previousValuesRef.current['btc'], btcValue) ? 'text-green-500' : 
                btcValue < getNumber(previousValuesRef.current['btc'], btcValue) ? 'text-red-500' : ''
              } leading-tight`}>
                <ScrambleNumber value={btcValue} decimals={2} prefix="$" />
              </p>
            </div>
          </div>
          {/* Mini Chart for BTC */}
          <div className="h-[40px] w-full hidden lg:block">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData['btc'] || []} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradient-btc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f7931a" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f7931a" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#f7931a"
                  strokeWidth={1.5}
                  fill="url(#gradient-btc)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </ModelCardWithEffect>
    </div>
  )
}
