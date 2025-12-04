## 1. Layout Structure
- [x] 1.1 修改 `app/page.tsx` 根容器为 `h-screen flex flex-col`（仅桌面端 lg:）
- [x] 1.2 确保 Header 和 CryptoTicker 使用固定高度（通过 `flex-none`）
- [x] 1.3 主内容区使用 `flex-1 overflow-hidden` 自动填充剩余空间

## 2. Chart Optimization
- [x] 2.1 修改 `components/main-chart.tsx` 的 `CHART_CONFIG.HEIGHT` 为动态值
- [x] 2.2 使用 `height: 100%` 配合父容器的 flex 布局
- [x] 2.3 调整 Y 轴刻度和边距以适应更高的图表
- [x] 2.4 确保图表响应式行为在不同桌面尺寸下正常

## 3. Trade Feed Compaction
- [x] 3.1 限制 `components/trade-feed.tsx` 显示最近 5-6 条交易（而非所有）
- [x] 3.2 减小交易项垂直间距：`gap` 从 `gap-4` (16px) → `gap-2` (8px)
- [x] 3.3 减小交易项内部 padding：从 `p-4` (16px) → `p-2.5` (10px)
- [x] 3.4 减小字体大小：时间戳和金额从 `text-sm` (14px) → `text-xs` (12px)
- [x] 3.5 减小图标尺寸：从 16px → 14px
- [x] 3.6 确保交易流容器不出现滚动条，所有内容完全可见

## 4. Model Cards Horizontal Layout
- [x] 4.1 修改 `components/model-cards.tsx` 网格布局为横向单行（`flex flex-nowrap`）
- [x] 4.2 减小卡片尺寸：图标从 32px → 24px，padding 从 `p-4` → `p-3`
- [x] 4.3 减小字体：模型名称从 10px → 9px，账户余额保持 `text-sm`
- [x] 4.4 调整卡片间距从 `gap-3` (12px) → `gap-2` (8px)
- [x] 4.5 确保所有 8 个卡片在常见桌面宽度（1920px, 1440px）完全可见，无需横向滚动
- [x] 4.6 在较窄屏幕（1024-1366px）允许轻微横向滚动

## 5. Responsive Behavior
- [x] 5.1 添加媒体查询确保仅在 lg: 断点（≥1024px）应用单屏布局
- [x] 5.2 移动端和平板保持原有垂直滚动布局
- [x] 5.3 在 1024-1440px 之间测试布局表现

## 6. Validation & Polish
- [x] 6.1 测试不同桌面分辨率（1920x1080, 2560x1440, 1366x768）
- [x] 6.2 验证无页面级滚动条出现（桌面端）
- [x] 6.3 确保所有动画和交互正常工作
- [x] 6.4 运行 `pnpm lint` 检查代码质量
- [x] 6.5 运行 `openspec validate optimize-homepage-single-screen --strict`

