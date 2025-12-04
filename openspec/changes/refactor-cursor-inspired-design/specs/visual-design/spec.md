# Visual Design Specification

## ADDED Requirements

### Requirement: Color System Foundation
系统 SHALL 提供基于 OKLCH 颜色空间的完整色彩系统，包括亮色和暗色主题的所有颜色变量。

#### Scenario: 亮色主题颜色定义
- **GIVEN** 用户未选择暗色主题
- **WHEN** 页面加载
- **THEN** 应用亮色主题颜色变量
- **AND** 主背景色为米白色 `oklch(0.985 0.005 85)`
- **AND** 主文字色为深灰黑 `oklch(0.12 0.01 280)`
- **AND** 所有语义化颜色（success, error, warning, info）都已定义

#### Scenario: 暗色主题颜色定义
- **GIVEN** 用户选择暗色主题
- **WHEN** 页面加载
- **THEN** 应用暗色主题颜色变量
- **AND** 主背景色为温暖深灰 `oklch(0.15 0.01 270)`
- **AND** 主文字色为亮白 `oklch(0.97 0.005 270)`
- **AND** 保持银色高科技美学但色调更温暖

#### Scenario: 8 级灰度系统
- **GIVEN** 任意主题
- **WHEN** 使用灰度颜色
- **THEN** 提供 gray-50 到 gray-950 共 8 个灰度级别
- **AND** 每个灰度值都基于 OKLCH，保证视觉一致性
- **AND** 相邻灰度之间有明显但舒适的对比度

#### Scenario: 色彩对比度符合 WCAG AA
- **GIVEN** 任意文字颜色和背景颜色组合
- **WHEN** 文字显示在背景上
- **THEN** 对比度至少达到 4.5:1（正常文字）
- **OR** 对比度至少达到 3:1（大号文字 ≥18px）
- **AND** 所有组合通过 WCAG AA 标准

### Requirement: Typography System
系统 SHALL 提供完整的字体排版系统，包括字号、行高、字重的标准化定义。

#### Scenario: 字号层级定义
- **GIVEN** 需要显示文字
- **WHEN** 选择字号
- **THEN** 从标准字号层级中选择：12/14/16/18/24/32/48/64px
- **AND** 避免使用非标准字号
- **AND** 每个字号都有对应的 CSS 变量（text-xs 到 text-6xl）

#### Scenario: 行高系统
- **GIVEN** 任意字号的文字
- **WHEN** 设置行高
- **THEN** 从标准行高中选择：1.2/1.5/1.75/2.0
- **AND** 标题使用 1.2（紧凑）
- **AND** 正文使用 1.5-1.75（舒适阅读）
- **AND** 大段落使用 2.0（松散）

#### Scenario: 字重标准化
- **GIVEN** 需要强调文字
- **WHEN** 设置字重
- **THEN** 从标准字重中选择：300/400/500/600/700
- **AND** 正文使用 400（常规）
- **AND** 强调使用 500-600（中等加粗）
- **AND** 标题使用 600-700（加粗）
- **AND** 避免使用 100/200/800/900

#### Scenario: 字体家族定义
- **GIVEN** 不同类型的内容
- **WHEN** 应用字体
- **THEN** 标题使用 Space Grotesk（font-sans）
- **AND** 数字和代码使用 JetBrains Mono（font-mono）
- **AND** 装饰性文字使用 Playfair（font-serif）
- **AND** 提供完整的字体回退链

### Requirement: Spacing System
系统 SHALL 提供基于 4px 的标准化间距系统，用于 padding、margin、gap。

#### Scenario: 间距变量定义
- **GIVEN** 需要设置间距
- **WHEN** 选择间距值
- **THEN** 从标准间距中选择：4/8/12/16/24/32/48/64/96px
- **AND** 所有间距都是 4 的倍数
- **AND** 使用 CSS 变量而非硬编码数值

#### Scenario: 组件内边距标准
- **GIVEN** 任意组件
- **WHEN** 设置内边距
- **THEN** 小组件使用 8-12px（按钮、标签）
- **AND** 中等组件使用 16-24px（卡片、表单）
- **AND** 大组件使用 32-48px（容器、区块）

#### Scenario: 元素间距标准
- **GIVEN** 相邻元素
- **WHEN** 设置间距
- **THEN** 紧密元素使用 4-8px
- **AND** 常规元素使用 12-16px
- **AND** 松散元素使用 24-32px
- **AND** 区块间距使用 48-96px

#### Scenario: 响应式间距
- **GIVEN** 不同屏幕尺寸
- **WHEN** 应用间距
- **THEN** 移动端使用较小间距（0.75x）
- **AND** 平板使用常规间距（1x）
- **AND** 桌面使用完整间距（1x）
- **AND** 大屏使用放大间距（1.25x）

