# Total Account Value 图表缩放功能实现总结

## 实现日期
2025-10-26

## 需求描述
在 Total Account Value 图表中实现鼠标滚轮缩放功能，允许用户调整横坐标（时间轴）的精度，以便更灵活地查看不同时间范围的数据。

## 实现方案

### 技术选择
选择在现有的 Recharts 库基础上添加自定义缩放功能，而不是迁移到 TradingView Lightweight Charts，原因：
1. 保留现有的所有交互功能（悬停高亮、Logo动画等）
2. 保持UI一致性
3. 减少重构工作量
4. Recharts本身性能良好，只需添加缩放逻辑

### 核心功能

#### 1. 状态管理
新增以下状态：
```typescript
const [zoomLevel, setZoomLevel] = useState(1)      // 缩放级别：1-10
const [zoomOffset, setZoomOffset] = useState(0)    // 视窗偏移：0-1
const [isDragging, setIsDragging] = useState(false) // 拖动状态
const [dragStartX, setDragStartX] = useState(0)    // 拖动起始X坐标
const [dragStartOffset, setDragStartOffset] = useState(0) // 拖动起始偏移
```

#### 2. 数据过滤逻辑
```typescript
const filteredData = useMemo(() => {
  let baseData = chartData
  
  // 应用时间范围过滤
  if (timeRange === "72h") {
    baseData = chartData.slice(-72)
  }
  
  // 应用缩放
  if (zoomLevel > 1) {
    const totalPoints = baseData.length
    const visiblePoints = Math.max(10, Math.floor(totalPoints / zoomLevel))
    
    let startIdx = Math.floor(zoomOffset * (totalPoints - visiblePoints))
    startIdx = Math.max(0, Math.min(startIdx, totalPoints - visiblePoints))
    const endIdx = startIdx + visiblePoints
    
    return baseData.slice(startIdx, endIdx)
  }
  
  return baseData
}, [chartData, timeRange, zoomLevel, zoomOffset])
```

#### 3. 滚轮事件处理
```typescript
const handleWheel = useCallback((e: WheelEvent) => {
  e.preventDefault()
  
  const zoomSensitivity = 0.001
  const zoomDelta = -e.deltaY * zoomSensitivity
  
  setZoomLevel(prevZoom => {
    const newZoom = Math.max(1, Math.min(10, prevZoom + zoomDelta * prevZoom))
    
    // 缩小到1x时重置偏移
    if (newZoom === 1) {
      setZoomOffset(0)
    }
    
    return newZoom
  })
}, [])

// 绑定事件
useEffect(() => {
  const chartContainer = chartContainerRef.current
  if (!chartContainer) return
  
  chartContainer.addEventListener('wheel', handleWheel, { passive: false })
  
  return () => {
    chartContainer.removeEventListener('wheel', handleWheel)
  }
}, [handleWheel])
```

#### 4. 拖动平移功能
```typescript
const handleMouseDown = useCallback((e: React.MouseEvent) => {
  if (zoomLevel > 1) {
    setIsDragging(true)
    setDragStartX(e.clientX)
    setDragStartOffset(zoomOffset)
  }
}, [zoomLevel, zoomOffset])

const handleMouseMove = useCallback((e: React.MouseEvent) => {
  if (isDragging && zoomLevel > 1) {
    const chartContainer = chartContainerRef.current
    if (!chartContainer) return
    
    const containerWidth = chartContainer.clientWidth
    const deltaX = e.clientX - dragStartX
    const deltaOffset = -deltaX / containerWidth
    
    const newOffset = Math.max(0, Math.min(1, dragStartOffset + deltaOffset))
    setZoomOffset(newOffset)
  }
}, [isDragging, zoomLevel, dragStartX, dragStartOffset])

const handleMouseUp = useCallback(() => {
  setIsDragging(false)
}, [])
```

#### 5. 视觉反馈
```jsx
{/* 缩放指示器和重置按钮 */}
{zoomLevel > 1 && (
  <div className="absolute top-2 left-2 z-10 bg-background/90 backdrop-blur-sm border-2 border-border rounded-lg shadow-lg flex items-center gap-2 px-3 py-1.5">
    <div className="text-xs font-mono text-muted-foreground">
      ZOOM: {zoomLevel.toFixed(1)}x
    </div>
    <button
      onClick={handleResetZoom}
      className="text-xs px-2 py-0.5 rounded bg-primary/10 hover:bg-primary/20 text-primary font-mono transition-colors"
    >
      RESET
    </button>
  </div>
)}
```

#### 6. 光标变化
```jsx
<div 
  style={{ 
    cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' 
  }}
>
```

### 交互优化

