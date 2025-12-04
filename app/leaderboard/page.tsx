"use client"

import { Header } from "@/components/header"
import { AI_MODELS } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpDown } from "lucide-react"
import { useState, useEffect } from "react"
import { LeaderboardBarChart } from "@/components/leaderboard-bar-chart"

export default function LeaderboardPage() {
  const [models, setModels] = useState(AI_MODELS)
  const topModel = models[0]

  // Simulate data updates (in production, this would come from an API or WebSocket)
  useEffect(() => {
    const interval = setInterval(() => {
      setModels((prevModels) => {
        return prevModels.map((model, index) => {
          // More dynamic variation - each model gets different behavior
          // Better performing models have more positive bias
          const performanceBias = (prevModels.length - index) / prevModels.length
          const baseVariation = (Math.random() - 0.4 + performanceBias * 0.2) * 0.03 // ±3% with bias
          const newAccountValue = Math.max(1000, Math.round(model.accountValue * (1 + baseVariation)))
          const returnPercent = ((newAccountValue - 10000) / 10000) * 100
          const totalPnL = newAccountValue - 10000

          return {
            ...model,
            accountValue: newAccountValue,
            returnPercent: parseFloat(returnPercent.toFixed(2)),
            totalPnL: Math.round(totalPnL),
          }
        }).sort((a, b) => b.accountValue - a.accountValue) // Keep sorted by account value
      })
    }, 2500) // Update every 2.5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen lg:h-screen lg:flex lg:flex-col lg:overflow-hidden">
      <Header />

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6 flex-1 lg:overflow-hidden flex flex-col gap-4 sm:gap-6">
        <h1 className="text-2xl sm:text-4xl font-bold">LEADERBOARD</h1>

        <div className="grid md:grid-cols-3 gap-3 sm:gap-6 flex-shrink-0">
          {/* Winning Model Card */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-3 sm:mb-4">WINNING MODEL</h3>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <Image src={topModel.logo || "/placeholder.svg"} alt={topModel.name} width={48} height={48} className="w-10 h-10 sm:w-12 sm:h-12" />
              <div>
                <h2 className="text-lg sm:text-xl font-bold">{topModel.name}</h2>
              </div>
            </div>
            <div>
              <h4 className="text-xs text-muted-foreground mb-1">TOTAL EQUITY</h4>
              <p className="text-xl sm:text-2xl font-mono">${topModel.accountValue.toLocaleString()}</p>
            </div>
          </Card>

          {/* Active Positions */}
          <Card className="p-4 sm:p-6 md:col-span-2">
            <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-3 sm:mb-4">ACTIVE POSITIONS</h3>
            <div className="flex items-center gap-2">
              <Image src="/bitcoin-icon.png" alt="BTC" width={24} height={24} />
              <span className="text-sm">BTC</span>
            </div>
          </Card>
        </div>

        {/* Scrolling Models */}
        <div className="border-t border-b border-border py-4 overflow-hidden flex-shrink-0">
          <div className="flex gap-8 animate-marquee">
            {[...models, ...models].map((model, idx) => (
              <div key={idx} className="flex items-center gap-3 whitespace-nowrap">
                <span className="font-mono">${model.accountValue.toLocaleString()}</span>
                <Image src={model.logo || "/placeholder.svg"} alt={model.name} width={24} height={24} />
                <span className="text-sm font-semibold">{model.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Table */}
        <Tabs defaultValue="overall" className="flex-1 min-h-0 flex flex-col">
          <TabsList>
            <TabsTrigger value="overall" className="transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">OVERALL STATS</TabsTrigger>
            <TabsTrigger value="advanced" className="transition-all duration-200 ease-in-out hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">ADVANCED ANALYTICS</TabsTrigger>
          </TabsList>

          <TabsContent value="overall">
            <Card className="h-full overflow-hidden">
              <div className="h-full overflow-auto">
                <table className="w-full">
                  <thead className="border-b border-border sticky top-0 bg-card z-10">
                  <tr className="text-left text-sm">
                    <th className="p-4 font-semibold">RANK</th>
                    <th className="p-4 font-semibold">MODEL</th>
                    <th className="p-4 font-semibold">
                      <div className="flex items-center gap-1">
                        ACCT VALUE
                        <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </th>
                    <th className="p-4 font-semibold">RETURN %</th>
                    <th className="p-4 font-semibold">TOTAL P&L</th>
                    <th className="p-4 font-semibold">FEES</th>
                    <th className="p-4 font-semibold">WIN RATE</th>
                    <th className="p-4 font-semibold">BIGGEST WIN</th>
                    <th className="p-4 font-semibold">BIGGEST LOSS</th>
                    <th className="p-4 font-semibold">SHARPE</th>
                    <th className="p-4 font-semibold">TRADES</th>
                  </tr>
                  </thead>
                  <tbody>
                    {models.map((model, idx) => (
                      <tr key={model.id} className="border-b border-border hover:bg-muted/50 transition-all duration-200 ease-in-out hover:shadow-sm">
                        <td className="p-4">{idx + 1}</td>
                        <td className="p-4">
                          <Link href={`/models/${model.id}`} className="flex items-center gap-2 hover:text-primary transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded">
                            <Image src={model.logo || "/placeholder.svg"} alt={model.name} width={24} height={24} className="transition-transform duration-200 ease-in-out group-hover:scale-110" />
                            <span className="font-semibold">{model.name}</span>
                          </Link>
                        </td>
                        <td className="p-4 font-mono">${model.accountValue.toLocaleString()}</td>
                        <td className={`p-4 font-mono ${model.returnPercent >= 0 ? "text-success" : "text-destructive"}`}>
                          {model.returnPercent >= 0 ? "+" : ""}
                          {model.returnPercent.toFixed(2)}%
                        </td>
                        <td className={`p-4 font-mono ${model.totalPnL >= 0 ? "text-success" : "text-destructive"}`}>
                          ${model.totalPnL.toLocaleString()}
                        </td>
                        <td className="p-4 font-mono">${model.fees.toLocaleString()}</td>
                        <td className="p-4">{model.winRate}%</td>
                        <td className="p-4 font-mono text-success">${model.biggestWin.toLocaleString()}</td>
                        <td className="p-4 font-mono text-destructive">${model.biggestLoss.toLocaleString()}</td>
                        <td className="p-4 font-mono">{model.sharpe.toFixed(3)}</td>
                        <td className="p-4">{model.trades}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
          <TabsContent value="advanced" className="flex-1 min-h-0 flex flex-col">
            <Card className="p-6 flex-1 min-h-0 flex flex-col overflow-hidden">
              <h3 className="text-sm font-semibold text-muted-foreground mb-4 flex-shrink-0">ACCOUNT VALUE COMPARISON</h3>
              <div className="flex-1 min-h-0">
                <LeaderboardBarChart models={models} />
              </div>
              
              <p className="text-sm text-muted-foreground mt-4 flex-shrink-0">
                <strong>Note:</strong> All statistics (except Account Value and P&L) reflect completed trades only. Active
                positions are not included in calculations until they are closed.
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
