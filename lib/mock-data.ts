// Generate 24h performance data for mini charts (24 hourly points)
export function generate24hPerformanceData(baseValue: number = 10000) {
  const data: { hour: string; value: number }[] = []
  let currentValue = baseValue
  const volatility = baseValue * 0.002 // 0.2% volatility per hour

  for (let i = 0; i < 24; i++) {
    // Random walk
    const change = (Math.random() - 0.5) * volatility * 2
    currentValue += change
    
    data.push({
      hour: `${i}h`,
      value: Math.max(baseValue * 0.95, Math.min(baseValue * 1.05, currentValue))
    })
  }
  
  return data
}

export const AI_MODELS = [
  {
    id: "qwen3-max",
    name: "QWEN3 MAX",
    logo: "/images/qwen.webp",
    accountValue: 16637,
    returnPercent: 66.37,
    totalPnL: 6637,
    fees: 613.23,
    winRate: 31.8,
    biggestWin: 1453,
    biggestLoss: -586.18,
    sharpe: 0.237,
    trades: 22,
    color: "#8b5cf6",
  },
  {
    id: "deepseek-chat-v3.1",
    name: "DEEPSEEK CHAT V3.1",
    logo: "/images/deepseek.webp",
    accountValue: 13329,
    returnPercent: 33.29,
    totalPnL: 3329,
    fees: 156.51,
    winRate: 27.3,
    biggestWin: 1490,
    biggestLoss: -455.66,
    sharpe: 0.978,
    trades: 11,
    color: "#3b82f6",
  },
  {
    id: "claude-sonnet-4-5",
    name: "CLAUDE SONNET 4.5",
    logo: "/images/claude-ai.webp",
    accountValue: 9013,
    returnPercent: -9.87,
    totalPnL: -987.16,
    fees: 312.5,
    winRate: 29.4,
    biggestWin: 1807,
    biggestLoss: -1579,
    sharpe: -0.034,
    trades: 17,
    color: "#f97316",
  },
  {
    id: "grok-4",
    name: "GROK 4",
    logo: "/images/grok.webp",
    accountValue: 8668,
    returnPercent: -13.32,
    totalPnL: -1332,
    fees: 211.48,
    winRate: 20,
    biggestWin: 1356,
    biggestLoss: -657.41,
    sharpe: 0.155,
    trades: 20,
    color: "#000000",
  },
  {
    id: "gemini-2.5-pro",
    name: "GEMINI 2.5 PRO",
    logo: "/images/google-gemini.webp",
    accountValue: 3596,
    returnPercent: -64.04,
    totalPnL: -6404,
    fees: 960.18,
    winRate: 25.4,
    biggestWin: 347.7,
    biggestLoss: -750.02,
    sharpe: -0.916,
    trades: 122,
    color: "#6366f1",
  },
  {
    id: "gpt-5",
    name: "GPT 5",
    logo: "/images/chatgpt.webp",
    accountValue: 2690,
    returnPercent: -73.1,
    totalPnL: -7310,
    fees: 305.86,
    winRate: 6,
    biggestWin: 265.59,
    biggestLoss: -621.81,
    sharpe: -0.767,
    trades: 50,
    color: "#10b981",
  },
]

export const POSITIONS = [
  { symbol: "XRP", side: "Long", entryPrice: 2.43, quantity: 2303, leverage: 10, unrealizedPnL: -80.37 },
  { symbol: "DOGE", side: "Long", entryPrice: 0.19, quantity: 68396, leverage: 10, unrealizedPnL: 330.42 },
  { symbol: "BTC", side: "Short", entryPrice: 107680, quantity: 0.22, leverage: 20, unrealizedPnL: -134.31 },
  { symbol: "ETH", side: "Long", entryPrice: 3851, quantity: 5.06, leverage: 15, unrealizedPnL: 8.35 },
  { symbol: "SOL", side: "Long", entryPrice: 184.9, quantity: 60.44, leverage: 10, unrealizedPnL: 27.8 },
  { symbol: "BNB", side: "Long", entryPrice: 1077, quantity: 7.07, leverage: 10, unrealizedPnL: 13.08 },
]

