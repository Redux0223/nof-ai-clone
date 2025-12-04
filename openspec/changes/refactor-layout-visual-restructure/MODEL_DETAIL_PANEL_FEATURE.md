# 模型详情面板功能实施

## 🎯 功能概述

**新增功能**: 点击侧边栏模型图标时，显示模型详细的收益图表和多维度数据分析，替代原有的页面跳转行为。

**参考技术**: TradingView Lightweight Charts (专业级金融图表库)

---

## ✅ 已完成实施

### 1. 核心组件

#### **`components/model-detail-panel.tsx`** (新建)
- **右侧抽屉面板**: 宽度 600px (移动端) / 800px (桌面端)
- **滑入动画**: `slide-in-from-right duration-300`
- **毛玻璃背景**: `backdrop-blur-sm`
- **响应式设计**: 移动端全屏，桌面端侧边栏

**核心功能模块**:
1. **Header**: 模型 Logo + 名称 + 关闭按钮
2. **Key Metrics** (4个关键指标卡片):
   - Account Value (账户价值 + 收益率)
   - Sharpe Ratio (夏普比率)
   - Win Rate (胜率 + 总交易数)
   - Max Drawdown (最大回撤)
3. **Performance Chart**: 30天收益曲线 (TradingView 图表)
4. **详细数据 Tabs**:
   - Recent Trades (最近交易记录)
   - Statistics (统计数据)
   - Risk Metrics (风险指标)

#### **`components/model-performance-chart.tsx`** (新建)
- **基于**: TradingView Lightweight Charts
- **图表类型**: Area Series (面积图)
- **特性**:
  - 响应式尺寸自动调整
  - 时间轴可见
  - 十字线辅助
  - 价格刻度精确到 0.01
  - 自动适配内容（`fitContent()`）

### 2. 修改组件

#### **`components/layout/vertical-model-cards.tsx`**
- **行为变更**: `Link` 改为 `button`，点击触发面板而非跳转
- **新增状态**: `selectedModel` 追踪当前选中模型
- **新增处理器**:
  - `handleModelClick(model)`: 打开详情面板
  - `handleClosePanel()`: 关闭详情面板
- **保持动效**: 所有 hover、渐变、缩放动画完全不变

---

## 📊 数据生成逻辑

### 性能数据生成
```typescript
generateModelPerformanceData(modelId, currentValue)
```
- 生成 30 天历史数据
- 起始值: $10,000
- 模拟每日波动: ±$200 (轻微向上倾斜)
- 最终值接近当前账户价值

### 交易历史生成
```typescript
generateTradeHistory(modelId, totalTrades)
```
- 最多显示 10 条最近交易
- 随机生成币种 (BTC/ETH/SOL/BNB/ADA/DOT/AVAX/MATIC)
- 随机方向 (LONG/SHORT)
- 盈亏分布: 65% 盈利 / 35% 亏损
- PnL 范围: -$100 ~ +$500

---

## 🎨 UI/UX 设计

### 视觉层次
```
┌─────────────────────────────────┐
│ [Logo] Model Name          [X]  │ ← Header
├─────────────────────────────────┤
│ [4 Key Metrics Cards]           │ ← 2x2 Grid
├─────────────────────────────────┤
│ [30-Day Performance Chart]      │ ← TradingView Chart
├─────────────────────────────────┤
│ [Trades|Stats|Risk Tabs]        │ ← Tabbed Content
└─────────────────────────────────┘
```

### 颜色系统
- **绿色** (`text-green-500`): 上涨、盈利
- **红色** (`text-red-500`): 下跌、亏损
- **蓝色** (`text-blue-500`): Sharpe Ratio
- **橙色** (`text-orange-500`): Max Drawdown

### 动画效果
- **面板滑入**: 300ms ease-in-out
- **卡片 Hover**: `hover:bg-accent/30 transition-colors`
- **关闭按钮**: `variant="ghost"` 淡入淡出
- **数值更新**: `ScrambleNumber` 跳动动画

---

## 🔧 技术栈

### 新增依赖
```json
{
  "lightweight-charts": "^4.x"
}
```

### 使用的 UI 组件
- `Card` - 卡片容器
- `Button` - 关闭按钮
- `Tabs` / `TabsList` / `TabsTrigger` / `TabsContent` - 标签页
- `ScrambleNumber` - 数值跳动动画

### Icons (lucide-react)
- `X` - 关闭
- `DollarSign` - 账户价值
- `Activity` - Sharpe Ratio
- `Percent` - 胜率
- `BarChart3` - 最大回撤
- `TrendingUp` / `TrendingDown` - 趋势指示器

---

## 📱 响应式设计

| 屏幕尺寸 | 面板宽度 | 布局 |
|---------|---------|------|
| < 640px | 100% (全屏) | 单列 |
| 640px - 1024px | 600px | 右侧抽屉 |
| ≥ 1024px | 800px | 右侧抽屉 |

**Key Metrics 网格**:
- 移动端: 2列 (`grid-cols-2`)
- 桌面端: 4列 (`lg:grid-cols-4`)

---

## 🎯 用户交互流程

### 打开面板
1. 用户点击侧边栏任意模型卡片
2. `handleModelClick(model)` 触发
3. `setSelectedModel(model)` 设置状态
4. `ModelDetailPanel` 渲染并滑入

