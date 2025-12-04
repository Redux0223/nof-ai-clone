# Layout Visual Restructure - 完整实施方案

## 📋 提案概览

**变更 ID**: `refactor-layout-visual-restructure`  
**类型**: 布局架构重构（Architecture Change）  
**状态**: ✅ 已验证通过 `openspec validate --strict`  
**预计工期**: 12-16 天

---

## 🎯 核心目标

在**不改变任何现有功能、动效、交互**的前提下，对 Alpha Arena 首页布局进行**大幅视觉重排**，提供显著不同的视觉体验，同时保持全屏无滚动的终端美学。

### 设计原则

✅ **视觉焕然一新** - 布局结构与当前明显不同，用户一眼看出变化  
✅ **功能完全一致** - 所有数据、交互、路由保持不变  
✅ **动效零影响** - 所有动画、过渡、hover 效果 100% 保持  
✅ **性能无降级** - 60fps 帧率、1 Hz 更新、响应 <100ms  
✅ **渐进增强** - 为未来布局定制和个性化打下基础

---

## 📂 文档结构

```
openspec/changes/refactor-layout-visual-restructure/
├── README.md                          # 本文档 - 总览和快速开始
├── proposal.md                        # 提案文档 - 为什么、改什么、影响
├── design.md                          # 设计决策 - 5种布局方案详细对比
├── tasks.md                           # 实施任务 - 21个阶段，100+条任务清单
├── INTERACTION_PRESERVATION.md        # 动效保护清单 - 测试验证方案
└── specs/
    └── ui-layout/
        └── spec.md                    # 规格增量 - ADDED/MODIFIED/REMOVED 需求
```

---

## 🎨 五种布局方案（择一实施）

### 🏆 推荐方案：Option 2 - 可调整分割面板

**核心特性**:
- 用户可拖动面板分隔线自定义布局
- 水平分割：图表 ↔ 交易流
- 垂直分割：主内容区 ↔ 模型卡片
- 布局偏好持久化到 localStorage
- 终端美学（类似 tmux/screen）

**技术栈**:
- `shadcn/resizable` + `react-resizable-panels`
- Flexbox + ResizeObserver
- localStorage 持久化

**视觉示意**:
```
┌─────────────────────────────────────────┐
│ Header                                  │
├─────────────────────────────────────────┤
│ CryptoTicker                            │
├─────────────────────────────────────────┤
│ Main Chart         │ Trade Feed         │
│                    │                    │
│      ←──────→      │                    │
│                    │                    │
├────────────────────┴────────────────────┤
│            ↕                            │
├─────────────────────────────────────────┤
│ Model Cards (horizontal)                │
└─────────────────────────────────────────┘
```

---

### 备选方案

#### Option 1: 侧边栏导航
- 左侧垂直侧边栏（200-220px，可折叠至 60px）
- 模型卡片垂直堆栈
- 适合：需要持久访问模型列表的用户

#### Option 3: CSS Grid 镶嵌
- 使用 `grid-template-areas` 命名区域
- 零依赖，纯 CSS Grid 实现
- 适合：希望简单维护的团队

#### Option 4: 标签界面
- 图表占上方 60-70%
- 底部标签切换辅助内容
- 适合：图表为中心的用户

#### Option 5: 浮动面板系统
- 图表作为背景，面板可拖动/最小化
- Bloomberg Terminal 风格
- 适合：高级用户定制化需求

**详细对比见**: `design.md`

---

## 🛡️ 动效和交互保护（核心承诺）

### 必须 100% 保持的功能

#### MainChart 图表
- ✅ Hover 聚焦效果（其他曲线淡化至 0.2 opacity）
- ✅ 曲线加粗动画（3.0 → 4.0 stroke width, 250ms）
- ✅ Logo 脉冲动画（每秒触发，1000ms duration）
- ✅ Logo 悬停高亮对应曲线
- ✅ Zoom 拖动流畅度（60fps）

#### TradeFeed 交易流
- ✅ 交易项入场动画（fade-in + slide-in-from-bottom）
- ✅ 延迟错位出现（idx * 0.05s）
- ✅ Hover 背景色和阴影过渡
- ✅ Tab 切换动画

#### ModelCards 模型卡片
- ✅ 卡片入场动画（idx * 50ms 延迟）
- ✅ Hover 缩放（scale-110）
- ✅ Evervault 渐变扫描动画
- ✅ ScrambleNumber 数值跳动
- ✅ Logo 缩放动画

#### CryptoTicker 行情栏
- ✅ 横向滚动循环无缝
- ✅ 点击打开模态框动画
- ✅ 价格数字跳动动画

#### Header 头部
- ✅ Logo 渐变文字动画
- ✅ Logo hover 发光效果（blur-xl）
- ✅ 导航链接 hover 颜色过渡

#### Background Shader 背景
- ✅ DotScreenShader 点阵动画
- ✅ EtherealShadows 阴影漂浮

### 测试验证方案

1. **录制 Before 视频** - 记录当前所有动效
2. **实施布局重构** - 仅修改容器和布局逻辑
3. **录制 After 视频** - 记录新布局所有动效
4. **逐帧对比** - 确保 100% 一致
5. **性能基准测试** - 验证 60fps 和响应时间

