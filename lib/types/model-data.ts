/**
 * 模型详情数据类型定义
 * 用于真实API接口和mock数据
 */

import { Time } from 'lightweight-charts'

export interface ModelPerformanceDataPoint {
  date: string // ISO format: YYYY-MM-DD
  value: number
  change?: number
}

export interface ModelTradingSignal {
  time: Time
  type: 'LONG' | 'SHORT'
  price: number
  pnl?: number
  position?: 'entry' | 'exit'
}

export interface CandlestickDataPoint {
  time: Time
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

export interface ModelTrade {
  id: string | number
  coin: string
  side: 'LONG' | 'SHORT'
  pnl: number
  time: string
  entryPrice?: number
  exitPrice?: number
  quantity?: number
}

export interface ModelStatistics {
  totalReturn: number
  maxDrawdown: number
  avgWin: number
  avgLoss: number
  winLossRatio: number
  profitFactor: number
}

export interface ModelRiskMetrics {
  volatility: number // 0-100
  consistency: number // 0-100
  riskScore: number // 0-10
}

export interface ModelDetailData {
  // Basic info (from AI_MODELS)
  id: string
  name: string
  logo: string
  color: string
  accountValue: number
  sharpeRatio: number
  winRate: number
  totalTrades: number
  fees: number
  
  // Detailed performance data
  performanceData?: ModelPerformanceDataPoint[]
  tradeHistory?: ModelTrade[]
  statistics?: ModelStatistics
  riskMetrics?: ModelRiskMetrics
}

/**
 * API 接口定义（预留）
 */
export interface ModelDetailApiResponse {
  success: boolean
  data: ModelDetailData
  error?: string
}

/**
 * 获取模型详情的API函数（预留）
 * @param modelId - 模型ID
 * @returns Promise<ModelDetailData>
 */
export async function fetchModelDetail(modelId: string): Promise<ModelDetailData> {
  // TODO: 替换为真实API调用
  // const response = await fetch(`/api/models/${modelId}/detail`)
  // const json = await response.json()
  // return json.data
  
  throw new Error('fetchModelDetail: Real API not implemented yet. Use mock data.')
}

/**
 * 获取模型性能历史数据的API函数（预留）
 * @param modelId - 模型ID
 * @param days - 历史天数
 * @returns Promise<ModelPerformanceDataPoint[]>
 */
export async function fetchModelPerformanceHistory(
  modelId: string,
  days: number = 30
): Promise<ModelPerformanceDataPoint[]> {
  // TODO: 替换为真实API调用
  // const response = await fetch(`/api/models/${modelId}/performance?days=${days}`)
  // const json = await response.json()
  // return json.data
  
  throw new Error('fetchModelPerformanceHistory: Real API not implemented yet. Use mock data.')
}

/**
 * 获取模型交易历史的API函数（预留）
 * @param modelId - 模型ID
 * @param limit - 返回数量
 * @returns Promise<ModelTrade[]>
 */
export async function fetchModelTradeHistory(
  modelId: string,
  limit: number = 10
): Promise<ModelTrade[]> {
  // TODO: 替换为真实API调用
  // const response = await fetch(`/api/models/${modelId}/trades?limit=${limit}`)
  // const json = await response.json()
  // return json.data
  
  throw new Error('fetchModelTradeHistory: Real API not implemented yet. Use mock data.')
}