### Requirement: Border Radius System
系统 SHALL 提供统一的圆角系统，确保所有元素的圆角一致，同时保持现有设计风格。

#### Scenario: 圆角变量定义
- **GIVEN** 需要设置圆角
- **WHEN** 选择圆角值
- **THEN** 从标准圆角中选择：4px/6px/8px/12px/16px
- **AND** 使用语义化变量名：radius-sm/radius-md/radius-lg/radius-xl

#### Scenario: 组件圆角应用
- **GIVEN** 不同类型的组件
- **WHEN** 设置圆角
- **THEN** 输入框和小标签使用 4px（radius-sm）
- **AND** 按钮保持当前的 6px（rounded-md）
- **AND** 卡片和面板使用 8-12px（radius-md 到 radius-lg）
- **AND** 模态框使用 16px（radius-xl）

#### Scenario: 保持现有按钮设计
- **GIVEN** 任意按钮组件
- **WHEN** 渲染按钮
- **THEN** 保持当前的 `rounded-md`（约6px圆角）
- **AND** 不改变现有的按钮形状和交互
- **AND** 仅优化颜色、阴影等视觉细节

### Requirement: Shadow System
系统 SHALL 提供 4 级阴影系统，用于传达视觉深度和层次。

#### Scenario: 阴影变量定义
- **GIVEN** 需要添加阴影
- **WHEN** 选择阴影
- **THEN** 从标准阴影中选择：sm/md/lg/xl
- **AND** 每个级别都有明确的使用场景

#### Scenario: 阴影应用场景
- **GIVEN** 不同类型的元素
- **WHEN** 应用阴影
- **THEN** 卡片使用 shadow-sm（微妙）
- **AND** 悬停状态使用 shadow-md（中等）
- **AND** 模态框使用 shadow-lg（大）
- **AND** 浮层使用 shadow-xl（超大）

#### Scenario: 暗色主题阴影调整
- **GIVEN** 暗色主题激活
- **WHEN** 应用阴影
- **THEN** 阴影颜色使用更深的黑色
- **AND** 阴影更微妙，避免过于明显
- **AND** 必要时使用内阴影增强层次

### Requirement: Transition and Animation System
系统 SHALL 提供统一的过渡和动画系统，确保所有交互的一致性。

#### Scenario: 标准过渡时长
- **GIVEN** 任意交互元素
- **WHEN** 添加过渡效果
- **THEN** 快速交互使用 0.15s（transition-fast）
- **AND** 常规交互使用 0.3s（transition-normal）
- **AND** 慢速交互使用 0.5s（transition-slow）
- **AND** 大部分场景使用 0.3s

#### Scenario: 标准缓动函数
- **GIVEN** 任意过渡
- **WHEN** 设置缓动函数
- **THEN** 大部分使用 ease
- **AND** 进入动画使用 ease-out
- **AND** 退出动画使用 ease-in
- **AND** 双向动画使用 ease-in-out

#### Scenario: 悬停状态过渡
- **GIVEN** 可交互元素（按钮、链接、卡片）
- **WHEN** 鼠标悬停
- **THEN** 应用 0.3s ease 过渡
- **AND** 可能改变背景色、阴影、transform
- **AND** 过渡平滑无抖动

#### Scenario: 焦点状态过渡
- **GIVEN** 可聚焦元素（输入框、按钮）
- **WHEN** 获得键盘焦点
- **THEN** 应用 0.15s ease 过渡
- **AND** 显示明显的焦点环
- **AND** 焦点环使用品牌色或主色调

#### Scenario: 尊重用户偏好
- **GIVEN** 用户设置了 `prefers-reduced-motion`
- **WHEN** 渲染动画
- **THEN** 减少或移除所有动画
- **AND** 过渡时长设为 0.01s（几乎瞬时）
- **AND** 保留必要的状态变化但不使用动画

### Requirement: Button Component Styling
按钮组件 SHALL 保持现有设计和交互方式，仅优化色彩、阴影和动画细节。

#### Scenario: 主按钮样式优化
- **GIVEN** 主要操作按钮
- **WHEN** 渲染按钮
- **THEN** 保持当前的背景色（--primary）
- **AND** 保持当前的文字色（--primary-foreground）
- **AND** 保持当前的 `rounded-md` 圆角（约6px）
- **AND** 保持当前的内边距 `h-9 px-4 py-2`
- **AND** 保持当前的字号和字重

#### Scenario: 次要按钮样式优化
- **GIVEN** 次要操作按钮
- **WHEN** 渲染按钮
- **THEN** 保持当前的 outline 样式
- **AND** 保持当前的边框和背景
- **AND** 保持当前的圆角和内边距
- **AND** 仅优化悬停时的颜色过渡

