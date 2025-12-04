# 加密货币K线图功能集成文档

## 📋 功能概述

已成功为网站添加加密货币K线图功能，用户可以点击顶部的加密货币按钮（BTC、ETH、SOL、BNB、DOGE、XRP），在"Total Account Value"区域查看该货币的实时K线图。

## 🎯 实现的功能

### 1. **可点击的加密货币按钮**
- 顶部导航栏的加密货币价格现在变成了可点击的按钮
- 点击任意加密货币按钮会显示对应的K线图
- 按钮有hover效果和选中状态视觉反馈

### 2. **K线图显示**
- 使用 TradingView 的 `lightweight-charts` 库
- 采用 Candlestick（蜡烛图）样式
- 显示7天的小时级K线数据（168个数据点）
- 支持响应式布局
- 可以通过X按钮关闭，返回AI模型视图

### 3. **虚拟数据**
- 已实现完整的虚拟数据生成系统
- 数据具有真实的价格波动特征
- 每个加密货币都有独立的基础价格

### 4. **数据接口**
- 预留了完整的后端API接口
- 包含数据转换函数
- 支持WebSocket实时更新（接口已预留）

## 📁 新增文件

### 1. `components/crypto-candlestick-chart.tsx`
K线图展示组件，负责：
- 使用 lightweight-charts 渲染K线图
- 处理图表交互
- 响应式尺寸调整
- 提供关闭功能

### 2. `lib/crypto-data.ts`
数据管理模块，包含：
- 虚拟数据生成函数
- API数据接口定义
- 数据转换函数
- WebSocket订阅接口（预留）

## 🔄 修改的文件

### 1. `app/page.tsx`
- 添加状态管理（selectedCrypto）
- 实现图表切换逻辑
- 在AI模型图表和K线图之间切换

### 2. `components/crypto-ticker.tsx`
- 将加密货币价格显示改为可点击按钮
- 添加点击事件处理
- 添加选中状态样式

## 🔌 如何接入真实数据

### 方法1: REST API接入

修改 `lib/crypto-data.ts` 中的 `fetchCryptoData` 函数：

```typescript
export async function fetchCryptoData(
  symbol: string,
  interval: string = "1h",
  limit: number = 168
): Promise<CryptoCandlestickData[]> {
  // 替换为您的后端API
  const response = await fetch(
    `/api/crypto/${symbol}?interval=${interval}&limit=${limit}`
  )
  
  if (!response.ok) {
    throw new Error(`Failed to fetch ${symbol} data`)
  }
  
  const apiData: CryptoAPIResponse = await response.json()
  return convertAPIDataToChartData(apiData)
}
```

### 方法2: WebSocket实时更新

修改 `lib/crypto-data.ts` 中的 `subscribeToCryptoUpdates` 函数：

```typescript
export function subscribeToCryptoUpdates(
  symbol: string,
  callback: (data: CryptoCandlestickData) => void
): () => void {
  const ws = new WebSocket(`wss://your-backend.com/crypto/${symbol}`)
  
  ws.onmessage = (event) => {
    const rawData = JSON.parse(event.data)
    const chartData: CryptoCandlestickData = {
      time: (rawData.timestamp / 1000) as Time,
      open: rawData.open,
      high: rawData.high,
      low: rawData.low,
      close: rawData.close,
      volume: rawData.volume,
    }
    callback(chartData)
  }
  
  ws.onerror = (error) => {
    console.error('WebSocket error:', error)
  }
  
  return () => ws.close()
}
```

### 方法3: 在组件中使用

修改 `app/page.tsx`，从API获取数据而不是使用虚拟数据：

```typescript
export default function HomePage() {
  const [cryptoData, setCryptoData] = useState<Record<string, CryptoCandlestickData[]>>({})

  useEffect(() => {
    // 预加载所有加密货币数据
    const loadAllData = async () => {
      const symbols = ['BTC', 'ETH', 'SOL', 'BNB', 'DOGE', 'XRP']
      const dataPromises = symbols.map(symbol => 
        fetchCryptoData(symbol).then(data => ({ symbol, data }))
      )
      
      const results = await Promise.all(dataPromises)
      const dataMap: Record<string, CryptoCandlestickData[]> = {}
      results.forEach(({ symbol, data }) => {
        dataMap[symbol] = data
      })
      
      setCryptoData(dataMap)
    }
    
    loadAllData()
  }, [])

  // ... 其余代码
}
```

## 📊 API数据格式

### 后端API应该返回的格式：

```typescript
interface CryptoAPIResponse {
  symbol: string
  data: Array<{
    timestamp: number  // Unix时间戳（毫秒）
    open: number      // 开盘价
    high: number      // 最高价
    low: number       // 最低价
    close: number     // 收盘价
    volume?: number   // 成交量（可选）
  }>
}
```

### 示例响应：

```json
{
  "symbol": "BTC",
  "data": [
    {
      "timestamp": 1698768000000,
      "open": 111000.50,
      "high": 111500.00,
      "low": 110800.00,
      "close": 111243.50,
      "volume": 1234567.89
    },
    // ... 更多数据点
  ]
}
```

## 🎨 样式自定义

K线图的颜色和样式可以在 `components/crypto-candlestick-chart.tsx` 中自定义：

```typescript
const candlestickSeries = chart.addCandlestickSeries({
  upColor: "#22c55e",        // 上涨蜡烛颜色（绿色）
  downColor: "#ef4444",      // 下跌蜡烛颜色（红色）
  borderUpColor: "#22c55e",
  borderDownColor: "#ef4444",
  wickUpColor: "#22c55e",    // 上影线颜色
  wickDownColor: "#ef4444",  // 下影线颜色
})
```

## 🔧 高级功能扩展

### 1. 添加时间范围切换（1小时、4小时、1天）
### 2. 添加技术指标（MA、MACD、RSI等）
### 3. 添加成交量子图
### 4. 添加绘图工具
### 5. 添加价格警报功能

这些功能可以通过 lightweight-charts 的API轻松实现。

## 📝 注意事项

1. **数据格式**：确保后端返回的时间戳是Unix时间戳（毫秒），会自动转换为秒
2. **数据量**：默认加载168个数据点（7天小时级数据），可根据需要调整
3. **性能**：建议在首次加载时预取常用加密货币的数据
4. **错误处理**：建议添加loading状态和错误提示
5. **缓存**：考虑添加数据缓存机制以减少API调用

## 🚀 后续优化建议

1. **添加Loading状态**：在数据加载时显示骨架屏
2. **错误边界**：添加错误处理和用户友好的错误提示
3. **数据缓存**：使用SWR或React Query进行数据缓存和自动刷新
4. **性能优化**：懒加载图表库，减少初始包体积
5. **移动端优化**：优化触摸交互体验

## 📞 支持

如有问题，请参考：
- [Lightweight Charts 官方文档](https://tradingview.github.io/lightweight-charts/docs/next)
- [插件示例](https://github.com/tradingview/lightweight-charts/tree/master/plugin-examples)

---

**创建时间**: 2025-10-26
**版本**: 1.0.0

