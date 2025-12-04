# ui-layout Specification

## Purpose
TBD - created by archiving change optimize-homepage-single-screen. Update Purpose after archive.
## Requirements
### Requirement: Single-Screen Homepage Layout
系统 SHALL 在桌面视口（≥1024px 宽度）将主页所有核心模块安排在单个屏幕内，无需页面级垂直滚动，通过动态高度分配和空间优化实现。

#### Scenario: 无页面滚动（桌面）
- **GIVEN** 用户使用桌面浏览器，视口宽度 ≥1024px
- **WHEN** 访问主页 `/`
- **THEN** 页面高度等于视口高度（`h-screen`）
- **AND** 不出现垂直滚动条
- **AND** Header、CryptoTicker、主图表、交易流、模型卡片均可见

#### Scenario: 移动端允许滚动
- **GIVEN** 用户使用移动设备，视口宽度 <1024px
- **WHEN** 访问主页 `/`
- **THEN** 保持原有布局和滚动行为
- **AND** 允许页面级垂直滚动

### Requirement: Dynamic Chart Height
主图表 SHALL 动态占用可用垂直空间，高度随视口大小自适应，而非使用固定像素值。

#### Scenario: 图表填充可用空间
- **GIVEN** 桌面视口，Header 和 Ticker 占用固定高度
- **WHEN** 主内容区渲染
- **THEN** 主图表高度通过 flexbox 自动计算
- **AND** 图表高度最小为 400px，最大为可用空间的 60-70%
- **AND** Y 轴刻度和边距随高度自适应

#### Scenario: 图表保持响应式
- **GIVEN** 不同桌面分辨率（1366x768 至 2560x1440）
- **WHEN** 图表渲染
- **THEN** 曲线、刻度、浮动 logo 位置正确
- **AND** 所有交互功能（hover focus、tooltip）正常工作

### Requirement: Trade Feed Compact Display
交易流 SHALL 在桌面端完全展示所有可见交易项，不使用滚动，通过紧凑布局和内容限制实现。

#### Scenario: 交易流完全可见
- **GIVEN** 交易流组件在桌面端渲染
- **WHEN** 显示最近 5-6 条交易记录
- **THEN** 所有交易项完全可见，无需滚动
- **AND** 容器高度适配内容，不出现滚动条
- **AND** 与图表和卡片和谐共存于单屏内

#### Scenario: 紧凑样式调整
- **GIVEN** 交易项需要适配更小空间
- **WHEN** 应用紧凑布局
- **THEN** 交易项垂直间距减小至 8px (gap-2)
- **AND** 内部 padding 减小至 10px (p-2.5)
- **AND** 字体大小减小至 12px (text-xs) 用于次要文本
- **AND** 图标尺寸从 16px 减小至 14px
- **AND** 整体视觉保持清晰可读

#### Scenario: 内容数量限制
- **GIVEN** 历史交易记录可能有数十条
- **WHEN** 渲染交易流
- **THEN** 只显示最近 5-6 条交易
- **AND** 可选择性地在底部显示"查看更多"链接跳转到详情页

### Requirement: Horizontal Model Cards Layout
模型卡片 SHALL 在桌面端采用横向单行布局，通过紧凑尺寸在常见宽度屏幕完全展示，节省垂直空间。

#### Scenario: 卡片横向排列
- **GIVEN** 7 个 AI 模型卡片 + 1 个 BTC 卡片
- **WHEN** 在桌面端渲染（≥1440px 宽度）
- **THEN** 所有卡片排列在单行内
- **AND** 使用 `flex-nowrap` 防止换行
- **AND** 所有卡片完全可见，无需横向滚动

#### Scenario: 紧凑卡片尺寸
- **GIVEN** 需要在有限宽度内展示 8 个卡片
- **WHEN** 应用紧凑布局
- **THEN** 卡片图标从 32px 缩小至 24px
- **AND** 卡片内部 padding 从 16px (p-4) 减小至 12px (p-3)
- **AND** 模型名称字体从 10px 减小至 9px
- **AND** 卡片间距从 12px (gap-3) 减小至 8px (gap-2)
- **AND** 整体视觉保持和谐，hover 效果正常

#### Scenario: 响应式宽度适配
- **GIVEN** 不同桌面宽度（1024px - 2560px）
- **WHEN** 在 ≥1440px 渲染
- **THEN** 所有卡片完全可见
- **WHEN** 在 1024-1439px 渲染
- **THEN** 可能需要轻微横向滚动查看最后 1-2 个卡片
- **AND** 使用 `overflow-x-auto` 允许平滑滚动

#### Scenario: 卡片可读性保障
- **GIVEN** 卡片尺寸已缩小
- **WHEN** 用户查看任意卡片
- **THEN** logo、名称、账户余额仍清晰可见
- **AND** hover 效果（卡片抬升、evervault 动画）正常工作
- **AND** 点击跳转功能正常

### Requirement: Flexbox Space Distribution
主页布局 SHALL 使用 flexbox 自动分配空间，确保各模块协调填充视口。

#### Scenario: 垂直空间分配
- **GIVEN** 桌面视口高度为 H
- **WHEN** 页面渲染
- **THEN** Header 占用 h1（固定）
- **AND** CryptoTicker 占用 h2（固定）
- **AND** 主内容区占用 H - h1 - h2（`flex-1`）
- **AND** 主内容区内部按比例分配空间给图表、交易流、卡片

#### Scenario: 最小高度保障
- **GIVEN** 视口高度较小（如 768px）
- **WHEN** 应用空间分配
- **THEN** 图表高度不小于 350px
- **AND** 交易流高度适应内容（约 200-250px，显示 5 条紧凑交易）
- **AND** 模型卡片高度约 80-100px（紧凑单行）
- **AND** 所有内容仍完全可见，无需垂直滚动

### Requirement: Layout Transitions
布局模式切换（桌面 ↔ 移动）SHALL 平滑过渡，避免布局抖动。

#### Scenario: 断点切换平滑
- **GIVEN** 用户调整浏览器窗口大小
- **WHEN** 跨越 1024px 断点
- **THEN** 布局从单屏模式切换到滚动模式（或反之）
- **AND** 使用 CSS transition 实现平滑过渡（200-300ms）
- **AND** 内容不出现闪烁或跳动

#### Scenario: 保持滚动位置
- **GIVEN** 用户在移动端模式滚动到某位置
- **WHEN** 窗口放大至桌面断点
- **THEN** 切换到单屏布局后，滚动位置重置或智能调整
- **AND** 不出现内容丢失或错位