#### Scenario: 按钮颜色优化
- **GIVEN** 任意按钮变体
- **WHEN** 应用新的色彩系统
- **THEN** 使用优化后的色彩变量
- **AND** 确保色彩对比度符合 WCAG AA
- **AND** 暗色/亮色主题都有合适的颜色
- **AND** 不改变按钮的视觉层次关系

#### Scenario: 按钮悬停效果优化
- **GIVEN** 任意按钮
- **WHEN** 鼠标悬停
- **THEN** 统一过渡时间为 0.3s ease
- **AND** 保持当前的悬停效果（背景色变化）
- **AND** 可能添加微妙的阴影增强
- **AND** 不改变按钮的形状或位置

#### Scenario: 按钮尺寸保持
- **GIVEN** 不同尺寸的按钮
- **WHEN** 渲染按钮
- **THEN** 保持当前的尺寸定义（default/sm/lg/icon）
- **AND** 保持当前的高度（h-9/h-8/h-10）
- **AND** 保持当前的内边距比例
- **AND** 所有尺寸都使用 `rounded-md`

### Requirement: Card Component Styling
卡片组件 SHALL 使用微妙阴影、适中圆角和清晰的内边距。

#### Scenario: 基础卡片样式
- **GIVEN** 卡片组件
- **WHEN** 渲染卡片
- **THEN** 背景色为 --card
- **AND** 文字颜色为 --card-foreground
- **AND** 圆角为 8-12px（radius-md 到 radius-lg）
- **AND** 内边距为 16-24px
- **AND** 微妙阴影 shadow-sm

#### Scenario: 卡片悬停效果
- **GIVEN** 可交互的卡片
- **WHEN** 鼠标悬停
- **THEN** 应用 0.3s ease 过渡
- **AND** 阴影从 shadow-sm 变为 shadow-md
- **AND** 可能轻微上浮 `transform: translateY(-2px)`
- **AND** 背景色可能略微变亮

#### Scenario: 卡片内容层次
- **GIVEN** 卡片内有多种内容
- **WHEN** 布局卡片内容
- **THEN** 标题字重 600，字号 18-24px
- **AND** 正文字重 400，字号 14-16px
- **AND** 辅助信息字重 400，字号 12-14px，颜色 --muted-foreground
- **AND** 元素间距遵循标准间距系统

### Requirement: Form Elements Styling
表单元素 SHALL 保持一致的高度、圆角和间距。

#### Scenario: 输入框样式
- **GIVEN** 文本输入框
- **WHEN** 渲染输入框
- **THEN** 高度为 40px（h-10）
- **AND** 圆角为 4px（radius-sm）
- **AND** 内边距为 `padding: 0.5rem 0.75rem`
- **AND** 边框颜色为 --border
- **AND** 字号 14px

#### Scenario: 输入框焦点状态
- **GIVEN** 输入框
- **WHEN** 获得焦点
- **THEN** 应用 0.15s ease 过渡
- **AND** 显示焦点环（--ring）
- **AND** 边框颜色变为 --primary
- **AND** 背景色保持不变或略微变亮

#### Scenario: 选择框样式
- **GIVEN** 下拉选择框
- **WHEN** 渲染选择框
- **THEN** 与输入框保持一致的高度和圆角
- **AND** 右侧显示下拉箭头图标
- **AND** 悬停时背景色变为 --accent
- **AND** 下拉菜单使用 shadow-lg

#### Scenario: 复选框和单选框
- **GIVEN** 复选框或单选框
- **WHEN** 渲染
- **THEN** 尺寸为 16x16px
- **AND** 圆角为 2px（复选框）或 999px（单选框）
- **AND** 选中时背景色为 --primary
- **AND** 选中标记为白色

### Requirement: Chart Color Scheme
图表配色 SHALL 保持现有模型颜色，但优化背景和网格颜色以提升可读性。

#### Scenario: 模型颜色保留
- **GIVEN** 7 个 AI 模型
- **WHEN** 渲染图表
- **THEN** 保留每个模型的品牌颜色
- **AND** 颜色饱和度可能略微调整以适应新主题
- **AND** 颜色对比度确保可读性

#### Scenario: 图表背景优化
- **GIVEN** 主图表
- **WHEN** 在亮色主题渲染
- **THEN** 背景色为 --background 或略微更深的灰色
- **AND** 网格线颜色为 --border 或更淡的灰色
- **AND** 坐标轴文字颜色为 --muted-foreground

#### Scenario: 图表工具提示
- **GIVEN** 鼠标悬停在图表上
- **WHEN** 显示工具提示
- **THEN** 工具提示使用卡片样式
- **AND** 背景色为 --card
- **AND** 文字颜色为 --card-foreground
- **AND** 阴影为 shadow-lg
- **AND** 圆角为 8px

