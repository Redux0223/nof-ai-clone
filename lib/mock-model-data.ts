/**
 * Mock数据生成函数
 * 用于开发和演示，将来替换为真实API
 */

import { 
  ModelPerformanceDataPoint, 
  ModelTrade, 
  ModelStatistics,
  ModelRiskMetrics,
  ModelTradingSignal,
  CandlestickDataPoint 
} from './types/model-data'

/**
 * 生成模型的详细性能数据（Mock）
 * 将来替换为 fetchModelPerformanceHistory()
 */
export function generateMockPerformanceData(
  modelId: string, 
  currentValue: number,
  days: number = 30
): ModelPerformanceDataPoint[] {
  const startValue = 10000
  const data: ModelPerformanceDataPoint[] = []
  
  let value = startValue
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    
    // 模拟价格波动（轻微向上倾斜）
    const change = (Math.random() - 0.48) * 200
    value = Math.max(5000, Math.min(15000, value + change))
    
    data.push({
      date: date.toISOString().split('T')[0],
      value: value,
      change: change,
    })
  }
  
  // 确保最后一个值接近当前值
  data[data.length - 1].value = currentValue
  
  return data
}

/**
 * 生成交易历史数据（Mock）
 * 将来替换为 fetchModelTradeHistory()
 */
export function generateMockTradeHistory(
  modelId: string, 
  totalTrades: number,
  limit: number = 10
): ModelTrade[] {
  const trades: ModelTrade[] = []
  const coins = ['BTC', 'ETH', 'SOL', 'BNB', 'ADA', 'DOT', 'AVAX', 'MATIC']
  
  for (let i = 0; i < Math.min(totalTrades, limit); i++) {
    const isProfit = Math.random() > 0.35
    const pnl = (Math.random() * 500 - 100) * (isProfit ? 1 : -1)
    
    trades.push({
      id: `trade-${modelId}-${i}`,
      coin: coins[Math.floor(Math.random() * coins.length)],
      side: Math.random() > 0.5 ? 'LONG' : 'SHORT',
      pnl: pnl,
      time: `${Math.floor(Math.random() * 24)}h ago`,
    })
  }
  
  return trades
}

/**
 * 生成统计数据（Mock）
 */
export function generateMockStatistics(
  currentValue: number,
  totalTrades: number
): ModelStatistics {
  const totalReturn = ((currentValue - 10000) / 10000) * 100
  const avgWin = 234.5
  const avgLoss = -156.3
  
  return {
    totalReturn,
    maxDrawdown: -12.5,
    avgWin,
    avgLoss,
    winLossRatio: avgWin / Math.abs(avgLoss),
    profitFactor: (avgWin * totalTrades * 0.65) / (Math.abs(avgLoss) * totalTrades * 0.35),
  }
}

/**
 * 生成风险指标（Mock）
 */
export function generateMockRiskMetrics(modelId: string): ModelRiskMetrics {
  return {
    volatility: 60, // Medium
    consistency: 80, // High
    riskScore: 6.5,
  }
}

/**
 * 生成加密货币K线数据（Mock）
 * @param symbol - 加密货币符号 (BTC, ETH, etc.)
 * @param days - 天数
 * @param basePrice - 基准价格
 */
export function generateMockCandlestickData(
  symbol: string,
  days: number = 7,
  basePrice: number = 50000
): CandlestickDataPoint[] {
  const data: CandlestickDataPoint[] = []
  let currentPrice = basePrice

  // Generate hourly candles for the specified days
  const hoursToGenerate = days * 24

  for (let i = 0; i < hoursToGenerate; i++) {
    const date = new Date()
    date.setHours(date.getHours() - (hoursToGenerate - i))

    // Generate OHLC data with realistic price movement
    const open = currentPrice
    const volatility = basePrice * 0.005 // 0.5% volatility
    const change = (Math.random() - 0.5) * volatility
    const close = open + change

    // High and low within the range
    const high = Math.max(open, close) + Math.random() * volatility * 0.5
    const low = Math.min(open, close) - Math.random() * volatility * 0.5

    data.push({
      time: Math.floor(date.getTime() / 1000) as any, // Unix timestamp
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: Math.random() * 1000 + 500,
    })

    currentPrice = close
  }

  return data
}

/**
 * 生成模型的交易信号（Mock）
 * @param modelId - 模型ID
 * @param candlestickData - K线数据
 * @param tradeCount - 交易次数
 */
export function generateMockTradingSignals(
  modelId: string,
  candlestickData: CandlestickDataPoint[],
  tradeCount: number = 10
): ModelTradingSignal[] {
  const signals: ModelTradingSignal[] = []

  // Ensure we have enough data
  if (candlestickData.length < tradeCount * 2) {
    console.warn('Not enough candlestick data to generate trading signals')
    return signals
  }

  // Generate pairs of entry/exit signals
  const pairsToGenerate = Math.floor(tradeCount / 2)

  for (let i = 0; i < pairsToGenerate; i++) {
    // Random entry point (not too close to the start or end)
    const entryIndex = Math.floor(
      Math.random() * (candlestickData.length - pairsToGenerate * 10) + i * 10
    )
    const exitIndex = entryIndex + Math.floor(Math.random() * 8 + 2) // 2-10 candles later

    if (exitIndex >= candlestickData.length) continue

    const entryCandle = candlestickData[entryIndex]
    const exitCandle = candlestickData[exitIndex]

    const isLong = Math.random() > 0.5
    const entryPrice = entryCandle.close
    const exitPrice = exitCandle.close

    // Calculate PnL
    const pnl = isLong
      ? (exitPrice - entryPrice) * 10 // Assume 10 units per trade
      : (entryPrice - exitPrice) * 10

    // Entry signal
    signals.push({
      time: entryCandle.time,
      type: isLong ? 'LONG' : 'SHORT',
      price: entryPrice,
      position: 'entry',
    })

    // Exit signal
    signals.push({
      time: exitCandle.time,
      type: isLong ? 'LONG' : 'SHORT',
      price: exitPrice,
      position: 'exit',
      pnl: pnl,
    })
  }

  return signals.sort((a, b) => (a.time as number) - (b.time as number))
}

