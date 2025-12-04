# 模型交易图表功能文档

## 功能概述

当用户点击左侧模型卡片时，中间区域现在会显示一个 **TradingView K线图表**，实时展示该模型在特定加密货币上的交易操作（买入/卖出信号）。

## 核心组件

### 1. `ModelTradingChart` (`components/model-trading-chart.tsx`)

主图表组件，使用 TradingView Lightweight Charts 显示：
- **K线图（Candlestick Chart）**: 显示加密货币的价格走势
- **交易信号标记（Markers）**: 在图表上标注模型的买入/卖入点
- **悬停信息**: 鼠标悬停显示交易详情（开仓/平仓、价格、盈亏）

#### 信号颜色规则
- 🟢 **绿色箭头向上**: LONG 开仓（买入）
- 🔴 **红色箭头向上**: SHORT 开仓（卖空）
- 🔵 **蓝色箭头向下**: LONG 平仓
- 🟠 **橙色箭头向下**: SHORT 平仓

#### Props
```typescript
interface ModelTradingChartProps {
  model: {
    id: string
    name: string
    logo: string
    color: string
  }
  cryptoSymbol: string // 交易的加密货币符号
  candlestickData: CandlestickDataPoint[] // K线数据
  tradingSignals: ModelTradingSignal[] // 交易信号
  onClose: () => void
}
```

### 2. `ModelDetailView` (`components/model-detail-view.tsx`)

简化的包装组件，负责：
- 根据模型ID选择要展示的加密货币
- 生成模拟K线数据
- 生成模拟交易信号
- 调用 `ModelTradingChart` 渲染图表

## 数据类型

### `CandlestickDataPoint` (`lib/types/model-data.ts`)
```typescript
interface CandlestickDataPoint {
  time: Time // TradingView 时间格式（Unix timestamp）
  open: number // 开盘价
  high: number // 最高价
  low: number // 最低价
  close: number // 收盘价
  volume?: number // 成交量（可选）
}
```

### `ModelTradingSignal` (`lib/types/model-data.ts`)
```typescript
interface ModelTradingSignal {
  time: Time // 信号时间
  type: 'LONG' | 'SHORT' // 做多或做空
  price: number // 交易价格
  pnl?: number // 盈亏（仅平仓时有值）
  position?: 'entry' | 'exit' // 开仓或平仓
}
```

## Mock 数据生成

### `generateMockCandlestickData()` (`lib/mock-model-data.ts`)
生成指定天数的小时级K线数据
```typescript
generateMockCandlestickData(
  symbol: string,    // 'BTC', 'ETH', 'SOL', etc.
  days: number = 7,  // 天数
  basePrice: number  // 基准价格
): CandlestickDataPoint[]
```

### `generateMockTradingSignals()` (`lib/mock-model-data.ts`)
基于K线数据生成交易信号（成对的开仓/平仓信号）
```typescript
generateMockTradingSignals(
  modelId: string,
  candlestickData: CandlestickDataPoint[],
  tradeCount: number = 10
): ModelTradingSignal[]
```

## 使用流程

1. **用户点击模型卡片**
   - `VerticalModelCards` 或 `ModelCards` 触发 `onModelSelect(model)`

2. **app/page.tsx 更新状态**
   - `setSelectedModel(model)` 触发动画和状态切换

3. **渲染 ModelDetailView**
   - 根据模型选择加密货币（BTC/ETH/SOL/BNB）
   - 生成7天小时级K线数据（168个数据点）
   - 生成20个交易信号（10对开仓/平仓）

4. **显示 ModelTradingChart**
   - TradingView 图表渲染K线
   - 在图表上标记交易信号
   - 用户可以悬停查看信号详情

## 集成真实数据

### API 接口（预留）

当后端API准备好后，替换 mock 数据生成函数：

```typescript
// 获取K线数据
const candlestickData = await fetch(`/api/crypto/${symbol}/candlestick?days=7`)
  .then(res => res.json())

// 获取模型交易信号
const tradingSignals = await fetch(`/api/models/${modelId}/signals?symbol=${symbol}`)
  .then(res => res.json())
```

### 数据格式要求

**K线数据 API 响应**:
```json
{
  "success": true,
  "data": [
    {
      "time": 1698480000,
      "open": 50000.00,
      "high": 50500.00,
      "low": 49800.00,
      "close": 50200.00,
      "volume": 1234.56
    }
  ]
}
```

**交易信号 API 响应**:
```json
{
  "success": true,
  "data": [
    {
      "time": 1698483600,
      "type": "LONG",
      "price": 50200.00,
      "position": "entry"
    },
    {
      "time": 1698487200,
      "type": "LONG",
      "price": 50800.00,
      "position": "exit",
      "pnl": 600.00
    }
  ]
}
```

## 功能特性

✅ **实时K线图表**: 使用 TradingView Lightweight Charts  
✅ **交易信号可视化**: 买卖点直接标注在图表上  
✅ **醒目价格标签**: 水平价格线 + 英文标签显示交易操作  
  - 🟢 **LONG ENTRY** - 绿色实线  
  - 🔴 **SHORT ENTRY** - 红色实线  
  - 🔵 **LONG EXIT** - 蓝色虚线 + P&L 盈亏显示  
  - 🟠 **SHORT EXIT** - 橙色虚线 + P&L 盈亏显示  
✅ **标签开关**: Labels 按钮一键显示/隐藏价格标签  
✅ **悬停交互**: 鼠标悬停显示详细交易信息  
✅ **颜色区分**: 4种颜色区分开仓/平仓、多空方向  
✅ **统计摘要**: 底部显示信号总数、开仓数、平仓数  
✅ **整体缩放控件**: 放大/缩小按钮调整图表高度（300px - 1200px）  
✅ **滚动支持**: ScrollArea 组件支持查看大图表  
✅ **双重缩放**: 保留 TradingView 内置的时间轴缩放功能  
✅ **响应式设计**: 图表自适应容器宽度  
✅ **动画过渡**: 平滑的淡入淡出效果  
✅ **错误处理**: 容器尺寸验证和 try-catch 保护  

## 性能优化

- `useMemo` 缓存K线数据和交易信号，避免重复生成
- 图表仅在数据变化时重新渲染（`useEffect` 依赖）
- 自动清理事件监听器（resize listener）
- 组件卸载时正确销毁图表实例

## 已知限制

1. **Mock 数据**: 当前使用模拟数据，需要后端API支持
2. **固定时间范围**: 显示最近7天的小时级数据
3. **静态信号**: 交易信号不会实时更新（需要WebSocket支持）
4. **单一加密货币**: 每个模型只显示一种加密货币的交易

## 未来增强

- [ ] 支持切换不同加密货币
- [ ] 实时WebSocket更新交易信号
- [ ] 添加技术指标（MA, RSI, MACD）
- [ ] 显示持仓时长和收益率
- [ ] 导出交易历史为CSV
- [ ] 多时间周期切换（1h/4h/1d）

## 文件清单

| 文件 | 说明 |
|------|------|
| `components/model-trading-chart.tsx` | 主图表组件 |
| `components/model-detail-view.tsx` | 包装组件 |
| `lib/mock-model-data.ts` | Mock数据生成函数 |
| `lib/types/model-data.ts` | 类型定义 |
| `MODEL_TRADING_CHART.md` | 本文档 |

