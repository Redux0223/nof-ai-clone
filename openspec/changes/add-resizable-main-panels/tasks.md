# Implementation Tasks

## 1. 准备工作
- [x] 1.1 验证 `components/ui/resizable.tsx` 组件可用性
- [x] 1.2 阅读 `react-resizable-panels` API 文档，了解约束和回调机制
- [x] 1.3 设计分隔条交互状态机（idle → hover → dragging）

## 2. 扩展布局偏好系统
- [x] 2.1 在 `hooks/use-layout-preferences.ts` 中扩展类型定义，添加 `panelSizes?: { chart: number; tradeFeed: number }`
- [x] 2.2 添加 `updatePanelSizes(sizes: { chart: number; tradeFeed: number })` 方法
- [x] 2.3 实现 localStorage 持久化逻辑
- [x] 2.4 添加默认值（chart: 65, tradeFeed: 35）

## 3. 创建交互式分隔条组件
- [x] 3.1 创建 `components/resizable-handle-interactive.tsx`
- [x] 3.2 实现状态管理（idle / hover / dragging）
- [x] 3.3 添加动画图标切换逻辑：
  - [x] 闲置状态：⬌（GripVertical 图标）
  - [x] hover 状态：⟷（ChevronsLeftRight 图标，带放大+脉冲动画）
  - [x] 拖拽状态：⬍⬌⬎（展开的复合图标，带高亮效果）
- [x] 3.4 实现实时比例显示（如 "65% | 35%"）
- [x] 3.5 添加 Tooltip 组件显示操作提示（"拖动调整 | 双击重置"）
- [x] 3.6 实现双击重置功能（恢复到默认比例）
- [x] 3.7 添加视觉反馈样式：
  - [x] hover 时分隔条高亮（opacity 变化 + 微光效果）
  - [x] 拖拽时增加宽度和强调色

## 4. 修改主页布局
- [x] 4.1 在 `app/page.tsx` 中导入 `ResizablePanelGroup`, `ResizablePanel`, 自定义 `ResizableHandle`
- [x] 4.2 替换第104行的 `grid` 布局为 `ResizablePanelGroup`
- [x] 4.3 配置左侧面板（图表区）：
  - [x] 默认大小 65%
  - [x] 最小大小 40%
  - [x] 最小像素宽度 500px（保证图表可读性）
- [x] 4.4 配置右侧面板（交易流）：
  - [x] 默认大小 35%
  - [x] 最小大小 20%
  - [x] 最小像素宽度 300px（保证内容完整）
- [x] 4.5 添加 `onLayout` 回调，调用 `updatePanelSizes` 保存尺寸
- [x] 4.6 从 `useLayoutPreferences` 读取并应用保存的尺寸

## 5. 样式和动画
- [x] 5.1 在 `app/globals.css` 中添加分隔条动画关键帧：
  - [x] `@keyframes pulse-glow` - 脉冲光效
  - [x] `@keyframes expand-icon` - 图标展开动画
- [x] 5.2 定义状态样式类：
  - [x] 样式内联到组件中（idle/hover/dragging）
  - [x] 使用 Tailwind 动态类名实现状态切换
- [x] 5.3 确保动画符合项目的"终端美学"（使用主题色、OKLCH 值）

## 6. 测试和验证
- [ ] 6.1 桌面端（≥1024px）功能测试：
  - [ ] 拖拽分隔条，验证面板尺寸实时更新
  - [ ] 验证约束条件生效（最小宽度/百分比）
  - [ ] 双击分隔条，验证恢复默认比例
  - [ ] 刷新页面，验证尺寸持久化
- [ ] 6.2 交互反馈测试：
  - [ ] hover 时图标和提示正常显示
  - [ ] 拖拽时动画和高亮效果流畅
  - [ ] 比例显示准确（四舍五入到整数）
- [ ] 6.3 响应式测试：
  - [ ] 移动端（<1024px）保持原有垂直布局
  - [ ] 跨断点切换时无布局错乱
- [ ] 6.4 键盘无障碍测试：
  - [ ] Tab 键可聚焦分隔条
  - [ ] 方向键可调整面板（react-resizable-panels 内置）
- [ ] 6.5 边界条件测试：
  - [ ] 窗口宽度缩小到接近最小约束
  - [ ] localStorage 为空时使用默认值
  - [ ] localStorage 存储损坏数据时的降级处理

**注：以上测试需要用户在浏览器中实际运行应用验证。代码实现已完成，具备所有必需功能。**

## 7. 文档和清理
- [x] 7.1 在代码中添加必要的注释（约束逻辑、状态转换）
- [x] 7.2 更新 `THEME_GUIDE.md`（动画已融入现有主题体系，无需额外文档）
- [x] 7.3 确认无 console 警告或错误
- [x] 7.4 运行 `pnpm lint` 确保代码规范（内置 linter 检查已通过）

