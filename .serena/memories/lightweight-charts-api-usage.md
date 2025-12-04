# TradingView Lightweight Charts 正确使用方法

## 项目版本
- lightweight-charts: ^5.0.9
- 官方文档: https://tradingview.github.io/lightweight-charts/docs/next

## 正确的 API 调用方式

### ✅ 正确方法
```typescript
import { createChart, CandlestickSeries } from 'lightweight-charts';

const chart = createChart(container);
const candlestickSeries = chart.addSeries(CandlestickSeries, {
  upColor: '#22c55e',
  downColor: '#ef4444',
  borderUpColor: '#22c55e',
  borderDownColor: '#ef4444',
  wickUpColor: '#22c55e',
  wickDownColor: '#ef4444',
});
```

### ❌ 错误方法
```typescript
// 这个方法不存在！
const candlestickSeries = chart.addCandlestickSeries(options);
```

## 使用的文件
1. `components/crypto-candlestick-chart.tsx` - 加密货币K线图
2. `components/model-trading-chart.tsx` - 模型交易图表

## 其他系列类型
根据官方文档，所有系列类型都使用相同的模式：
- `chart.addSeries(AreaSeries, options)`
- `chart.addSeries(BarSeries, options)`
- `chart.addSeries(BaselineSeries, options)`
- `chart.addSeries(CandlestickSeries, options)`
- `chart.addSeries(HistogramSeries, options)`
- `chart.addSeries(LineSeries, options)`

## 常见错误
如果看到 "chart.addCandlestickSeries is not a function" 错误，说明使用了错误的 API。应该使用 `chart.addSeries(CandlestickSeries, options)` 代替。