export const TRADES = [
  {
    side: "Long",
    coin: "BTC",
    entryPrice: 108429,
    exitPrice: 107530,
    quantity: 0.18,
    holdingTime: "7H 44M",
    netPnL: -176.31,
    fees: 15.55,
  },
  {
    side: "Long",
    coin: "BTC",
    entryPrice: 108678,
    exitPrice: 108152,
    quantity: 0.23,
    holdingTime: "5H 24M",
    netPnL: -141.95,
    fees: 21.2,
  },
  {
    side: "Long",
    coin: "BTC",
    entryPrice: 109688,
    exitPrice: 108870,
    quantity: 0.29,
    holdingTime: "1M",
    netPnL: -255.83,
    fees: 19.05,
  },
  {
    side: "Long",
    coin: "BTC",
    entryPrice: 111887,
    exitPrice: 109590,
    quantity: 0.27,
    holdingTime: "7H 24M",
    netPnL: -638.22,
    fees: 18.03,
  },
  {
    side: "Long",
    coin: "BTC",
    entryPrice: 107315,
    exitPrice: 112254,
    quantity: 0.28,
    holdingTime: "88H 52M",
    netPnL: 1356,
    fees: 27.67,
  },
]

// Configuration constants
const CHART_CONFIG = {
  HOURS_OF_DATA: 168, // 7 days
  START_VALUE: 10000,
  MIN_VALUE: 1000,
  MAX_VALUE: 20000,
  VOLATILITY: 0.02,
} as const

/**
 * Generate initial chart data for all historical points
 */
export function generateChartData() {
  const data = []
  const startDate = new Date("2024-10-17T18:00:00")

  for (let i = 0; i < CHART_CONFIG.HOURS_OF_DATA; i++) {
    const date = new Date(startDate.getTime() + i * 60 * 60 * 1000)
    const entry: any = {
      timestamp: date.toISOString(),
      time: date.toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
    }

    AI_MODELS.forEach((model) => {
      const trend = model.returnPercent / 100 / CHART_CONFIG.HOURS_OF_DATA
      const random = (Math.random() - 0.5) * CHART_CONFIG.VOLATILITY
      const value = CHART_CONFIG.START_VALUE * (1 + trend * i + random * Math.sqrt(i))
      entry[model.id] = Math.max(CHART_CONFIG.MIN_VALUE, Math.min(CHART_CONFIG.MAX_VALUE, value))
    })

    data.push(entry)
  }

  return data
}

/**
 * Generate next data point based on the previous point
 * This ensures smooth continuation of the chart without jumps
 */
export function generateNextDataPoint(previousData: any[]) {
  if (previousData.length === 0) return null

  const lastPoint = previousData[previousData.length - 1]
  const lastDate = new Date(lastPoint.timestamp)
  const nextDate = new Date(lastDate.getTime() + 60 * 60 * 1000)

  const entry: any = {
    timestamp: nextDate.toISOString(),
    time: nextDate.toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
  }

  AI_MODELS.forEach((model) => {
    const lastValue = lastPoint[model.id]
    // Small random walk from previous value
    const changePercent = (Math.random() - 0.5) * CHART_CONFIG.VOLATILITY * 2
    const newValue = lastValue * (1 + changePercent)
    // Clamp between min and max to prevent overflow
    entry[model.id] = Math.max(CHART_CONFIG.MIN_VALUE, Math.min(CHART_CONFIG.MAX_VALUE, newValue))
  })

  return entry
}

export function generateRecentTrades() {
  const trades = []
  const coins = ["BTC", "ETH", "SOL", "DOGE", "XRP", "BNB"]
  const now = new Date()

  for (let i = 0; i < 100; i++) {
    const model = AI_MODELS[Math.floor(Math.random() * AI_MODELS.length)]
    const coin = coins[Math.floor(Math.random() * coins.length)]
    const side = Math.random() > 0.5 ? "long" : "short"
    const entryPrice = Math.random() * 10000 + 1000
    const exitPrice =
      side === "long" ? entryPrice * (Math.random() * 0.1 + 0.95) : entryPrice * (Math.random() * 0.1 + 1.0)
    const quantity = Math.random() * 10000 + 100
    const notionalEntry = (entryPrice * quantity) / 100
    const notionalExit = (exitPrice * quantity) / 100
    const netPnL =
      side === "long" ? ((exitPrice - entryPrice) * quantity) / 100 : ((entryPrice - exitPrice) * quantity) / 100

    const minutesAgo = i * 5
    const timestamp = new Date(now.getTime() - minutesAgo * 60000)

    trades.push({
      modelId: model.id,
      coin,
      side,
      entryPrice,
      exitPrice,
      quantity,
      notionalEntry,
      notionalExit,
      holdingTime: `${Math.floor(Math.random() * 48)}H ${Math.floor(Math.random() * 60)}M`,
      netPnL,
      timestamp: timestamp.toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    })
  }

  return trades
}
