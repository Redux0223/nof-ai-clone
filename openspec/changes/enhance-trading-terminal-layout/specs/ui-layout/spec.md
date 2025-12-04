# UI Layout Spec Delta

## ADDED Requirements

### Requirement: Bottom Collapsible Positions Panel
系统 SHALL 提供底部可折叠的持仓面板，允许用户在桌面端通过拖拽调整大小或完全折叠以专注于图表区域。

#### Scenario: 默认底部面板显示
- **GIVEN** 用户访问主页（桌面视口 ≥1024px）
- **WHEN** 页面首次加载
- **THEN** 底部持仓面板显示，占据视口垂直空间的 30%
- **AND** 面板包含模型切换标签和持仓表格
- **AND** 面板与上方内容通过可拖拽分隔条分离

#### Scenario: 面板尺寸调整
- **GIVEN** 底部面板已显示
- **WHEN** 用户拖拽分隔条
- **THEN** 面板高度动态调整，最小 15%，最大 60%
- **AND** 上方内容区自动收缩/扩展以适应
- **AND** 新尺寸保存到 localStorage

#### Scenario: 面板折叠/展开
- **GIVEN** 底部面板已显示
- **WHEN** 用户双击分隔条或按 Ctrl+B
- **THEN** 面板平滑折叠至 0 高度
- **AND** 分隔条保持可见，显示展开图标
- **WHEN** 用户再次触发折叠操作
- **THEN** 面板展开至上次保存的高度
- **AND** 折叠状态保存到 localStorage

#### Scenario: 移动端隐藏底部面板
- **GIVEN** 用户使用移动设备（<1024px）
- **WHEN** 访问主页
- **THEN** 底部面板不显示
- **AND** 持仓内容集成到主区域的 Swipeable Tabs 中

### Requirement: Position Table Visual Depth Bars
持仓表格 SHALL 在 Notional 列显示可视化深度条，通过背景宽度比例表示该持仓占总持仓的相对大小。

#### Scenario: 深度条渲染
- **GIVEN** 持仓表格包含多个持仓记录
- **WHEN** 表格渲染 Notional 列
- **THEN** 每个单元格显示半透明绿色背景条
- **AND** 背景条宽度 = (当前 Notional / 最大 Notional) × 100%
- **AND** 数值文本显示在背景条之上，保持可读性

#### Scenario: 深度条动态更新
- **GIVEN** 持仓数值实时变化
- **WHEN** Notional 值更新
- **THEN** 深度条宽度平滑过渡至新比例（300ms transition）
- **AND** 最大值重新计算，所有深度条相应调整

#### Scenario: 深度条主题适配
- **GIVEN** 用户切换明暗主题
- **WHEN** 深度条渲染
- **THEN** 暗主题使用 `bg-success/10`
- **AND** 亮主题使用 `bg-success/15`
- **AND** 边框颜色随主题自适应

### Requirement: Mini Chart in Model Cards
模型卡片 SHALL 在账户余额下方显示迷你面积图，展示近 24 小时的性能趋势。

#### Scenario: Mini Chart 显示
- **GIVEN** 模型卡片渲染
- **WHEN** 用户查看卡片
- **THEN** 卡片底部显示 40px 高度的迷你面积图
- **AND** 图表使用模型主题色作为描边和填充色（20% 透明度）
- **AND** 图表显示简化的 24 小时性能数据（24 个数据点）

#### Scenario: Mini Chart 交互禁用
- **GIVEN** Mini Chart 用于快速概览
- **WHEN** 用户 hover 或触摸图表
- **THEN** 不显示 tooltip
- **AND** 不触发动画
- **AND** 图表保持静态，减少性能开销

#### Scenario: Mini Chart 响应式
- **GIVEN** 不同设备宽度
- **WHEN** 卡片在移动端渲染
- **THEN** Mini Chart 保持 40px 高度
- **AND** 宽度自适应卡片容器
- **AND** 在小屏幕保持清晰可见

#### Scenario: 数据缺失处理
- **GIVEN** 模型暂时无性能数据
- **WHEN** Mini Chart 渲染
- **THEN** 显示水平参考线（10000 基准）
- **AND** 不显示面积填充
- **AND** 或显示"No Data"占位符

### Requirement: Trade Feed Flash Animations
交易流 SHALL 为新到达的交易项显示闪烁高亮动画，立即吸引用户注意。

