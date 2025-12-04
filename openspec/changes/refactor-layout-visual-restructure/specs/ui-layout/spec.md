# ui-layout Specification Deltas

## MODIFIED Requirements

### Requirement: Single-Screen Homepage Layout
系统 SHALL 在桌面视口（≥1024px 宽度）将主页所有核心模块安排在单个屏幕内，无需页面级垂直滚动，通过动态高度分配、空间优化和可调整面板实现。

#### Scenario: 无页面滚动（桌面）
- **GIVEN** 用户使用桌面浏览器，视口宽度 ≥1024px
- **WHEN** 访问主页 `/`
- **THEN** 页面高度等于视口高度（`h-screen`）
- **AND** 不出现垂直滚动条
- **AND** Header、CryptoTicker、主图表、交易流、模型卡片均可见
- **AND** 用户可通过拖动面板分隔线调整各区域大小（如使用可调整面板布局）

#### Scenario: 移动端允许滚动
- **GIVEN** 用户使用移动设备，视口宽度 <1024px
- **WHEN** 访问主页 `/`
- **THEN** 保持垂直堆栈布局和滚动行为
- **AND** 允许页面级垂直滚动
- **AND** 可调整面板功能在移动端禁用

#### Scenario: 布局偏好持久化
- **GIVEN** 用户在桌面端调整了面板大小或布局配置
- **WHEN** 刷新页面或重新访问
- **THEN** 用户的布局偏好从 localStorage 恢复
- **AND** 面板大小、侧边栏折叠状态（如适用）等设置保持一致

#### Scenario: 布局重置
- **GIVEN** 用户调整了布局配置
- **WHEN** 点击"重置布局"按钮
- **THEN** 所有面板恢复到默认大小和位置
- **AND** localStorage 中的布局偏好被清除
- **AND** 页面布局立即更新为默认配置

---

### Requirement: Dynamic Chart Height
主图表 SHALL 动态占用可用垂直空间，高度随视口大小和布局配置自适应，支持用户调整面板大小。

#### Scenario: 图表填充可用空间
- **GIVEN** 桌面视口，Header 和 Ticker 占用固定高度
- **WHEN** 主内容区渲染
- **THEN** 主图表高度通过 flexbox 或可调整面板系统自动计算
- **AND** 图表高度最小为 350px，最大为可用空间的 80%
- **AND** Y 轴刻度和边距随高度自适应

#### Scenario: 用户调整图表高度
- **GIVEN** 使用可调整面板布局
- **WHEN** 用户拖动垂直分隔线调整图表区域高度
- **THEN** 图表高度平滑过渡到新尺寸
- **AND** 图表内容重新渲染适应新高度
- **AND** 其他面板（如模型卡片）相应调整大小
- **AND** 新高度保存到 localStorage

#### Scenario: 图表保持响应式
- **GIVEN** 不同桌面分辨率（1366x768 至 2560x1440）
- **WHEN** 图表渲染或调整大小
- **THEN** 曲线、刻度、浮动 logo 位置正确
- **AND** 所有交互功能（hover focus、tooltip、zoom）正常工作
- **AND** 面板调整过程中保持 60fps 动画流畅度

---

### Requirement: Flexbox Space Distribution
主页布局 SHALL 使用 flexbox、CSS Grid 或可调整面板系统自动分配空间，确保各模块协调填充视口，并支持用户自定义布局。

#### Scenario: 垂直空间分配
- **GIVEN** 桌面视口高度为 H
- **WHEN** 页面渲染
- **THEN** Header 占用 h1（固定）
- **AND** CryptoTicker 占用 h2（固定或可嵌入 Header）
- **AND** 主内容区占用 H - h1 - h2（`flex-1` 或 grid 区域）
- **AND** 主内容区内部按比例分配空间给图表、交易流、卡片
- **AND** 如使用可调整面板，用户可拖动分隔线改变比例

#### Scenario: 水平空间分配
- **GIVEN** 桌面视口宽度为 W
- **WHEN** 使用可调整面板布局
- **THEN** 图表和交易流水平分隔，默认比例为 65:35
- **AND** 用户可拖动水平分隔线调整比例
- **AND** 图表最小宽度为 40%，交易流最大宽度为 50%
- **AND** 调整后的比例保存到 localStorage

#### Scenario: 最小高度保障
- **GIVEN** 视口高度较小（如 768px）
- **WHEN** 应用空间分配
- **THEN** 图表高度不小于 300px
- **AND** 交易流高度适应内容（约 200-250px）
- **AND** 模型卡片高度约 80-100px
- **AND** 所有内容仍完全可见，无需垂直滚动

---

## ADDED Requirements

### Requirement: Resizable Panel System
系统 SHALL 提供可调整面板布局，允许用户通过拖动分隔线自定义各区域大小，提升个性化和适应不同使用场景。

