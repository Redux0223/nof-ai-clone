# ui-layout Spec Deltas

## ADDED Requirements

### Requirement: Resizable Main Panels
桌面端主页的图表区和交易流 SHALL 支持用户通过拖拽分隔条自由调整宽度比例，并持久化保存用户偏好。

#### Scenario: 拖拽调整面板宽度
- **GIVEN** 用户在桌面端（≥1024px）访问主页
- **WHEN** 鼠标悬停在图表区和交易流之间的分隔条
- **THEN** 光标变为双向调整图标（⟷）
- **AND** 分隔条显示视觉高亮效果
- **WHEN** 用户按住鼠标左键拖拽分隔条
- **THEN** 面板宽度实时响应鼠标位置
- **AND** 图表区和交易流内容正常渲染，无布局错乱
- **WHEN** 用户释放鼠标
- **THEN** 新的面板尺寸被保存到 localStorage
- **AND** 页面刷新后恢复到保存的尺寸

#### Scenario: 面板尺寸约束
- **GIVEN** 用户正在拖拽分隔条调整面板
- **WHEN** 尝试将图表区缩小到小于 40% 或 500px
- **THEN** 分隔条停止移动，图表区保持最小尺寸
- **AND** 图表内容仍保持可读性和完整性
- **WHEN** 尝试将交易流缩小到小于 20% 或 300px
- **THEN** 分隔条停止移动，交易流保持最小尺寸
- **AND** 交易项内容完整显示，无截断

#### Scenario: 尺寸持久化
- **GIVEN** 用户已调整面板尺寸为自定义比例（如 70% | 30%）
- **WHEN** 刷新页面或关闭后重新打开
- **THEN** 面板恢复到上次保存的 70% | 30% 比例
- **AND** 图表和交易流内容正常加载
- **GIVEN** localStorage 数据损坏或不存在
- **WHEN** 页面加载
- **THEN** 使用默认比例（65% | 35%）
- **AND** 不出现错误或白屏

#### Scenario: 移动端不受影响
- **GIVEN** 用户在移动端（<1024px）访问主页
- **WHEN** 页面渲染
- **THEN** 图表区和交易流保持原有垂直堆叠布局
- **AND** 不显示可调整分隔条
- **AND** 所有功能正常工作

### Requirement: Interactive Resize Handle
分隔条 SHALL 提供丰富的视觉反馈和交互功能，包括动画图标、实时比例显示、双击重置和操作提示。

#### Scenario: 动画图标状态切换
- **GIVEN** 用户在桌面端查看主页分隔条
- **WHEN** 处于闲置状态（无交互）
- **THEN** 分隔条中央显示握柄图标（⬌）
- **AND** 图标以中性色显示
- **WHEN** 鼠标悬停在分隔条上
- **THEN** 图标切换为双向箭头（⟷）
- **AND** 图标放大并带有脉冲动画（0.8s 循环）
- **AND** 分隔条整体高亮（opacity 从 0.5 增加到 1.0）
- **WHEN** 用户开始拖拽
- **THEN** 图标展开为复合图标（⬍⬌⬎）
- **AND** 分隔条宽度从 1px 增加到 3px
- **AND** 分隔条颜色变为主题强调色（accent color）

#### Scenario: 实时比例显示
- **GIVEN** 用户悬停或拖拽分隔条
- **WHEN** 分隔条处于激活状态
- **THEN** 在图标下方显示当前比例（如 "65% | 35%"）
- **AND** 比例文字使用 monospace 字体
- **AND** 比例数值四舍五入到整数
- **WHEN** 用户拖拽改变尺寸
- **THEN** 比例显示实时更新（节流至 100ms 间隔）
- **AND** 数字变化带有平滑过渡动画

#### Scenario: 双击重置功能
- **GIVEN** 用户已将面板调整为非默认比例（如 80% | 20%）
- **WHEN** 双击分隔条
- **THEN** 面板平滑过渡回默认比例（65% | 35%）
- **AND** 过渡动画持续 300ms，使用 ease-in-out 缓动
- **AND** 新尺寸保存到 localStorage
- **AND** 显示短暂的视觉反馈（如闪烁或微光效果）

#### Scenario: 操作提示 Tooltip
- **GIVEN** 用户首次访问或悬停在分隔条上
- **WHEN** 鼠标悬停 500ms
- **THEN** 显示 Tooltip 提示："拖动调整 | 双击重置"
- **AND** Tooltip 使用项目主题样式
- **AND** Tooltip 位置智能避让，不遮挡主要内容
- **WHEN** 用户开始拖拽或移出分隔条
- **THEN** Tooltip 淡出消失

#### Scenario: 键盘无障碍操作
- **GIVEN** 用户使用键盘导航
- **WHEN** Tab 键聚焦到分隔条
- **THEN** 分隔条显示聚焦样式（ring 高亮）
- **WHEN** 按下左右方向键
- **THEN** 面板宽度按 5% 增量调整
- **AND** 实时比例显示更新
- **AND** 新尺寸保存到 localStorage
- **WHEN** 按下 Home 键
- **THEN** 重置为默认比例（等效于双击）

### Requirement: Layout Preferences Persistence
布局偏好系统 SHALL 扩展以支持面板尺寸的存储和读取。

#### Scenario: 保存面板尺寸
- **GIVEN** 用户调整了面板尺寸
- **WHEN** 拖拽结束或双击重置
- **THEN** 新尺寸立即写入 localStorage，key 为 `layout-preferences`
- **AND** 数据格式为 `{ sidebar: {...}, panelSizes: { chart: 70, tradeFeed: 30 } }`
- **AND** 写入失败时不影响功能，仅在控制台记录警告

#### Scenario: 读取保存的尺寸
- **GIVEN** localStorage 中存在有效的面板尺寸数据
- **WHEN** 主页组件挂载
- **THEN** 从 `useLayoutPreferences` hook 读取 `panelSizes`
- **AND** 将读取的尺寸应用到 `ResizablePanel` 的 `defaultSize` 属性
- **AND** 如果数据无效（如负数、超出范围），使用默认值并记录警告

#### Scenario: 默认值处理
- **GIVEN** localStorage 中不存在面板尺寸数据或数据损坏
- **WHEN** 主页组件挂载
- **THEN** 使用默认比例：图表区 65%，交易流 35%
- **AND** 用户首次调整后写入 localStorage
- **AND** 后续访问使用保存的值

