'use client'

import { useState, useMemo } from 'react'
import { ModelTradingChart } from './model-trading-chart'
import { 
  generateMockCandlestickData,
  generateMockTradingSignals 
} from '@/lib/mock-model-data'

interface ModelDetailViewProps {
  model: {
    id: string
    name: string
    logo: string
    color: string
    accountValue: number
    sharpeRatio: number
    winRate: number
    totalTrades: number
    fees: number
  }
  onClose: () => void
}

export function ModelDetailView({ 
  model, 
  onClose 
}: ModelDetailViewProps) {
  // 模拟选择一个加密货币进行交易（可以根据模型动态选择）
  const [selectedCrypto] = useState(() => {
    // 根据模型ID选择不同的加密货币
    const cryptos = [
      { symbol: 'BTC', basePrice: 50000 },
      { symbol: 'ETH', basePrice: 3000 },
      { symbol: 'SOL', basePrice: 100 },
      { symbol: 'BNB', basePrice: 400 },
    ]
    const index = parseInt(model.id.slice(-1), 16) % cryptos.length
    return cryptos[index] || cryptos[0]
  })

  // 生成K线数据
  const candlestickData = useMemo(() => {
    return generateMockCandlestickData(selectedCrypto.symbol, 7, selectedCrypto.basePrice)
  }, [selectedCrypto.symbol, selectedCrypto.basePrice])

  // 生成交易信号
  const tradingSignals = useMemo(() => {
    return generateMockTradingSignals(model.id, candlestickData, 20)
  }, [model.id, candlestickData])

  return (
    <ModelTradingChart
      model={{
        id: model.id,
        name: model.name,
        logo: model.logo,
        color: model.color,
      }}
      cryptoSymbol={selectedCrypto.symbol}
      candlestickData={candlestickData}
      tradingSignals={tradingSignals}
      onClose={onClose}
    />
  )
}
