'use client'

import { useEffect, useRef, useState } from 'react'
import { X, TrendingUp, TrendingDown, DollarSign, Percent, BarChart3, Activity } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ScrambleNumber } from './scramble-number'
import { ModelPerformanceChart } from './model-performance-chart'
import { 
  generateMockPerformanceData,
  generateMockTradeHistory,
  generateMockStatistics,
  generateMockRiskMetrics 
} from '@/lib/mock-model-data'
import { ModelDetailData, ModelPerformanceDataPoint, ModelTrade } from '@/lib/types/model-data'
import Image from 'next/image'

interface ModelDetailPanelProps {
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
  // 可选：传入真实数据（优先使用）
  performanceData?: ModelPerformanceDataPoint[]
  tradeHistory?: ModelTrade[]
  isOpen: boolean
  onClose: () => void
}

export function ModelDetailPanel({ 
  model, 
  performanceData: externalPerformanceData,
  tradeHistory: externalTradeHistory,
  isOpen, 
  onClose 
}: ModelDetailPanelProps) {
  // 优先使用外部传入的真实数据，否则使用mock数据
  const [performanceData] = useState(() => 
    externalPerformanceData || generateMockPerformanceData(model.id, model.accountValue)
  )
  const [tradeHistory] = useState(() => 
    externalTradeHistory || generateMockTradeHistory(model.id, model.totalTrades)
  )
  const [statistics] = useState(() => 
    generateMockStatistics(model.accountValue, model.totalTrades)
  )
  const [riskMetrics] = useState(() => 
    generateMockRiskMetrics(model.id)
  )
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-y-0 right-0 w-full sm:w-[600px] lg:w-[800px] bg-background border-l border-border shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex-none p-4 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src={model.logo || '/placeholder.svg'}
                alt={model.name}
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <h2 className="text-xl font-bold font-geometric">{model.name}</h2>
                <p className="text-sm text-muted-foreground">Performance Analytics</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Card className="p-3 enhanced-card">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">Account Value</span>
              </div>
              <p className="text-lg font-bold font-mono">
                <ScrambleNumber value={model.accountValue} decimals={2} prefix="$" />
              </p>
              <p className={`text-xs mt-1 ${statistics.totalReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {statistics.totalReturn >= 0 ? '+' : ''}{statistics.totalReturn.toFixed(2)}% from start
              </p>
            </Card>
            
            <Card className="p-3 enhanced-card">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="h-4 w-4 text-blue-500" />
                <span className="text-xs text-muted-foreground">Sharpe Ratio</span>
              </div>
              <p className="text-lg font-bold font-mono">{model.sharpeRatio.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground mt-1">Risk-adjusted return</p>
            </Card>
            
            <Card className="p-3 enhanced-card">
              <div className="flex items-center gap-2 mb-1">
                <Percent className="h-4 w-4 text-green-500" />
                <span className="text-xs text-muted-foreground">Win Rate</span>
              </div>
              <p className="text-lg font-bold font-mono">{model.winRate.toFixed(1)}%</p>
              <p className="text-xs text-muted-foreground mt-1">{model.totalTrades} total trades</p>
            </Card>
            
            <Card className="p-3 enhanced-card">
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="h-4 w-4 text-orange-500" />
                <span className="text-xs text-muted-foreground">Max Drawdown</span>
              </div>
              <p className="text-lg font-bold font-mono text-red-500">{statistics.maxDrawdown.toFixed(2)}%</p>
              <p className="text-xs text-muted-foreground mt-1">Peak to trough</p>
            </Card>
          </div>
          
          {/* Performance Chart */}
          <Card className="p-4 enhanced-card">
            <h3 className="text-sm font-bold mb-3 font-geometric">30-DAY PERFORMANCE</h3>
            <div className="rounded overflow-hidden">
              <ModelPerformanceChart 
                data={performanceData}
                color={model.color || '#2962FF'}
              />
            </div>
          </Card>
          
          {/* Tabs for detailed data */}
          <Tabs defaultValue="trades" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="trades">Recent Trades</TabsTrigger>
              <TabsTrigger value="stats">Statistics</TabsTrigger>
              <TabsTrigger value="risk">Risk Metrics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="trades" className="space-y-2 mt-3">
              {tradeHistory.map((trade) => (
                <Card key={trade.id} className="p-3 hover:bg-accent/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm font-bold">{trade.coin}</p>
                      <p className="text-xs text-muted-foreground">{trade.side} • {trade.time}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-mono font-bold ${trade.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {((trade.pnl / model.accountValue) * 100).toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="stats" className="space-y-3 mt-3">
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Avg Win</p>
                  <p className="text-lg font-bold font-mono text-green-500">+${statistics.avgWin.toFixed(2)}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Avg Loss</p>
                  <p className="text-lg font-bold font-mono text-red-500">${statistics.avgLoss.toFixed(2)}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Win/Loss Ratio</p>
                  <p className="text-lg font-bold font-mono">{statistics.winLossRatio.toFixed(2)}</p>
                </Card>
                <Card className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Total Fees</p>
                  <p className="text-lg font-bold font-mono">${model.fees.toFixed(2)}</p>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="risk" className="space-y-3 mt-3">
              <Card className="p-3">
                <p className="text-sm font-bold mb-2">Risk Assessment</p>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Volatility</span>
                      <span className="font-mono">
                        {riskMetrics.volatility < 40 ? 'Low' : riskMetrics.volatility < 70 ? 'Medium' : 'High'}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${riskMetrics.volatility < 40 ? 'bg-green-500' : riskMetrics.volatility < 70 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                        style={{ width: `${riskMetrics.volatility}%` }} 
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Consistency</span>
                      <span className="font-mono">
                        {riskMetrics.consistency > 70 ? 'High' : riskMetrics.consistency > 40 ? 'Medium' : 'Low'}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${riskMetrics.consistency}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Risk Score</span>
                      <span className="font-mono">{riskMetrics.riskScore.toFixed(1)}/10</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{ width: `${riskMetrics.riskScore * 10}%` }} />
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