#### Scenario: 水平面板调整
- **GIVEN** 桌面视口，使用可调整面板布局
- **WHEN** 用户将鼠标悬停在图表和交易流之间的分隔线上
- **THEN** 鼠标光标变为水平调整图标（`cursor: col-resize`）
- **AND** 分隔线高亮显示视觉反馈
- **WHEN** 用户拖动分隔线
- **THEN** 图表和交易流面板实时调整大小
- **AND** 调整过程流畅，保持 60fps
- **AND** 释放鼠标后，新尺寸保存到 localStorage

#### Scenario: 垂直面板调整
- **GIVEN** 使用包含垂直分隔的可调整面板布局
- **WHEN** 用户拖动主内容区和模型卡片之间的垂直分隔线
- **THEN** 主内容区和卡片区域高度相应调整
- **AND** 图表和交易流按新高度重新渲染
- **AND** 模型卡片区域扩展或收缩
- **AND** 新配置持久化

#### Scenario: 面板约束强制
- **GIVEN** 用户尝试调整面板大小
- **WHEN** 面板达到最小或最大尺寸限制
- **THEN** 分隔线停止移动，无法超出约束
- **AND** 显示视觉提示（如分隔线变色或震动效果）
- **AND** 鼠标释放后面板保持在约束边界

#### Scenario: 面板调整期间数据更新
- **GIVEN** 用户正在拖动面板分隔线
- **WHEN** 图表数据或交易流更新（1 Hz）
- **THEN** 数据更新不干扰拖动操作
- **AND** 面板内容在调整完成后立即刷新
- **AND** 无闪烁或布局抖动

---

### Requirement: Alternative Layout Architectures
系统 SHALL 支持多种布局架构选项（侧边栏导航、网格镶嵌、标签界面、浮动面板），通过配置或用户选择激活，满足不同用户偏好。

#### Scenario: 侧边栏导航布局
- **GIVEN** 选择侧边栏导航布局
- **WHEN** 页面渲染
- **THEN** 左侧显示垂直侧边栏（200-220px 宽度）
- **AND** 侧边栏包含模型卡片垂直堆栈
- **AND** 图表占据中央区域，交易流在右侧
- **AND** 用户可点击按钮折叠侧边栏至图标模式（60px）
- **AND** 折叠状态保存到 localStorage

#### Scenario: 网格镶嵌布局
- **GIVEN** 选择 CSS Grid 镶嵌布局
- **WHEN** 页面渲染
- **THEN** 使用 CSS Grid `grid-template-areas` 定义区域
- **AND** 图表、交易流、模型卡片、Ticker 各占指定网格单元
- **AND** 响应式断点自动调整网格模板
- **AND** 所有内容适配单屏无滚动

#### Scenario: 标签界面布局
- **GIVEN** 选择标签界面布局
- **WHEN** 页面渲染
- **THEN** 图表占据上方 60-70% 垂直空间
- **AND** 下方显示标签导航：[模型] [交易] [持仓] [市场]
- **AND** 点击标签切换底部内容区域
- **AND** 当前标签内容完全可见，其他标签内容隐藏
- **AND** 选中标签状态保存到 localStorage

#### Scenario: 浮动面板布局
- **GIVEN** 选择浮动面板布局（高级功能）
- **WHEN** 页面渲染
- **THEN** 图表填充整个内容区域作为背景
- **AND** 交易流和模型卡片作为浮动面板覆盖在图表上
- **AND** 用户可拖动面板改变位置
- **AND** 用户可最小化/最大化面板
- **AND** 面板位置和状态保存到 localStorage
- **AND** Z-index 管理确保面板焦点逻辑正确

---

### Requirement: Layout Preferences Persistence
布局配置和用户偏好 SHALL 持久化到浏览器 localStorage，确保跨会话一致性。

#### Scenario: 偏好保存
- **GIVEN** 用户调整了布局（面板大小、侧边栏状态、标签选择等）
- **WHEN** 用户关闭浏览器或导航离开页面
- **THEN** 布局偏好自动保存到 localStorage
- **AND** 使用 JSON Schema 版本化存储：`alpha-arena:layout-v1`
- **AND** 包含时间戳用于过期检测

#### Scenario: 偏好恢复
- **GIVEN** localStorage 中存在有效的布局偏好数据
- **WHEN** 用户重新访问主页
- **THEN** 布局配置从 localStorage 恢复
- **AND** 面板大小、折叠状态、标签选择等恢复到上次状态
- **AND** 如数据损坏或版本不兼容，回退到默认布局

#### Scenario: 偏好清除
- **GIVEN** 用户点击"重置布局"按钮
- **WHEN** 确认重置操作
- **THEN** localStorage 中的布局偏好数据被删除
- **AND** 页面重新加载默认布局配置
- **AND** 显示成功通知

