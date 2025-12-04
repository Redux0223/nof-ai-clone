# ResizableHandle 事件处理修复

## 问题描述
Radix UI Tooltip 与 react-resizable-panels 的 PanelResizeHandle 组件存在事件冲突，导致错误：
```
Cannot read properties of undefined (reading 'defaultPrevented')
```

## 修复文件
`components/resizable-handle-interactive.tsx`

## 解决方案

### 1. 移除 Radix UI Tooltip
不要将 PanelResizeHandle 包裹在 Radix UI 的 Tooltip 组件中，因为这会导致事件传播冲突。

### 2. 使用自定义 Tooltip
使用简单的绝对定位 div 替代：
```typescript
{showTooltip && (
  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 px-2 py-1 text-xs bg-popover text-popover-foreground border rounded-md shadow-md whitespace-nowrap pointer-events-none">
    拖动调整 | 双击重置
  </div>
)}
```

### 3. 正确的事件处理器类型
所有鼠标事件处理器必须接受 `React.MouseEvent` 参数：

```typescript
const handleMouseEnter = useCallback((e: React.MouseEvent) => {
  // 实现
}, [])

const handleMouseLeave = useCallback((e: React.MouseEvent) => {
  // 实现
}, [])

const handleMouseDown = useCallback((e: React.MouseEvent) => {
  // 实现
}, [])
```

## 最佳实践
当使用 react-resizable-panels 时：
- ✅ 直接在 PanelResizeHandle 上绑定事件处理器
- ✅ 使用自定义的简单 UI 元素
- ❌ 不要用 Radix UI Tooltip/Popover 等会捕获事件的组件包裹
- ❌ 不要忽略事件参数类型
