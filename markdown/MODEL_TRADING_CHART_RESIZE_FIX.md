# 模型交易图容器调整大小修复

## 问题描述

用户报告：点击大模型卡片后出现的模型交易图容器只能向右扩充，不能向左缩小，缩小会直接破坏图表。同时，卡片内部无法上下滑动。

## 问题根源

### 1. 硬编码的最小宽度限制
在 `app/page.tsx` 第 257 行，Chart Panel 设置了 `className="min-w-[500px]"`，这个硬编码的最小宽度阻止了面板缩小到 500px 以下。

### 2. 缺少响应式宽度调整机制
`ModelTradingChart` 组件虽然在创建时设置了初始宽度，但缺少动态监听容器宽度变化的机制。当父容器缩小时，图表无法自动调整宽度。

### 3. Chart 重新创建导致的性能问题
每次 `chartHeight` 改变时，整个图表都会重新创建（包括数据、markers、price lines），这会导致滚动位置丢失和性能下降。

### 4. Flex 布局高度限制
Card 组件缺少 `min-h-0`，在 flex 容器中可能无法正确缩小。

## 修复方案

### 修改 1: 移除硬编码的最小宽度限制
**文件**: `app/page.tsx`

```typescript
// 之前
<ResizablePanel
  defaultSize={currentHorizontalPanelSizes.chart}
  minSize={PANEL_CHART_MIN}
  className="min-w-[500px]"
>

// 修复后
<ResizablePanel
  defaultSize={currentHorizontalPanelSizes.chart}
  minSize={PANEL_CHART_MIN}
  className="overflow-hidden"
>
```

**说明**: 移除了 `min-w-[500px]` 硬编码限制，改为 `overflow-hidden` 以防止内容溢出。现在容器可以根据 `minSize` 百分比限制自由调整。

### 修改 2: 添加 ResizeObserver 监听容器宽度
**文件**: `components/model-trading-chart.tsx`

```typescript
// 在创建 chart 后立即添加
const resizeObserver = new ResizeObserver((entries) => {
  const entry = entries[0]
  if (entry && entry.contentRect.width > 0 && chartRef.current) {
    // 当容器宽度改变时，更新图表宽度
    chartRef.current.applyOptions({
      width: entry.contentRect.width,
    })
  }
})

resizeObserver.observe(container)

// 在 cleanup 中断开连接
return () => {
  resizeObserver.disconnect()
  // ... 其他清理代码
}
```

**说明**: 使用 `ResizeObserver` API 监听容器宽度变化，当容器缩小或扩大时，立即更新图表宽度。这比 `autoSize: true` 更可靠，因为它能确保图表在容器缩小时也能正确响应。

### 修改 3: 分离 chartHeight 更新逻辑
**文件**: `components/model-trading-chart.tsx`

```typescript
// 创建单独的 effect 来处理 chartHeight 更新
useEffect(() => {
  if (chartRef.current) {
    chartRef.current.applyOptions({ height: chartHeight })
  }
}, [chartHeight])

// 主 effect 的依赖数组不包含 chartHeight
useEffect(() => {
  // ... 创建图表的代码
}, [candlestickData, tradingSignals, showPriceLabels])
```

**说明**: 将 `chartHeight` 的更新逻辑分离到独立的 `useEffect` 中。这样当用户调整图表高度（缩放）时，不会重新创建整个图表，只会更新高度选项。这避免了滚动位置丢失和性能问题。

### 修改 4: 添加 min-h-0 到 Card
**文件**: `components/model-trading-chart.tsx`

```typescript
// 之前
<Card className="p-3 lg:p-4 shadow-lg border-2 enhanced-card flex flex-col h-full relative">

// 修复后
<Card className="p-3 lg:p-4 shadow-lg border-2 enhanced-card flex flex-col h-full min-h-0 relative">
```

**说明**: 在 flex 容器中，默认的 `min-height: auto` 可能阻止元素缩小。添加 `min-h-0` 允许 Card 正确地适应父容器的高度变化。

### 修改 5: 调整 ScrollArea 类名
**文件**: `components/model-trading-chart.tsx`