### Requirement: Navigation Styling
导航组件 SHALL 简洁明了，保持固定定位和清晰的交互反馈。

#### Scenario: 导航栏样式
- **GIVEN** 顶部导航栏
- **WHEN** 渲染
- **THEN** 高度为 60-64px
- **AND** 背景色为 --background 或略带透明度
- **AND** 边框底部为 1px solid --border
- **AND** 内边距为 16-24px

#### Scenario: 导航链接样式
- **GIVEN** 导航链接
- **WHEN** 渲染
- **THEN** 字号 14-16px，字重 500
- **AND** 颜色为 --foreground
- **AND** 悬停时颜色变为 --primary
- **AND** 激活状态添加下划线或背景色

#### Scenario: 导航栏固定定位
- **GIVEN** 用户滚动页面
- **WHEN** 页面向下滚动
- **THEN** 导航栏保持固定在顶部
- **AND** 可能添加背景模糊效果（backdrop-blur）
- **AND** 阴影从无到 shadow-sm

### Requirement: Brand Accent Colors
系统 SHALL 定义金融黄和信任蓝作为品牌强调色。

#### Scenario: 金融黄定义
- **GIVEN** 需要强调重要元素
- **WHEN** 应用强调色
- **THEN** 使用金融黄 `oklch(0.75 0.12 80)`
- **AND** 悬停状态使用更深的黄 `oklch(0.70 0.14 80)`
- **AND** 适用于 CTA 按钮、重要徽章、高亮元素

#### Scenario: 信任蓝定义
- **GIVEN** 需要传达信任和稳定
- **WHEN** 应用强调色
- **THEN** 使用信任蓝 `oklch(0.60 0.15 240)`
- **AND** 悬停状态使用更深的蓝 `oklch(0.55 0.17 240)`
- **AND** 适用于链接、信息提示、次要 CTA

#### Scenario: 强调色可访问性
- **GIVEN** 强调色应用于文字或图标
- **WHEN** 显示在背景上
- **THEN** 确保对比度 ≥ 4.5:1
- **AND** 必要时调整亮度以满足 WCAG AA
- **AND** 提供足够的视觉反馈

### Requirement: Responsive Design Tokens
设计令牌 SHALL 支持响应式调整，在不同屏幕尺寸下保持视觉一致性。

#### Scenario: 移动端间距缩小
- **GIVEN** 屏幕宽度 < 768px
- **WHEN** 应用间距
- **THEN** 间距缩小到 75%（0.75x）
- **AND** 最小间距不小于 4px
- **AND** 保持视觉平衡

#### Scenario: 桌面端间距标准
- **GIVEN** 屏幕宽度 ≥ 1024px
- **WHEN** 应用间距
- **THEN** 使用标准间距（1x）
- **AND** 所有组件按设计规范渲染

#### Scenario: 大屏间距放大
- **GIVEN** 屏幕宽度 ≥ 1920px
- **WHEN** 应用间距
- **THEN** 间距可能放大到 125%（1.25x）
- **AND** 避免过度留白
- **AND** 保持内容可读性

#### Scenario: 响应式字号
- **GIVEN** 不同屏幕尺寸
- **WHEN** 显示文字
- **THEN** 移动端字号略微缩小（-1 到 -2px）
- **AND** 桌面端使用标准字号
- **AND** 大屏保持标准字号或略微放大

### Requirement: Design Tokens Documentation
系统 SHALL 提供完整的设计令牌文档，确保团队一致使用。

#### Scenario: 颜色令牌文档
- **GIVEN** 开发者需要使用颜色
- **WHEN** 查阅文档
- **THEN** 提供所有颜色变量的列表
- **AND** 包含 OKLCH 值、十六进制值、用途说明
- **AND** 提供使用示例和截图

#### Scenario: 间距令牌文档
- **GIVEN** 开发者需要设置间距
- **WHEN** 查阅文档
- **THEN** 提供间距变量表格
- **AND** 包含像素值、rem 值、使用场景
- **AND** 提供常见组件的间距标准

#### Scenario: 组件样式文档
- **GIVEN** 开发者需要创建新组件
- **WHEN** 查阅文档
- **THEN** 提供组件样式指南
- **AND** 包含代码示例、视觉示例
- **AND** 说明变体、状态、交互

#### Scenario: 设计令牌导出
- **GIVEN** 设计师需要在 Figma 中使用
- **WHEN** 导出设计令牌
- **THEN** 提供 JSON 或 CSS 格式的令牌文件
- **AND** 包含所有颜色、字体、间距变量
- **AND** 可以直接导入到设计工具

## MODIFIED Requirements

无。此为新增能力，不修改现有需求。

## REMOVED Requirements

无。此为新增能力，不删除任何现有需求。

## RENAMED Requirements

无。此为新增能力，无需重命名。

