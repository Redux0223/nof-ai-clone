"use client"

import { AI_MODELS } from "@/lib/mock-data"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ScrambleNumber } from "./scramble-number"
import { getAdaptiveColor, cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"

const MOCK_POSITIONS = {
  "gpt-5": {
    totalUnrealizedPnL: 307.58,
    availableCash: 1087.77,
    positions: [
      { side: "LONG", coin: "XRP", leverage: "15X", notional: 4606, exitPlan: "VIEW", unrealPnL: 62.81 },
      { side: "LONG", coin: "DOGE", leverage: "10X", notional: 1567, exitPlan: "VIEW", unrealPnL: 75.07 },
      { side: "LONG", coin: "BTC", leverage: "20X", notional: 5555, exitPlan: "VIEW", unrealPnL: 78.48 },
      { side: "LONG", coin: "ETH", leverage: "20X", notional: 4993, exitPlan: "VIEW", unrealPnL: 3.49 },
      { side: "LONG", coin: "SOL", leverage: "20X", notional: 4093, exitPlan: "VIEW", unrealPnL: 91.85 },
      { side: "LONG", coin: "BNB", leverage: "10X", notional: 2486, exitPlan: "VIEW", unrealPnL: -4.13 },
    ],
  },
  "grok-4": {
    totalUnrealizedPnL: 1149.08,
    availableCash: 3262.84,
    positions: [
      { side: "LONG", coin: "XRP", leverage: "10X", notional: 5835, exitPlan: "VIEW", unrealPnL: 227.65 },
      { side: "LONG", coin: "DOGE", leverage: "10X", notional: 13556, exitPlan: "VIEW", unrealPnL: 810.56 },
      { side: "LONG", coin: "BTC", leverage: "20X", notional: 18888, exitPlan: "VIEW", unrealPnL: 198.48 },
      { side: "LONG", coin: "ETH", leverage: "10X", notional: 4954, exitPlan: "VIEW", unrealPnL: -42.4 },
      { side: "LONG", coin: "SOL", leverage: "10X", notional: 6122, exitPlan: "VIEW", unrealPnL: 59.92 },
      { side: "LONG", coin: "BNB", leverage: "10X", notional: 7056, exitPlan: "VIEW", unrealPnL: -105.13 },
    ],
  },
  "qwen3-max": {
    totalUnrealizedPnL: 6104.42,
    availableCash: 4234.19,
    positions: [
      { side: "LONG", coin: "BTC", leverage: "20X", notional: 21543, exitPlan: "VIEW", unrealPnL: 6004.23 },
      { side: "LONG", coin: "ETH", leverage: "15X", notional: 8932, exitPlan: "VIEW", unrealPnL: 234.56 },
      { side: "LONG", coin: "SOL", leverage: "10X", notional: 5621, exitPlan: "VIEW", unrealPnL: -134.37 },
    ],
  },
  "deepseek-chat-v3-1": {
    totalUnrealizedPnL: 2457.93,
    availableCash: 2891.45,
    positions: [
      { side: "LONG", coin: "BTC", leverage: "15X", notional: 15234, exitPlan: "VIEW", unrealPnL: 1823.45 },
      { side: "SHORT", coin: "ETH", leverage: "10X", notional: 8765, exitPlan: "VIEW", unrealPnL: -234.67 },
      { side: "LONG", coin: "SOL", leverage: "20X", notional: 6543, exitPlan: "VIEW", unrealPnL: 456.78 },
      { side: "LONG", coin: "DOGE", leverage: "10X", notional: 4321, exitPlan: "VIEW", unrealPnL: 234.12 },
      { side: "SHORT", coin: "BNB", leverage: "15X", notional: 7890, exitPlan: "VIEW", unrealPnL: 178.25 },
    ],
  },
  "claude-sonnet-4-5": {
    totalUnrealizedPnL: -876.34,
    availableCash: 1567.23,
    positions: [
      { side: "SHORT", coin: "BTC", leverage: "20X", notional: 12345, exitPlan: "VIEW", unrealPnL: -567.89 },
      { side: "LONG", coin: "ETH", leverage: "15X", notional: 9876, exitPlan: "VIEW", unrealPnL: 345.67 },
      { side: "SHORT", coin: "XRP", leverage: "10X", notional: 5432, exitPlan: "VIEW", unrealPnL: -234.56 },
      { side: "LONG", coin: "SOL", leverage: "10X", notional: 7654, exitPlan: "VIEW", unrealPnL: -123.45 },
      { side: "LONG", coin: "DOGE", leverage: "20X", notional: 3210, exitPlan: "VIEW", unrealPnL: -296.11 },
    ],
  },
  "gemini-2-5-pro": {
    totalUnrealizedPnL: 534.67,
    availableCash: 987.56,
    positions: [
      { side: "LONG", coin: "BTC", leverage: "10X", notional: 8765, exitPlan: "VIEW", unrealPnL: 234.56 },
      { side: "LONG", coin: "ETH", leverage: "15X", notional: 6543, exitPlan: "VIEW", unrealPnL: 123.45 },
      { side: "SHORT", coin: "SOL", leverage: "20X", notional: 4321, exitPlan: "VIEW", unrealPnL: -89.12 },
      { side: "LONG", coin: "BNB", leverage: "10X", notional: 5678, exitPlan: "VIEW", unrealPnL: 178.90 },
      { side: "LONG", coin: "XRP", leverage: "15X", notional: 3456, exitPlan: "VIEW", unrealPnL: 86.88 },
    ],
  },
}

export function PositionsView() {
  // 显示所有 6 个模型
  const displayModels = ["qwen3-max", "deepseek-chat-v3-1", "claude-sonnet-4-5", "grok-4", "gemini-2-5-pro", "gpt-5"]
  const [selectedModelId, setSelectedModelId] = useState(displayModels[0])
  const [previousPnL, setPreviousPnL] = useState<Record<string, number>>({})
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  // Simulate real-time P&L changes for dramatic effect
  useEffect(() => {
    const interval = setInterval(() => {
      // 模拟 P&L 微小变化，制造动态效果
      const model = AI_MODELS.find((m) => m.id === selectedModelId)
      const posData = MOCK_POSITIONS[selectedModelId as keyof typeof MOCK_POSITIONS]
      
      if (model && posData) {
        const totalPnL = posData.positions.reduce((sum, pos) => sum + pos.unrealPnL, 0)
        setPreviousPnL(prev => ({
          ...prev,
          [selectedModelId]: totalPnL
        }))
      }
    }, 3000) // 每3秒更新一次

    return () => clearInterval(interval)
  }, [selectedModelId])

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* 模型切换导航栏 - 支持横向滚动 */}
      <div className="flex-none border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="flex items-center gap-2 px-4 py-2 overflow-x-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          {displayModels.map((modelId) => {
            const model = AI_MODELS.find((m) => m.id === modelId)
            if (!model) return null

            const isActive = selectedModelId === modelId
            const posData = MOCK_POSITIONS[modelId as keyof typeof MOCK_POSITIONS]
            const totalPnL = posData?.positions.reduce((sum, pos) => sum + pos.unrealPnL, 0) || 0
            const prevPnL = previousPnL[modelId] || totalPnL
            const isGaining = totalPnL > prevPnL
            const isLosing = totalPnL < prevPnL

            return (
              <button
                key={modelId}
                onClick={() => setSelectedModelId(modelId)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200 flex-shrink-0",
                  "border hover:scale-105 active:scale-95",
                  isActive
                    ? "bg-accent border-accent-foreground/20 shadow-lg"
                    : "bg-card/50 border-border hover:bg-accent/50"
                )}
              >
                <Image
                  src={model.logo || "/placeholder.svg"}
                  alt={model.name}
                  width={20}
                  height={20}
                  className="rounded"
                />
                <div className="flex flex-col items-start">
                  <span
                    style={{ color: isActive ? getAdaptiveColor(model.color, isDark) : undefined }}
                    className={cn(
                      "text-xs font-bold leading-none",
                      !isActive && "text-muted-foreground"
                    )}
                  >
                    {model.name}
                  </span>
                  <span
                    className={cn(
                      "text-xs font-mono font-bold leading-none mt-1",
                      totalPnL >= 0 ? "text-success" : "text-destructive",
                      isGaining && "animate-pulse",
                      isLosing && "animate-pulse"
                    )}
                  >
                    {totalPnL >= 0 ? "+" : ""}${totalPnL.toFixed(2)}
                  </span>
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-foreground"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* 持仓表格区域 - 带动画切换 */}
      <div className="flex-1 overflow-y-auto pr-2 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedModelId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="py-4"
          >
            {(() => {
              const modelId = selectedModelId
              const model = AI_MODELS.find((m) => m.id === modelId)
              const posData = MOCK_POSITIONS[modelId as keyof typeof MOCK_POSITIONS]
              if (!model || !posData) return null

              // Calculate max notional value for depth bar visualization
              const maxNotional = Math.max(...posData.positions.map(p => p.notional))
              const totalPnL = posData.positions.reduce((sum, pos) => sum + pos.unrealPnL, 0)
              const prevPnL = previousPnL[modelId] || totalPnL
              const pnlChange = totalPnL - prevPnL

              return (
                <div className="border-2 border-border rounded-lg p-4 bg-card/50">
                  <div className="flex items-center gap-2 mb-3">
                    <Image src={model.logo || "/placeholder.svg"} alt={model.name} width={24} height={24} />
                    <span style={{ color: getAdaptiveColor(model.color, isDark) }} className="font-bold text-lg tracking-wide">
                      {model.name}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-4 mb-3">
                    <div className="relative">
                      <span className="text-xs text-muted-foreground font-mono">TOTAL UNREALIZED P&L:</span>
                      <motion.span
                        key={`pnl-${modelId}-${totalPnL}`}
                        initial={{ scale: 1 }}
                        animate={{
                          scale: pnlChange !== 0 ? [1, 1.2, 1] : 1,
                          color: pnlChange > 0 ? ["#ffffff", "#22c55e", "#22c55e"] : pnlChange < 0 ? ["#ffffff", "#ef4444", "#ef4444"] : undefined
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className={cn(
                          "ml-2 text-lg font-bold font-mono inline-block",
                          totalPnL >= 0 ? 'text-success' : 'text-destructive'
                        )}
                      >
                        <ScrambleNumber
                          value={totalPnL}
                          decimals={2}
                          prefix="$"
                        />
                      </motion.span>
                      
                      {/* 涨跌动态指示器 */}
                      <AnimatePresence>
                        {pnlChange > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute -right-8 top-0 text-success text-xl font-bold"
                          >
                            ▲
                          </motion.div>
                        )}
                        {pnlChange < 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute -right-8 top-0 text-destructive text-xl font-bold"
                          >
                            ▼
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-2 px-2 font-bold">SIDE</th>
                    <th className="text-left py-2 px-2 font-bold">COIN</th>
                    <th className="text-left py-2 px-2 font-bold">LEVERAGE</th>
                    <th className="text-right py-2 px-2 font-bold">NOTIONAL</th>
                    <th className="text-center py-2 px-2 font-bold">EXIT PLAN</th>
                    <th className="text-right py-2 px-2 font-bold">UNREAL P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {posData.positions.map((pos, idx) => {
                    // Calculate depth bar width percentage
                    const depthPercentage = maxNotional > 0 ? (pos.notional / maxNotional) * 100 : 0
                    const isProfitable = pos.unrealPnL >= 0

                    return (
                      <motion.tr
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.3 }}
                        className="border-b border-border/50 hover:bg-accent/20 transition-colors duration-200 ease-in-out group"
                      >
                        <td className="py-2 px-2">
                          <span className={pos.side === "LONG" ? "text-success font-bold" : "text-destructive font-bold"}>
                            {pos.side}
                          </span>
                        </td>
                        <td className="py-2 px-2 font-bold">{pos.coin}</td>
                        <td className="py-2 px-2">{pos.leverage}</td>
                        {/* Notional column with depth bar visualization */}
                        <td className="py-2 px-2 text-right relative overflow-hidden">
                          {/* Depth bar background */}
                          <div 
                            className="absolute inset-0 bg-success/10 dark:bg-success/10 transition-all duration-300 ease-in-out"
                            style={{ 
                              width: `${depthPercentage}%`,
                              right: 0,
                              left: 'auto'
                            }}
                          />
                          {/* Value text */}
                          <span className="relative z-10">
                            <ScrambleNumber value={pos.notional} decimals={0} prefix="$" />
                          </span>
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-transparent transition-all duration-200 ease-in-out hover:bg-accent hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            {pos.exitPlan}
                          </Button>
                        </td>
                        <td className="py-2 px-2 text-right relative">
                          <motion.span
                            animate={{
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 1,
                            }}
                            className={cn(
                              "font-bold inline-block",
                              isProfitable ? "text-success" : "text-destructive"
                            )}
                          >
                            <ScrambleNumber value={pos.unrealPnL} decimals={2} prefix="$" />
                          </motion.span>
                          
                          {/* 动态涨跌背景光晕 */}
                          <motion.div
                            className={cn(
                              "absolute inset-0 rounded opacity-0 group-hover:opacity-20",
                              isProfitable ? "bg-success" : "bg-destructive"
                            )}
                            animate={{
                              opacity: [0, 0.3, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        </td>
                      </motion.tr>
                    )
                  })}
                    </tbody>
                    </table>
                  </div>

                  <motion.div
                    className="mt-2 text-xs font-mono text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span>AVAILABLE CASH: </span>
                    <span className="font-bold text-foreground">
                      <ScrambleNumber value={posData.availableCash} decimals={2} prefix="$" />
                    </span>
                  </motion.div>
                </div>
              )
            })()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