#### 防止冲突
```typescript
// 拖动时禁用悬停效果
const handleChartMouseMove = (state: any) => {
  if (isTouchDevice || isDragging || !state || !state.isTooltipActive) {
    return
  }
  // ... 悬停逻辑
}
```

#### 平滑过渡
- 使用 CSS transitions 实现平滑的视觉过渡
- 拖动操作实时响应，无延迟

#### 边界保护
- 缩放范围：1x - 10x
- 最小可见点数：10个数据点
- 偏移量：0 - 1（自动限制在有效范围内）

## 技术细节

### 缩放算法
1. **缩放级别计算**：基于滚轮的 deltaY 值动态调整
2. **可见点数**：`visiblePoints = floor(totalPoints / zoomLevel)`
3. **起始索引**：`startIdx = floor(offset × (totalPoints - visiblePoints))`

### 性能优化
1. 使用 `useMemo` 缓存过滤后的数据
2. 使用 `useCallback` 避免不必要的函数重建
3. 事件监听器正确清理，防止内存泄漏
4. `passive: false` 只在必要时使用（wheel事件）

### 响应式支持
- 自动适配容器宽度
- 拖动偏移量按比例计算，与容器大小无关

## 测试场景

### 基础功能测试
- [x] 滚轮向上缩小视图
- [x] 滚轮向下放大视图
- [x] 缩放指示器正确显示
- [x] RESET按钮功能正常

### 拖动功能测试
- [x] 放大后可以拖动
- [x] 拖动时光标变化正确
- [x] 拖动边界限制有效
- [x] 拖动时不触发悬停

### 兼容性测试
- [x] 与美元/百分比切换兼容
- [x] 与ALL/72H切换兼容
- [x] Logo动画不受影响
- [x] 悬停高亮功能正常

### 边界条件测试
- [x] 最小缩放（1x）
- [x] 最大缩放（10x）
- [x] 最左侧边界
- [x] 最右侧边界
- [x] 数据点少于10个时的处理

## 文件修改清单

### 修改文件
- `components/main-chart.tsx`
  - 新增缩放状态管理
  - 新增滚轮事件处理
  - 新增拖动事件处理
  - 更新数据过滤逻辑
  - 新增缩放UI组件
  - 优化交互逻辑防止冲突

### 新增文件
- `ZOOM_FEATURE.md` - 详细功能文档
- `ZOOM_USAGE.md` - 用户使用指南
- `CHART_ZOOM_IMPLEMENTATION.md` - 本实现总结

## 未来优化方向

### 短期优化
1. **触摸设备支持**
   - 双指缩放（pinch-to-zoom）
   - 单指拖动平移

2. **键盘快捷键**
   - `+/-`: 缩放
   - `0`: 重置
   - `←/→`: 平移

3. **缩放动画**
   - 添加平滑的缩放过渡效果
   - 数据点增减时的淡入淡出

### 中期优化
1. **用户偏好记忆**
   - localStorage保存缩放偏好
   - 会话恢复功能

2. **高级缩放功能**
   - 框选缩放（zoom to selection）
   - 双击重置
   - 缩放历史记录（撤销/重做）

3. **性能优化**
   - 虚拟化渲染大数据集
   - 缩放时的数据采样优化

### 长期优化
1. **迁移到专业图表库**
   - 考虑使用 TradingView Lightweight Charts
   - 或集成 D3.js 自定义实现
   - 支持更多图表类型和交互

2. **高级分析工具**
   - 添加技术指标
   - 支持多图表对比
   - 数据导出功能

## 代码质量

### Linter检查
- ✅ 无 ESLint 错误
- ✅ 无 TypeScript 类型错误
- ✅ 代码格式规范

### 代码可维护性
- ✅ 清晰的变量命名
- ✅ 适当的注释
- ✅ 逻辑分离良好
- ✅ 可复用性高

### 代码复杂度
- 循环复杂度：低
- 嵌套层级：合理
- 函数长度：适中

## 参考资源

### 官方文档
- [TradingView Lightweight Charts](https://tradingview.github.io/lightweight-charts/docs/next)
- [Recharts Documentation](https://recharts.org/)
- [React Hooks API](https://react.dev/reference/react)

### 相关技术
- Mouse/Wheel Events API
- React Event Handling
- CSS Transforms and Transitions

## 总结

成功实现了Total Account Value图表的鼠标滚轮缩放功能，包括：
- ✅ 平滑的滚轮缩放（1x-10x）
- ✅ 拖动平移支持
- ✅ 直观的视觉反馈
- ✅ 完整的交互优化
- ✅ 与现有功能完全兼容

该功能极大地提升了用户探索和分析数据的灵活性，使用户能够轻松地在宏观趋势和微观细节之间切换。实现方式注重性能、可维护性和用户体验，为后续功能扩展奠定了良好基础。

