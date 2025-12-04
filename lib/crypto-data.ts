import { Time } from "lightweight-charts"
import { CryptoCandlestickData } from "@/components/crypto-candlestick-chart"

/**
 * Crypto data interface for API integration
 * This interface should match your backend API response structure
 */
export interface CryptoAPIResponse {
  symbol: string
  data: {
    timestamp: number // Unix timestamp in milliseconds
    open: number
    high: number
    low: number
    close: number
    volume?: number
  }[]
}

/**
 * Convert API response to chart-compatible format
 */
export function convertAPIDataToChartData(apiData: CryptoAPIResponse): CryptoCandlestickData[] {
  return apiData.data.map((item) => ({
    time: (item.timestamp / 1000) as Time, // Convert to seconds for lightweight-charts
    open: item.open,
    high: item.high,
    low: item.low,
    close: item.close,
    volume: item.volume,
  }))
}

/**
 * Generate mock candlestick data for a crypto symbol
 * This is for demonstration purposes until backend integration
 * 
 * @param symbol - Crypto symbol (e.g., "BTC", "ETH")
 * @param days - Number of days of data to generate
 * @param basePrice - Starting price
 * @returns Array of candlestick data
 */
export function generateMockCandlestickData(
  symbol: string,
  days: number = 7,
  basePrice: number = 50000
): CryptoCandlestickData[] {
  const data: CryptoCandlestickData[] = []
  const now = Date.now()
  const hourInMs = 60 * 60 * 1000
  const totalCandles = days * 24 // Hourly candles

  let currentPrice = basePrice

  for (let i = 0; i < totalCandles; i++) {
    const timestamp = now - (totalCandles - i) * hourInMs
    
    // Generate realistic price movements
    const volatility = basePrice * 0.02 // 2% volatility
    const trend = (Math.random() - 0.48) * volatility // Slight upward bias
    
    const open = currentPrice
    const close = open + trend
    const high = Math.max(open, close) + Math.random() * volatility * 0.5
    const low = Math.min(open, close) - Math.random() * volatility * 0.5
    
    data.push({
      time: (timestamp / 1000) as Time,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Math.random() * 1000000 + 500000, // Random volume
    })

    currentPrice = close
  }

  return data
}

/**
 * Generate mock data for all supported crypto symbols
 */
export function generateAllMockCryptoData(): Record<string, CryptoCandlestickData[]> {
  const cryptoSymbols = [
    { symbol: "BTC", basePrice: 111243.5 },
    { symbol: "ETH", basePrice: 3954.25 },
    { symbol: "SOL", basePrice: 192.87 },
    { symbol: "BNB", basePrice: 1126.35 },
    { symbol: "DOGE", basePrice: 0.1976 },
    { symbol: "XRP", basePrice: 2.46 },
  ]

  const allData: Record<string, CryptoCandlestickData[]> = {}

  cryptoSymbols.forEach(({ symbol, basePrice }) => {
    allData[symbol] = generateMockCandlestickData(symbol, 7, basePrice)
  })

  return allData
}

/**
 * API data fetching function (to be implemented with real backend)
 * 
 * @param symbol - Crypto symbol to fetch
 * @param interval - Time interval (e.g., "1h", "4h", "1d")
 * @param limit - Number of candles to fetch
 * @returns Promise with candlestick data
 */
export async function fetchCryptoData(
  symbol: string,
  interval: string = "1h",
  limit: number = 168
): Promise<CryptoCandlestickData[]> {
  // TODO: Replace with actual API call to your backend
  // Example:
  // const response = await fetch(`/api/crypto/${symbol}?interval=${interval}&limit=${limit}`)
  // const apiData: CryptoAPIResponse = await response.json()
  // return convertAPIDataToChartData(apiData)

  // For now, return mock data
  console.log(`Fetching ${symbol} data with interval ${interval}, limit ${limit}`)
  
  const allMockData = generateAllMockCryptoData()
  return allMockData[symbol] || []
}

/**
 * WebSocket subscription for real-time updates (to be implemented)
 * 
 * @param symbol - Crypto symbol to subscribe to
 * @param callback - Callback function to handle new data
 * @returns Cleanup function to unsubscribe
 */
export function subscribeToCryptoUpdates(
  symbol: string,
  callback: (data: CryptoCandlestickData) => void
): () => void {
  // TODO: Implement WebSocket connection to your backend
  // Example:
  // const ws = new WebSocket(`wss://your-backend.com/crypto/${symbol}`)
  // ws.onmessage = (event) => {
  //   const data = JSON.parse(event.data)
  //   callback(convertSingleAPIDataToChartData(data))
  // }
  // return () => ws.close()

  console.log(`Subscribing to ${symbol} real-time updates`)
  
  // Mock real-time update simulation
  const interval = setInterval(() => {
    const now = Date.now()
    const mockData: CryptoCandlestickData = {
      time: (now / 1000) as Time,
      open: Math.random() * 1000 + 50000,
      high: Math.random() * 1000 + 51000,
      low: Math.random() * 1000 + 49000,
      close: Math.random() * 1000 + 50000,
      volume: Math.random() * 1000000,
    }
    callback(mockData)
  }, 5000) // Update every 5 seconds for demo

  return () => clearInterval(interval)
}