```typescript
// 之前
<ScrollArea className="flex-1 w-full overflow-auto">

// 修复后
<ScrollArea className="flex-1 w-full">
```

**说明**: 移除了 `overflow-auto`，因为 `ScrollArea` 组件本身会处理滚动，添加额外的 `overflow-auto` 可能导致双重滚动条或滚动冲突。

## 技术细节

### ResizeObserver vs autoSize

**之前使用 autoSize**:
```typescript
const chart = createChart(container, {
  autoSize: true,
  // ...
})
```

**问题**: `autoSize: true` 在某些浏览器或情况下可能无法完全响应容器的动态缩小，特别是在复杂的 ResizablePanel 布局中。

**现在使用 ResizeObserver**:
```typescript
const chart = createChart(container, {
  width: container.clientWidth,
  height: chartHeight,
  // ...
})

const resizeObserver = new ResizeObserver((entries) => {
  // 手动更新宽度
})
```

**优势**: 
- 更可靠的宽度追踪
- 支持向左缩小（shrinking）
- 兼容性更好

### useEffect 依赖管理

**问题依赖数组**:
```typescript
useEffect(() => {
  // 创建整个图表
}, [candlestickData, tradingSignals, showPriceLabels, chartHeight])
```
- 每次 `chartHeight` 改变都会重新创建图表
- 导致滚动位置丢失
- 性能开销大

**优化后的依赖数组**:
```typescript
// Effect 1: 只在数据或标签变化时重新创建图表
useEffect(() => {
  // 创建图表
}, [candlestickData, tradingSignals, showPriceLabels])

// Effect 2: 只更新高度选项
useEffect(() => {
  if (chartRef.current) {
    chartRef.current.applyOptions({ height: chartHeight })
  }
}, [chartHeight])
```
- `chartHeight` 变化时只更新高度，不重新创建图表
- 保持滚动位置
- 性能更好

## 测试验证

### 测试场景 1: 容器向右扩充
1. 打开应用，点击任意模型卡片
2. 拖动 ResizableHandle 向右
3. ✅ 预期: 图表平滑扩大，保持正确的比例和内容

### 测试场景 2: 容器向左缩小
1. 打开应用，点击任意模型卡片
2. 拖动 ResizableHandle 向左
3. ✅ 预期: 图表平滑缩小，不会破坏布局，保持所有元素可见

### 测试场景 3: 卡片内部滚动
1. 打开应用，点击任意模型卡片
2. 使用缩放按钮增加图表高度（ZoomIn）
3. ✅ 预期: ScrollArea 出现滚动条，可以上下滚动查看完整图表

### 测试场景 4: 高度调整
1. 打开模型交易图
2. 多次点击 ZoomIn/ZoomOut 按钮
3. ✅ 预期: 图表高度平滑变化，不会重新加载数据，滚动位置保持

## 相关文件

- `app/page.tsx` - 主页面布局和 ResizablePanel 配置
- `components/model-trading-chart.tsx` - 模型交易图表组件
- `lib/types/layout.ts` - 布局常量定义
- `app/globals.css` - 全局样式和过渡动画

## 注意事项

1. **最小宽度限制**: 虽然移除了硬编码的 `min-w-[500px]`，但 `PANEL_CHART_MIN = 40%` 仍然生效，这是一个合理的百分比限制。

2. **浏览器兼容性**: `ResizeObserver` 在现代浏览器中都有良好支持（Chrome 64+, Firefox 69+, Safari 13.1+）。

3. **性能优化**: 分离 `chartHeight` 更新逻辑显著提高了缩放操作的性能。

4. **Flex 布局**: `min-h-0` 在 flex 容器中是关键的，它允许子元素缩小到内容大小以下。

## 总结

通过以上修复：
- ✅ 容器可以**双向调整大小**（向左缩小、向右扩充）
- ✅ 图表能**正确响应**容器大小变化
- ✅ 卡片内部**滚动功能正常**
- ✅ 高度调整**不会破坏数据**或滚动状态
- ✅ **性能优化**，避免不必要的图表重建

修复完成！🎉


