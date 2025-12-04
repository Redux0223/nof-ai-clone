"use client"

import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AI_MODELS, generateRecentTrades } from "@/lib/mock-data"
import Image from "next/image"
import { ModelChat } from "./model-chat"
import { PositionsView } from "./positions-view"
import { ReadmeView } from "./readme-view"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { getAdaptiveColor } from "@/lib/utils"
import { useTheme } from "next-themes"

export function TradeFeed() {
  // Initialize with empty array to avoid hydration mismatch
  // Data will be generated on client mount
  const [trades, setTrades] = useState<ReturnType<typeof generateRecentTrades>>([])
  const [flashingTrades, setFlashingTrades] = useState<Set<string>>(new Set())
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    // Generate initial data on client mount
    setTrades(generateRecentTrades())

    // Update trades every 10 seconds
    const interval = setInterval(() => {
      const newTrades = generateRecentTrades()
      
      // Detect new trades by comparing IDs
      setTrades(prevTrades => {
        const prevIds = new Set(prevTrades.map(t => `${t.modelId}-${t.timestamp}`))
        const newTradeIds = newTrades
          .filter(t => !prevIds.has(`${t.modelId}-${t.timestamp}`))
          .map(t => `${t.modelId}-${t.timestamp}`)
        
        // Trigger flash animation for new trades
        if (newTradeIds.length > 0) {
          setFlashingTrades(new Set(newTradeIds))
          
          // Remove flash after 500ms
          setTimeout(() => {
            setFlashingTrades(new Set())
          }, 500)
        }
        
        return newTrades
      })
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  // Limit to 5-6 trades for compact display on desktop
  const displayedTrades = trades.slice(0, 6)

  return (
    <Card className="p-2.5 lg:p-3 flex flex-col shadow-lg border-2 border-b-0 enhanced-card h-[500px] lg:h-full lg:min-h-0">
      <Tabs defaultValue="trades" className="flex-1 flex flex-col min-h-0">
        <TabsList className="grid w-full grid-cols-4 mb-2 h-auto bg-muted/50 gap-1">
          <TabsTrigger
            value="trades"
            className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold tracking-wider py-1.5 lg:py-2 font-electronic data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-1"
          >
            <span className="hidden sm:inline">COMPLETED<br />TRADES</span>
            <span className="sm:hidden">TRADES</span>
          </TabsTrigger>
          <TabsTrigger
            value="chat"
            className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold tracking-wider py-1.5 lg:py-2 font-electronic data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-1"
          >
            <span className="hidden sm:inline">MODELCHAT</span>
            <span className="sm:hidden">CHAT</span>
          </TabsTrigger>
          <TabsTrigger
            value="positions"
            className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold tracking-wider py-1.5 lg:py-2 font-electronic data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-1"
          >
            <span className="hidden sm:inline">POSITIONS</span>
            <span className="sm:hidden">POS</span>
          </TabsTrigger>
          <TabsTrigger
            value="readme"
            className="text-[9px] sm:text-[10px] lg:text-[11px] font-bold tracking-wider py-1.5 lg:py-2 font-electronic data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-1"
          >
            <span className="hidden sm:inline">README.TXT</span>
            <span className="sm:hidden">INFO</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trades" className="flex-1 flex flex-col mt-0 min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wider">FILTER:</span>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] h-8 text-xs font-semibold border-2">
                  <SelectValue placeholder="ALL MODELS" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">ALL MODELS ▼</SelectItem>
                  {AI_MODELS.map((model) => (
                    <SelectItem key={model.id} value={model.id}>
                      {model.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <span className="text-xs text-muted-foreground font-mono hidden lg:inline">Last 6 Trades</span>
            <span className="text-xs text-muted-foreground font-mono lg:hidden">Last 100 Trades</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 lg:space-y-2 pr-2 min-h-0 relative">
            <AnimatePresence mode="popLayout">
              {displayedTrades.map((trade, idx) => {
                const model = AI_MODELS.find((m) => m.id === trade.modelId)
                if (!model) return null

                const tradeId = `${trade.modelId}-${trade.timestamp}`
                const isFlashing = flashingTrades.has(tradeId)
                const flashColor = trade.side === "long" ? "bg-success/20" : "bg-destructive/20"

                return (
                  <motion.div
                    key={`${trade.modelId}-${trade.timestamp}-${idx}`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut", delay: idx * 0.05 }}
                    className={`border-b-2 border-border pb-2.5 lg:pb-2 last:border-0 hover:bg-accent/30 hover:shadow-sm transition-all duration-200 ease-in-out p-2.5 lg:p-2 rounded-md cursor-pointer ${isFlashing ? `${flashColor} motion-safe:animate-pulse` : ''}`}
                  >
                    <div className="flex items-start gap-2 mb-1.5 lg:mb-1">
                      <Image
                        src={model.logo || "/placeholder.svg"}
                        alt={model.name}
                        width={18}
                        height={18}
                        className="mt-0.5 rounded-sm lg:w-[16px] lg:h-[16px]"
                      />
                      <div className="flex-1">
                        <div className="text-sm lg:text-base leading-relaxed lg:leading-snug font-bold-art">
                          <span style={{ color: getAdaptiveColor(model.color, isDark) }} className="font-bold">
                            {model.name}
                          </span>{" "}
                          completed a{" "}
                          <span
                            className={trade.side === "long" ? "text-success font-bold" : "text-destructive font-bold"}
                          >
                            {trade.side}
                          </span>{" "}
                          trade on <span className="font-bold">{trade.coin}</span>!
                        </div>
                        <div className="text-xs lg:text-[10px] text-muted-foreground mt-0.5 lg:mt-0 font-mono">{trade.timestamp}</div>
                      </div>
                    </div>

                    <div className="ml-5 lg:ml-4 space-y-0.5 lg:space-y-0 text-xs lg:text-[11px] font-mono leading-relaxed lg:leading-tight">
                      <div>
                        Price: <span className="font-semibold">${trade.entryPrice.toLocaleString()}</span> →{" "}
                        <span className="font-semibold">${trade.exitPrice.toLocaleString()}</span>
                      </div>
                      <div>
                        Quantity: <span className="font-semibold">{trade.quantity.toLocaleString()}</span>
                      </div>
                      <div>
                        Notional: <span className="font-semibold">${trade.notionalEntry.toLocaleString()}</span> →{" "}
                        <span className="font-semibold">${trade.notionalExit.toLocaleString()}</span>
                      </div>
                      <div>
                        Holding time: <span className="font-semibold">{trade.holdingTime}</span>
                      </div>
                      <div className="pt-0.5 lg:pt-0 text-xs lg:text-[10px]">
                        NET P&L:{" "}
                        <span
                          className={
                            trade.netPnL >= 0
                              ? "text-success font-bold text-sm lg:text-xs"
                              : "text-destructive font-bold text-sm lg:text-xs"
                          }
                        >
                          {trade.netPnL >= 0 ? "" : "-"}${Math.abs(trade.netPnL).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </TabsContent>

        <TabsContent value="chat" className="flex-1 flex flex-col mt-0 min-h-0 overflow-hidden">
          <ModelChat />
        </TabsContent>

        <TabsContent value="positions" className="flex-1 flex flex-col mt-0 min-h-0 overflow-hidden">
          <PositionsView />
        </TabsContent>

        <TabsContent value="readme" className="flex-1 flex flex-col mt-0 min-h-0 overflow-hidden">
          <ReadmeView />
        </TabsContent>
      </Tabs>
    </Card>
  )
}