#### Scenario: 存储配额处理
- **GIVEN** localStorage 接近或达到配额限制
- **WHEN** 尝试保存布局偏好
- **THEN** 捕获 QuotaExceededError 异常
- **AND** 显示用户友好错误消息
- **AND** 布局仍可正常使用，仅持久化失败

---

### Requirement: First-Visit Onboarding
首次访问或布局重大变更后 SHALL 提供用户引导，帮助用户理解新布局功能。

#### Scenario: 可调整面板提示
- **GIVEN** 用户首次访问新布局（检测 localStorage 标志）
- **WHEN** 页面加载完成
- **THEN** 显示 tooltip 或轻量级弹窗
- **AND** 提示内容："拖动面板分隔线可自定义布局"
- **AND** 提供"不再显示"选项
- **AND** 用户关闭后设置 localStorage 标志：`alpha-arena:onboarding-seen`

#### Scenario: 重置布局提示
- **GIVEN** 用户布局配置已大幅偏离默认
- **WHEN** 用户看起来迷失或寻求帮助（可选）
- **THEN** 页面某处显示"重置布局"按钮
- **AND** 按钮位置明显且易访问（如 Header 或设置菜单）

---

### Requirement: Responsive Layout Modes
布局 SHALL 根据视口大小自动切换模式，桌面启用高级布局功能，移动端简化为堆栈布局。

#### Scenario: 桌面模式激活
- **GIVEN** 视口宽度 ≥1024px
- **WHEN** 页面渲染或窗口调整大小
- **THEN** 启用可调整面板、侧边栏、或其他高级布局功能
- **AND** 分隔线可见且可交互
- **AND** 布局偏好从 localStorage 恢复

#### Scenario: 移动模式激活
- **GIVEN** 视口宽度 <1024px
- **WHEN** 页面渲染或窗口调整大小
- **THEN** 禁用可调整面板和侧边栏功能
- **AND** 使用垂直堆栈布局：Header → Ticker → Chart → Feed → Cards
- **AND** 允许页面垂直滚动
- **AND** 触摸优化交互（无拖动分隔线）

#### Scenario: 平板模式处理
- **GIVEN** 视口宽度在 768px-1023px 之间
- **WHEN** 页面渲染
- **THEN** 根据产品配置选择桌面或移动模式
- **AND** 如选择桌面模式，确保触摸友好的拖动体验
- **AND** 如选择移动模式，使用简化堆栈布局

---

### Requirement: Layout Performance Optimization
布局调整和渲染 SHALL 保持高性能，确保流畅的 60fps 体验和低内存占用。

#### Scenario: 面板调整流畅性
- **GIVEN** 用户拖动可调整面板分隔线
- **WHEN** 快速或缓慢拖动
- **THEN** 面板大小实时更新，无明显延迟
- **AND** 帧率保持 ≥60fps（使用 Chrome DevTools 验证）
- **AND** 使用 `will-change: width/height` 优化渲染
- **AND** 调整处理器防抖（100ms）避免过度重绘

#### Scenario: 数据更新期间布局稳定
- **GIVEN** 图表或交易流以 1 Hz 频率更新数据
- **WHEN** 数据更新触发重新渲染
- **THEN** 布局容器尺寸保持稳定，无抖动
- **AND** 面板内容更新不触发整体布局重排
- **AND** 使用 React.memo 和 useMemo 优化组件渲染

#### Scenario: 内存泄漏防护
- **GIVEN** 用户长时间使用应用并多次调整布局
- **WHEN** 监控浏览器内存占用
- **THEN** 内存使用稳定，无持续增长
- **AND** 事件监听器正确清理（resize、mousemove、storage）
- **AND** 定时器和 RAF 正确取消

---

## REMOVED Requirements

### Requirement: Horizontal Model Cards Layout
**原因**: 可调整面板和替代布局架构使模型卡片的固定横向单行布局不再适用。新布局允许卡片在侧边栏垂直显示、作为浮动面板、或在标签中展示，因此移除固定的横向布局要求。

**迁移**: 模型卡片组件本身保持不变，但容器布局由所选布局架构决定。在可调整面板布局中，卡片仍可能横向排列，但在侧边栏布局中则垂直堆叠。组件适应性通过 CSS 和容器查询实现。

---

## Notes

- **版本兼容性**: 布局偏好 Schema 包含版本号（`v1`），未来更新布局系统时可增量升级
- **A/B 测试**: 可通过功能标志切换不同布局选项，收集用户偏好数据
- **可访问性**: 所有可调整面板和交互元素需符合 WCAG 2.1 AA 标准（键盘导航、屏幕阅读器支持）
- **降级策略**: 如 `react-resizable-panels` 加载失败，回退到 CSS Grid 固定布局
- **性能基准**: 布局调整操作延迟 <100ms，页面初始渲染时间增加 <50ms


