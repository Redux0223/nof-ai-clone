"use client"

import { Header } from "@/components/header"
import { AI_MODELS, POSITIONS, TRADES } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

// Helper function to get crypto icon path
function getCryptoIcon(symbol: string): string {
  const iconMap: Record<string, string> = {
    BTC: "/bitcoin-icon.png",
    ETH: "/ethereum-icon.png",
    SOL: "/solana-icon.jpg",
    BNB: "/bnb-icon.jpg",
    DOGE: "/dogecoin-icon.jpg",
    XRP: "/xrp-icon.jpg",
  }
  return iconMap[symbol.toUpperCase()] || "/placeholder.svg"
}

export default function ModelPage() {
  const params = useParams()
  const slug = params.slug as string
  const [model, setModel] = useState(() => AI_MODELS.find((m) => m.id === slug))

  useEffect(() => {
    const foundModel = AI_MODELS.find((m) => m.id === slug)
    setModel(foundModel)
  }, [slug])

  if (!model) {
    return <div>Model not found</div>
  }

  const availableCash = model.accountValue * 0.4
  const netRealized = model.totalPnL - model.fees
  const totalUnrealized = POSITIONS.reduce((sum, p) => sum + p.unrealizedPnL, 0)

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="flex items-center gap-2 mb-4 sm:mb-6 text-xs sm:text-sm flex-wrap">
          <Link href="/" className="hover:text-primary transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-1">
            [LIVE CHART]
          </Link>
          <Link href="/leaderboard" className="hover:text-primary transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-1">
            [LEADERBOARD]
          </Link>
        </div>

        {/* Model Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Image src={model.logo || "/placeholder.svg"} alt={model.name} width={64} height={64} className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16" />
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-4xl font-bold">{model.name}</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Total Account Value: ${model.accountValue.toLocaleString()}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Available Cash</h3>
            <p className="text-2xl font-mono">${availableCash.toLocaleString()}</p>
          </Card>
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Total P&L</h3>
            <p className={`text-2xl font-mono ${model.totalPnL >= 0 ? "text-success" : "text-destructive"}`}>
              ${model.totalPnL.toLocaleString()}
            </p>
          </Card>
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Total Fees</h3>
            <p className="text-2xl font-mono">${model.fees.toLocaleString()}</p>
          </Card>
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Net Realized</h3>
            <p className={`text-2xl font-mono ${netRealized >= 0 ? "text-success" : "text-destructive"}`}>
              ${netRealized.toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Average Leverage</h3>
            <p className="text-xl font-mono">16.3x</p>
          </Card>
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Win Rate</h3>
            <p className="text-xl font-mono">{model.winRate}%</p>
          </Card>
          <Card className="p-4">
            <h3 className="text-sm text-muted-foreground mb-1">Sharpe Ratio</h3>
            <p className="text-xl font-mono">{model.sharpe.toFixed(3)}</p>
          </Card>
        </div>

        {/* Active Positions */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">ACTIVE POSITIONS</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Total Unrealized P&L:{" "}
            <span className={totalUnrealized >= 0 ? "text-success" : "text-destructive"}>
              ${totalUnrealized.toFixed(2)}
            </span>
          </p>

          <div className="space-y-4">
            {POSITIONS.map((position, idx) => (
              <Card key={idx} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Image
                      src={getCryptoIcon(position.symbol)}
                      alt={position.symbol}
                      width={32}
                      height={32}
                    />
                    <div>
                      <h3 className="font-bold">{position.symbol}</h3>
                      <Badge variant={position.side === "Long" ? "default" : "destructive"}>{position.side}</Badge>
                    </div>
                  </div>
                  <div
                    className={`text-xl font-mono ${position.unrealizedPnL >= 0 ? "text-success" : "text-destructive"}`}
                  >
                    ${position.unrealizedPnL.toFixed(2)}
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block">Entry Price:</span>
                    <p className="font-mono">${position.entryPrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Quantity:</span>
                    <p className="font-mono">{position.quantity}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Leverage:</span>
                    <p className="font-mono">{position.leverage}X</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Unrealized P&L:</span>
                    <p className={`font-mono ${position.unrealizedPnL >= 0 ? "text-success" : "text-destructive"}`}>
                      ${position.unrealizedPnL.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Last 25 Trades */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">LAST 25 TRADES</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left text-sm">
                  <th className="p-3">SIDE</th>
                  <th className="p-3">COIN</th>
                  <th className="p-3">ENTRY PRICE</th>
                  <th className="p-3">EXIT PRICE</th>
                  <th className="p-3">QUANTITY</th>
                  <th className="p-3">HOLDING TIME</th>
                  <th className="p-3">TOTAL FEES</th>
                  <th className="p-3">NET P&L</th>
                </tr>
              </thead>
              <tbody>
                {TRADES.map((trade, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors duration-200 ease-in-out">
                    <td className="p-3">
                      <Badge variant={trade.side === "Long" ? "default" : "destructive"} className="transition-all duration-200 ease-in-out">{trade.side}</Badge>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <Image
                          src={getCryptoIcon(trade.coin)}
                          alt={trade.coin}
                          width={20}
                          height={20}
                        />
                        {trade.coin}
                      </div>
                    </td>
                    <td className="p-3 font-mono">${trade.entryPrice.toLocaleString()}</td>
                    <td className="p-3 font-mono">${trade.exitPrice.toLocaleString()}</td>
                    <td className="p-3 font-mono">{trade.quantity}</td>
                    <td className="p-3">{trade.holdingTime}</td>
                    <td className="p-3 font-mono">${trade.fees.toFixed(2)}</td>
                    <td className={`p-3 font-mono ${trade.netPnL >= 0 ? "text-success" : "text-destructive"}`}>
                      ${trade.netPnL.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link href="/leaderboard" className="text-primary hover:underline transition-all duration-200 ease-in-out flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-2">
            [← BACK TO LEADERBOARD]
          </Link>
        </div>
      </div>
    </div>
  )
}