### 浏览数据
1. 查看 4 个关键指标卡片
2. 观察 30 天收益曲线
3. 切换 Tabs 查看:
   - Recent Trades (交易记录)
   - Statistics (Avg Win/Loss, Fees)
   - Risk Metrics (Volatility, Consistency, Risk Score)

### 关闭面板
1. 点击右上角 `[X]` 按钮
2. `handleClosePanel()` 触发
3. `setSelectedModel(null)` 清空状态
4. 面板滑出并销毁

---

## 🔍 TradingView Lightweight Charts 集成

### 配置
```typescript
createChart(container, {
  layout: {
    background: { type: ColorType.Solid, color: 'transparent' },
    textColor: '#9CA3AF', // Tailwind gray-400
  },
  grid: {
    vertLines: { color: 'rgba(42, 46, 57, 0.3)' },
    horzLines: { color: 'rgba(42, 46, 57, 0.3)' },
  },
  timeScale: { timeVisible: true },
  rightPriceScale: { borderColor: 'rgba(197, 203, 206, 0.3)' },
})
```

### Area Series 配置
```typescript
addAreaSeries({
  lineColor: model.color,         // 线条颜色（模型主题色）
  topColor: model.color + '80',   // 渐变顶部（50% 透明度）
  bottomColor: model.color + '00', // 渐变底部（完全透明）
  lineWidth: 2,
  priceFormat: { precision: 2, minMove: 0.01 },
})
```

### 数据格式
```typescript
[
  { time: '2024-10-01', value: 10234.56 },
  { time: '2024-10-02', value: 10456.78 },
  // ...
]
```

---

## ✨ 功能亮点

### 1. 专业级图表
- 使用 TradingView（全球最受欢迎的金融图表库）
- 交互式十字线和时间轴
- 响应式尺寸自动调整

### 2. 多维度数据
- **性能指标**: 收益率、Sharpe Ratio、胜率
- **风险管理**: 最大回撤、波动率、风险评分
- **交易明细**: 最近 10 笔交易的详细记录

### 3. 流畅动画
- 300ms 滑入动画
- 数值实时跳动（`ScrambleNumber`）
- 卡片 Hover 渐变扫描（保持原有动效）

### 4. 信息密度高
- 4 个关键指标一目了然
- 30 天历史曲线趋势明显
- 3 个 Tabs 提供深度数据

---

## 🧪 测试要点

### 功能测试
- [ ] 点击模型卡片打开面板
- [ ] 面板滑入动画流畅
- [ ] 4 个关键指标显示正确
- [ ] TradingView 图表渲染正常
- [ ] Tabs 切换无延迟
- [ ] 点击 [X] 按钮关闭面板
- [ ] 面板滑出动画流畅

### 数据验证
- [ ] 账户价值与侧边栏数值一致
- [ ] 收益率计算正确（(current - 10000) / 10000）
- [ ] 交易记录显示最近 10 笔
- [ ] PnL 颜色正确（绿色=盈利，红色=亏损）

### 响应式测试
- [ ] 移动端全屏显示
- [ ] 桌面端 800px 宽度
- [ ] Key Metrics 在移动端 2 列，桌面端 4 列
- [ ] 图表响应窗口调整大小

### 动效保护测试
- [ ] 侧边栏卡片 hover 效果不变
- [ ] 渐变扫描动画保持
- [ ] ScrambleNumber 数值跳动正常
- [ ] Logo 缩放动画保持

---

## 🚀 性能优化

### 1. 数据生成
- 仅在组件挂载时生成一次（`useState(() => generate())`）
- 避免每次渲染重新计算

### 2. 图表渲染
- 使用 `useEffect` 管理图表生命周期
- 窗口调整时重新计算尺寸
- 组件卸载时清理图表实例（`chart.remove()`）

### 3. 状态管理
- 仅在父组件 `VerticalModelCards` 管理 `selectedModel`
- 通过 props 传递，避免全局状态

---

## 📝 未来优化方向

### 短期
1. 添加更多图表类型（Candlestick、Line、Bar）
2. 支持时间范围选择（7天、30天、90天、1年）
3. 添加对比功能（多模型对比）
4. 导出图表为 PNG/CSV

### 中期
1. 实时数据更新（WebSocket）
2. 添加技术指标（MA、RSI、MACD）
3. 支持标记交易点位
4. 添加回测功能

### 长期
1. 集成真实交易所 API
2. 添加模型配置编辑
3. 支持自定义策略回测
4. 多模型组合优化

---

## 📚 参考资源

- [TradingView Lightweight Charts 文档](https://tradingview.github.io/lightweight-charts/docs/next)
- [Plugin Examples](https://github.com/tradingview/lightweight-charts/tree/master/plugin-examples)
- [Lightweight Charts API Reference](https://tradingview.github.io/lightweight-charts/docs/api)

---

## ✅ 实施清单

- [x] 创建 `ModelDetailPanel` 组件
- [x] 创建 `ModelPerformanceChart` 组件
- [x] 修改 `VerticalModelCards` 点击行为
- [x] 集成 TradingView Lightweight Charts
- [x] 实现数据生成逻辑
- [x] 添加 4 个关键指标卡片
- [x] 实现 3 个 Tabs (Trades/Stats/Risk)
- [x] 添加滑入/滑出动画
- [x] 响应式布局适配
- [x] Linter 验证通过

---

**实施状态**: ✅ 完成  
**测试状态**: ⏳ 待用户验证  
**集成状态**: ✅ 已集成到侧边栏布局

**总代码行数**: ~450 行（2 个新组件）


