# Add Resizable Main Panels

## Why
当前桌面端主页的图表区和交易流采用固定布局（`grid-cols-[1fr_480px]`），无法根据用户偏好调整宽度比例。不同用户对这两个区域的关注度不同：有的用户需要更大的图表空间来分析走势，有的则希望扩大交易流区域查看更多交易详情。添加可调整面板功能可以让用户自定义最适合自己的布局，提升使用体验。

此外，分隔条作为高频交互区域，需要提供清晰的视觉反馈和有趣的交互体验，符合项目的"终端美学/高科技"风格定位。

## What Changes
- 将桌面端（≥1024px）的主页图表区和交易流从固定 grid 布局改为 `react-resizable-panels` 实现的可调整面板
- 扩展 `use-layout-preferences` hook，添加面板尺寸的持久化存储
- 实现交互丰富的自定义分隔条组件，包含：
  - **智能提示**：实时显示当前比例（如 "65% | 35%"）
  - **双击重置**：双击分隔条恢复默认比例
  - **Tooltip 提示**：悬停时显示操作说明
  - **动画图标**：不同状态下的图标变化（闲置 ⬌ / hover ⟷ / 拖拽 ⬍⬌⬎）
  - **视觉反馈**：hover 和拖拽时的高亮效果
- 设置合理的约束条件（图表最小 40%，交易流最小 300px）
- 移动端（<1024px）保持原有垂直堆叠布局，不受影响

## Impact
- **Affected specs**: `ui-layout`
- **Affected code**:
  - `app/page.tsx` (第104行的布局结构)
  - `hooks/use-layout-preferences.ts` (类型定义和存储逻辑)
  - `components/ui/resizable.tsx` (自定义分隔条组件)
  - 新增：`components/resizable-handle-interactive.tsx` (交互式分隔条)
- **Breaking changes**: 无（纯增量功能）
- **User experience**: 提升桌面端用户的布局自定义能力，增加交互趣味性