#### Scenario: 新交易闪烁
- **GIVEN** 交易流正在显示
- **WHEN** 新交易数据到达
- **THEN** 新交易项以淡入动画进入列表顶部
- **AND** 同时触发 500ms 的背景闪烁动画
- **AND** 买单闪烁绿色 (`bg-success/20`)，卖单闪烁红色 (`bg-destructive/20`)

#### Scenario: 闪烁动画时序
- **GIVEN** 闪烁动画触发
- **WHEN** 500ms 计时器到期
- **THEN** 背景色平滑过渡回默认状态
- **AND** 交易项保持在列表中，动画状态清除

#### Scenario: 多交易同时闪烁
- **GIVEN** 多个模型同时完成交易
- **WHEN** 多条交易数据同时到达
- **THEN** 所有新交易项各自独立触发闪烁
- **AND** 使用 Set 数据结构追踪多个闪烁状态
- **AND** 每个交易的计时器独立管理

#### Scenario: Reduced Motion 支持
- **GIVEN** 用户启用了 `prefers-reduced-motion`
- **WHEN** 新交易到达
- **THEN** 跳过闪烁动画
- **AND** 使用静态高亮边框代替背景闪烁
- **AND** 保持无障碍访问

### Requirement: Keyboard Shortcuts
系统 SHALL 提供键盘快捷键，支持快速导航和操作，提升专业用户效率。

#### Scenario: 模型快速选择
- **GIVEN** 用户在主页
- **WHEN** 按下数字键 1-5（非输入框焦点状态）
- **THEN** 切换到对应索引的模型详情视图
- **AND** 主图表更新为该模型的性能曲线

#### Scenario: 底部面板切换
- **GIVEN** 桌面视口，底部面板可见
- **WHEN** 按下 Ctrl+B（或 Cmd+B on Mac）
- **THEN** 底部面板折叠或展开
- **AND** 触发平滑过渡动画

#### Scenario: 返回主视图
- **GIVEN** 用户正在查看特定模型或加密货币详情
- **WHEN** 按下 ESC 键
- **THEN** 关闭详情视图，返回主图表
- **AND** 清除选中状态

#### Scenario: Command Palette 占位
- **GIVEN** 用户在主页
- **WHEN** 按下 Ctrl+K（或 Cmd+K on Mac）
- **THEN** 显示 "Command Palette coming soon" toast 提示
- **AND** 为未来功能预留快捷键

#### Scenario: 输入框焦点检测
- **GIVEN** 用户在输入框或文本区域输入
- **WHEN** 按下快捷键
- **THEN** 快捷键不触发，避免劫持输入
- **AND** 仅在 `document.activeElement` 非输入元素时响应

## MODIFIED Requirements

### Requirement: Horizontal Model Cards Layout
模型卡片 SHALL 在桌面端采用横向单行布局，通过紧凑尺寸在常见宽度屏幕完全展示，节省垂直空间。此外，每个卡片 SHALL 包含 Mini Chart 展示性能趋势。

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

#### Scenario: Mini Chart 集成
- **GIVEN** 模型卡片需要显示性能趋势
- **WHEN** 卡片渲染
- **THEN** 在账户余额下方显示 40px 高度的 Mini Chart
- **AND** 图表使用模型主题色
- **AND** 卡片高度自动扩展以容纳图表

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
- **THEN** logo、名称、账户余额、Mini Chart 仍清晰可见
- **AND** hover 效果（卡片抬升、evervault 动画）正常工作
- **AND** 点击跳转功能正常

### Requirement: Layout Transitions
布局模式切换（桌面 ↔ 移动）SHALL 平滑过渡，避免布局抖动。移动端 SHALL 使用 Swipeable Tabs 替代垂直滚动。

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

#### Scenario: 移动端 Swipeable Tabs
- **GIVEN** 用户在移动设备访问主页（<1024px）
- **WHEN** 页面渲染
- **THEN** 显示标签指示器（Chart / Trades / Positions）
- **AND** 用户可左右滑动切换内容区域
- **AND** 滑动具有惯性和吸附效果

#### Scenario: Swipeable Tabs 与 Tabs 状态同步
- **GIVEN** 移动端使用 Swipeable Tabs
- **WHEN** 用户滑动到新标签
- **THEN** 顶部标签指示器更新为激活状态
- **AND** 点击标签指示器可直接跳转对应内容
- **AND** URL 状态（如有）同步更新

#### Scenario: 移动端垂直滚动禁用
- **GIVEN** Swipeable Tabs 激活
- **WHEN** 用户在移动端访问主页
- **THEN** 不显示页面级垂直滚动条
- **AND** 每个标签内容区域独立处理溢出滚动
- **AND** 标签切换不影响内容滚动位置

