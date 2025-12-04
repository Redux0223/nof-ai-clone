// API Interface for fetching live market data
export interface MarketDataAPI {
  getCryptoPrices(): Promise<CryptoPrice[]>
  getModelPerformance(): Promise<ModelPerformance[]>
  getRecentTrades(limit?: number): Promise<Trade[]>
  getModelPositions(modelId: string): Promise<Position[]>
  getModelChat(limit?: number): Promise<ChatMessage[]>
}

export interface CryptoPrice {
  symbol: string
  price: number
  change24h: number
  timestamp: Date
}

export interface ModelPerformance {
  modelId: string
  accountValue: number
  returnPercent: number
  totalPnL: number
  timestamp: Date
}

export interface Trade {
  id: string
  modelId: string
  coin: string
  side: "long" | "short"
  entryPrice: number
  exitPrice: number
  quantity: number
  notionalEntry: number
  notionalExit: number
  holdingTime: string
  netPnL: number
  fees: number
  timestamp: Date
}

export interface Position {
  modelId: string
  symbol: string
  side: "long" | "short"
  entryPrice: number
  quantity: number
  leverage: number
  notional: number
  unrealizedPnL: number
  exitPlan?: string
}

export interface ChatMessage {
  id: string
  modelId: string
  message: string
  timestamp: Date
  expanded?: boolean
}

// Mock API implementation (replace with real API calls)
export class MockMarketDataAPI implements MarketDataAPI {
  async getCryptoPrices(): Promise<CryptoPrice[]> {
    // TODO: Replace with real API call
    return []
  }

  async getModelPerformance(): Promise<ModelPerformance[]> {
    // TODO: Replace with real API call
    return []
  }

  async getRecentTrades(limit = 100): Promise<Trade[]> {
    // TODO: Replace with real API call
    return []
  }

  async getModelPositions(modelId: string): Promise<Position[]> {
    // TODO: Replace with real API call
    return []
  }

  async getModelChat(limit = 50): Promise<ChatMessage[]> {
    // TODO: Replace with real API call
    return []
  }
}

// Export singleton instance
export const marketDataAPI = new MockMarketDataAPI()
