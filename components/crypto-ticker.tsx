"use client"
import Image from "next/image"
import { AI_MODELS } from "@/lib/mock-data"
import { useState, useEffect } from "react"
import { ScrambleNumber } from "./scramble-number"

const CRYPTO_DATA = [
  { symbol: "BTC", price: 111243.5, icon: "/bitcoin-icon.png" },
  { symbol: "ETH", price: 3954.25, icon: "/ethereum-icon.png" },
  { symbol: "SOL", price: 192.87, icon: "/solana-icon.jpg" },
  { symbol: "BNB", price: 1126.35, icon: "/bnb-icon.jpg" },
  { symbol: "DOGE", price: 0.1976, icon: "/dogecoin-icon.jpg" },
  { symbol: "XRP", price: 2.46, icon: "/xrp-icon.jpg" },
]

interface CryptoTickerProps {
  className?: string
  onCryptoSelect?: (symbol: string, icon: string) => void
}

interface CryptoWithTrend {
  symbol: string
  price: number
  icon: string
  priceChange: number // 价格变化（正数为涨，负数为跌）
}

export function CryptoTicker({ className, onCryptoSelect }: CryptoTickerProps) {
  const [cryptoPrices, setCryptoPrices] = useState<CryptoWithTrend[]>(
    CRYPTO_DATA.map(crypto => ({ ...crypto, priceChange: 0 }))
  )
  const [modelData, setModelData] = useState(AI_MODELS)
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoPrices((prev) =>
        prev.map((crypto) => {
          const oldPrice = crypto.price
          const newPrice = crypto.price * (1 + (Math.random() - 0.5) * 0.001) // ±0.05% fluctuation
          const priceChange = newPrice - oldPrice // 计算价格变化
          return {
            ...crypto,
            price: newPrice,
            priceChange,
          }
        }),
      )

      // Update model data with small fluctuations
      setModelData((prev) =>
        prev.map((model) => ({
          ...model,
          accountValue: model.accountValue * (1 + (Math.random() - 0.5) * 0.002),
          returnPercent: ((model.accountValue - 10000) / 10000) * 100,
        })),
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const sortedModels = [...modelData].sort((a, b) => b.accountValue - a.accountValue)
  const highest = sortedModels[0]
  const lowest = sortedModels[sortedModels.length - 1]

  const handleCryptoClick = (symbol: string, icon: string) => {
    setSelectedCrypto(symbol)
    if (onCryptoSelect) {
      onCryptoSelect(symbol, icon)
    }
  }

  return (
    <div className={`border-b border-border bg-background ${className || ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 py-1 border-b border-border overflow-x-auto">
          {cryptoPrices.map((crypto) => {
            // 判断涨跌：上涨为绿色，下跌为红色
            const isUp = crypto.priceChange > 0
            const isDown = crypto.priceChange < 0
            const trendColor = isUp ? 'text-success' : isDown ? 'text-destructive' : 'text-foreground'
            
            return (
              <button
                key={crypto.symbol}
                onClick={() => handleCryptoClick(crypto.symbol, crypto.icon)}
                className={`flex items-center gap-1.5 whitespace-nowrap px-2 py-1 rounded transition-all duration-200 hover:bg-accent/50 active:scale-95 ${
                  selectedCrypto === crypto.symbol ? 'bg-accent/70 shadow-md' : ''
                }`}
              >
                <Image src={crypto.icon || "/placeholder.svg"} alt={crypto.symbol} width={16} height={16} className="lg:w-5 lg:h-5" />
                <span className="text-[11px] lg:text-xs font-bold font-geometric">{crypto.symbol}</span>
                <span className={`text-[11px] lg:text-xs font-mono font-semibold ${trendColor}`}>
                  <ScrambleNumber value={crypto.price} decimals={crypto.symbol === "DOGE" ? 4 : 2} prefix="$" />
                </span>
                {/* 涨跌箭头 */}
                {isUp && (
                  <span className="text-success text-sm">▲</span>
                )}
                {isDown && (
                  <span className="text-destructive text-sm">▼</span>
                )}
              </button>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between py-1 text-[11px] lg:text-xs gap-1 sm:gap-0">
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap w-full sm:w-auto">
            <span className="text-muted-foreground font-geometric font-bold">HIGHEST:</span>
            <Image src={highest.logo || "/placeholder.svg"} alt={highest.name} width={16} height={16} className="lg:w-5 lg:h-5" />
            <span className="font-semibold font-geometric">{highest.name}</span>
            <span className="font-mono">
              <ScrambleNumber value={highest.accountValue} decimals={2} prefix="$" />
            </span>
            <span className="text-success font-semibold">
              <ScrambleNumber value={highest.returnPercent} decimals={2} prefix="+" suffix="%" />
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap w-full sm:w-auto">
            <span className="text-muted-foreground font-geometric font-bold">LOWEST:</span>
            <Image src={lowest.logo || "/placeholder.svg"} alt={lowest.name} width={16} height={16} className="lg:w-5 lg:h-5" />
            <span className="font-semibold font-geometric">{lowest.name}</span>
            <span className="font-mono">
              <ScrambleNumber value={lowest.accountValue} decimals={2} prefix="$" />
            </span>
            <span className={`font-semibold ${lowest.returnPercent >= 0 ? "text-success" : "text-destructive"}`}>
              <ScrambleNumber value={lowest.returnPercent} decimals={2} prefix={lowest.returnPercent >= 0 ? "+" : ""} suffix="%" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