**详细清单见**: `INTERACTION_PRESERVATION.md`

---

## 🚀 实施流程

### 阶段 1: 准备工作（1-2 天）
- 创建分支 `refactor/layout-visual-restructure`
- 安装依赖 `react-resizable-panels`
- 定义 TypeScript 类型和 localStorage Schema
- 创建布局容器组件

### 阶段 2: 布局实现（4-5 天）
- 实施可调整面板系统
- 重构 `app/page.tsx` 组件组合
- 集成 Header 和 Ticker
- 适配 ModelCards 容器

### 阶段 3: 响应式和动效（2-3 天）
- 移动端堆栈布局验证
- 触摸设备禁用拖动
- 过渡动画调优
- 主题切换测试

### 阶段 4: 测试和 QA（3-4 天）
- **动效保护测试**（最高优先级）
- 性能基准测试（60fps 验证）
- 跨浏览器兼容性
- 无障碍审查
- 视频对比验证

### 阶段 5: 部署上线（1-2 天）
- 代码审查和批准
- Staging 环境部署
- 用户验收测试
- 生产部署
- 监控和反馈收集

**详细任务见**: `tasks.md`（100+ 条可追踪任务）

---

## 📊 性能基准

| 指标 | 当前值 | 最低要求 | 测试方法 |
|------|--------|----------|---------|
| 图表更新帧率 | 60fps | 60fps | Chrome DevTools Performance |
| 面板拖动帧率 | - | 55fps | 拖动时性能录制 |
| 页面初始渲染 | ~800ms | <850ms | Lighthouse |
| 交互响应延迟 | <50ms | <100ms | 点击到反馈时间 |
| 内存占用（10分钟） | ~80MB | <100MB | Memory Profiler |

---

## ✅ 成功标准

### 核心要求（必须 100% 达标）
- ✅ 动效零影响 - 视频对比验证 100% 一致
- ✅ 性能无降级 - 60fps 保持
- ✅ 交互零改变 - 行为完全一致
- ✅ 布局显著改变 - 视觉结构明显不同

### 一票否决条件（任一出现立即回滚）
- ❌ 任何动效或过渡效果被破坏
- ❌ 性能指标低于当前水平
- ❌ 用户交互行为出现异常
- ❌ 帧率低于 55fps
- ❌ 出现新的视觉 bug

---

## 🔍 代码变更范围

### 主要修改文件
- `app/page.tsx` - 布局组合重构（主要修改）
- `app/globals.css` - 新增布局工具类
- 新建: `components/layout/resizable-dashboard.tsx`
- 新建: `hooks/use-layout-preferences.ts`
- 新建: `lib/types/layout.ts`

### 零修改文件（黑盒保护）
- ✅ `components/main-chart.tsx` - 图表逻辑和动效
- ✅ `components/trade-feed.tsx` - 交易流动画
- ✅ `components/model-cards.tsx` - 卡片动效
- ✅ `components/crypto-ticker.tsx` - 行情栏滚动
- ✅ `components/header.tsx` - 头部动画
- ✅ `lib/mock-data.ts` - 数据生成逻辑
- ✅ `lib/api-interfaces.ts` - API 契约

---

## 🎓 使用 MCP 工具

本提案创建过程中使用了以下 MCP 工具：

1. **shadcn MCP** - 探索 resizable 和 sidebar 组件
2. **Chrome DevTools MCP** - 截图当前布局，分析结构
3. **Firecrawl MCP** - 搜索现代 dashboard 布局案例

实施时可继续使用这些工具辅助开发和测试。

---

## 📝 后续步骤

### 当前阶段：等待批准

1. **审阅提案文档** - 阅读 `proposal.md`, `design.md`, `tasks.md`
2. **选择布局方案** - 从 5 个选项中确定实施方向
3. **批准开工** - 确认需求和约束后开始开发
4. **持续跟踪** - 使用 `tasks.md` 追踪进度

### 批准后立即行动

```bash
# 创建分支
git checkout -b refactor/layout-visual-restructure

# 安装依赖（如选择 Option 2）
pnpm add react-resizable-panels

# 添加 shadcn 组件
pnpm dlx shadcn@latest add resizable

# 开始实施 tasks.md 任务 1.1-1.5
```

---

## 🤝 联系和支持

- **提案作者**: AI Assistant (Cursor + Claude Sonnet 4.5)
- **OpenSpec 验证**: ✅ Passed `openspec validate --strict`
- **审阅者**: Awaiting human review
- **问题反馈**: 在实施过程中发现任何问题，请立即更新 `tasks.md` 并标记

---

## 🔖 快速链接

- [详细提案 (proposal.md)](./proposal.md) - 为什么、改什么、影响范围
- [设计决策 (design.md)](./design.md) - 5 种布局方案详细对比
- [实施任务 (tasks.md)](./tasks.md) - 100+ 条可追踪任务清单
- [动效保护 (INTERACTION_PRESERVATION.md)](./INTERACTION_PRESERVATION.md) - 测试验证方案
- [规格增量 (specs/ui-layout/spec.md)](./specs/ui-layout/spec.md) - OpenSpec 需求变更

---

**准备好了吗？让我们开始打造一个全新的 Alpha Arena 布局体验！** 🚀

