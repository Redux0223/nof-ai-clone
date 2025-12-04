# 交互与动效保护清单

## 核心原则

**所有现有组件的内部逻辑、动画、过渡效果必须100%保持不变。布局重构仅影响容器和空间分配，不触碰任何组件内部实现。**

---

## 必须保持的动效和交互

### 1. MainChart 组件动效

#### ✅ 必须保持的功能
- [x] 图表曲线实时更新（1 Hz）无延迟
- [x] Logo 脉冲动画（每次数据更新时触发）
- [x] Hover 聚焦效果（鼠标靠近曲线时其他曲线淡化）
- [x] Hover 时曲线加粗（3.0 → 4.0 stroke width）
- [x] Logo 悬停效果（鼠标移入 logo 时高亮对应曲线）
- [x] 平滑过渡（250ms transition duration）
- [x] Zoom 功能（鼠标滚轮缩放，拖动平移）
- [x] 浮动 logo 位置动画（随曲线终点移动，0.5s cubic-bezier）
- [x] Tooltip 显示和格式化
- [x] 视图模式切换（Dollar ↔ Percent）动画
- [x] 时间范围切换（All ↔ 72H）动画
- [x] Y 轴自适应和刻度动画

#### 🔒 保护措施
```typescript
// 布局调整时不修改 MainChart 内部任何代码
// 仅通过 props 传递（如果需要），容器尺寸由父级控制
// 使用 ResizeObserver 确保图表响应容器变化
// 保持所有 CHART_CONFIG 常量不变
```

---

### 2. TradeFeed 组件动效

#### ✅ 必须保持的功能
- [x] 交易项入场动画（fade-in + slide-in-from-bottom）
- [x] Framer Motion AnimatePresence 过渡
- [x] 交易项 hover 效果（背景色变化、阴影）
- [x] 交易项延迟动画（idx * 0.05s 错位出现）
- [x] Tab 切换动画（TRADES / MODELCHAT / POSITIONS / README）
- [x] 滚动区域平滑滚动
- [x] 实时数据更新（每10秒刷新交易列表）
- [x] Model logo 旋转/缩放效果
- [x] P&L 数值颜色变化（green/red）

#### 🔒 保护措施
```typescript
// TradeFeed 组件完全独立，包裹在新布局容器中
// 不修改任何 motion.div 属性
// 不改变 AnimatePresence mode="popLayout"
// 保持所有 transition 配置
```

---

### 3. ModelCards 组件动效

#### ✅ 必须保持的功能
- [x] 卡片入场动画（fade-in + slide-in-from-bottom）
- [x] 卡片 hover 效果（scale-110, 阴影变化）
- [x] Evervault 渐变扫描动画（animate-gradient-sweep）
- [x] 数值实时更新（ScrambleNumber 组件）
- [x] 数值颜色变化（绿色上涨、红色下跌）
- [x] Logo 缩放动画（hover 时 scale-110）
- [x] 点击跳转到模型详情页
- [x] 卡片延迟动画（idx * 50ms）

#### 🔒 保护措施
```typescript
// ModelCards 接收的容器可能改变（横向 → 纵向 in sidebar）
// 但卡片本身的 hover、动画、逻辑完全不变
// 通过 CSS Grid 或 Flexbox 调整布局，不修改卡片组件代码
```

---

### 4. CryptoTicker 组件动效

#### ✅ 必须保持的功能
- [x] 横向滚动动画（无限循环）
- [x] Crypto 价格实时更新
- [x] 价格变化动画（数字跳动）
- [x] HIGHEST/LOWEST 标签动态更新
- [x] Crypto icon 显示和加载
- [x] 点击 crypto 打开 CandlestickChart 模态框
- [x] 模态框打开/关闭动画

#### 🔒 保护措施
```typescript
// CryptoTicker 可能从独立行嵌入 Header（视布局选择）
// 但滚动动画、点击交互、数据更新逻辑完全不变
// 仅调整容器高度/宽度，不修改内部实现
```

---

### 5. Header 组件动效

#### ✅ 必须保持的功能
- [x] Logo 渐变文字动画（AnimatedGradientText）
- [x] Logo hover 发光效果（blur-xl 过渡）
- [x] Logo hover 缩放（scale-105）
- [x] 导航链接 hover 效果（颜色过渡）
- [x] StackingModelsNav 下拉菜单动画
- [x] ThemeToggle 切换动画
- [x] Sticky 定位和背景模糊（backdrop-blur-sm）
- [x] 所有链接的 focus-visible 样式

#### 🔒 保护措施
```typescript
// Header 可能需要调整 z-index 以适配新布局
// 但所有内部动画、hover 效果、导航逻辑不变
// Sticky 定位保持，backdrop-blur 保持
```

---

### 6. Background Shader 动效

#### ✅ 必须保持的功能
- [x] DotScreenShader 点阵着色器动画
- [x] EtherealShadows 飘浮阴影动画
- [x] 背景分层（pointer-events-none, z-index）
- [x] 主题切换时背景动画平滑过渡

#### 🔒 保护措施
```typescript
// 背景着色器完全独立于布局，固定在 layout.tsx
// 新布局组件不影响背景层
// z-index 体系保持不变
```

---

### 7. CryptoCandlestickChart 模态框

#### ✅ 必须保持的功能
- [x] 模态框打开动画（从 Ticker 点击触发）
- [x] K 线图渲染和交互
- [x] 关闭按钮动画
- [x] 背景遮罩动画
- [x] 图表数据加载和更新

#### 🔒 保护措施
```typescript
// 模态框通过 Portal 渲染，不受布局影响
// 打开/关闭逻辑在 app/page.tsx 保持不变
// 传递的 crypto 数据和 handlers 不变
```

---

## 布局过渡动效（新增）

### 可调整面板动效
```css
/* 仅新增这些动效，不影响现有组件 */
.resize-handle {
  transition: background-color 200ms ease-in-out;
}

.resizable-panel {
  transition: width 300ms cubic-bezier(0.4, 0.0, 0.2, 1);
  will-change: width;
}
```

### 侧边栏折叠动效（如果使用 Option 1）
```css
.sidebar {
  transition: width 250ms ease-in-out;
}
```

**重要**: 这些是唯一新增的动效，且仅作用于布局容器，不触碰现有组件。

---

## 测试验证清单

### 自动化测试（可选，用于 CI）
```typescript
// 验证动画持续时间未改变
describe('Animation Preservation', () => {
  it('MainChart hover transition is 250ms', () => {
    const style = getComputedStyle(chartLine)
    expect(style.transitionDuration).toBe('250ms')
  })
  
  it('ModelCard entrance animation has correct delay', () => {
    const card = getByTestId('model-card-0')
    expect(card.style.animationDelay).toBe('0ms')
  })
  
  // ... 更多测试
})
```

### 手动测试清单

#### MainChart 交互
- [ ] 鼠标移动到曲线附近，其他曲线淡化（opacity 0.2）
- [ ] Hover 曲线加粗（stroke-width 3.0 → 4.0）
- [ ] Logo 悬停时对应曲线高亮
- [ ] Logo 脉冲动画每秒触发一次
- [ ] 滚轮缩放流畅（无卡顿）
- [ ] 拖动平移流畅
- [ ] Dollar/Percent 切换平滑过渡
- [ ] All/72H 切换无闪烁

#### TradeFeed 动画
- [ ] 新交易出现时 fade-in + slide-in
- [ ] 交易项按顺序出现（50ms 间隔）
- [ ] Hover 交易项背景变色
- [ ] Tab 切换无延迟
- [ ] 滚动平滑，无抖动

#### ModelCards 动画
- [ ] 卡片入场动画错位出现
- [ ] Hover 卡片放大（scale-110）
- [ ] Evervault 渐变扫描动画流畅
- [ ] 数值跳动动画（ScrambleNumber）正常
- [ ] 点击跳转正常

#### CryptoTicker 交互
- [ ] 横向滚动循环无缝
- [ ] 点击 crypto 打开模态框
- [ ] 模态框打开/关闭动画流畅
- [ ] 价格数字跳动动画正常

#### Header 动效
- [ ] Logo 渐变动画播放
- [ ] Logo hover 发光效果
- [ ] 导航链接 hover 颜色过渡
- [ ] Theme toggle 切换流畅

#### 背景着色器
- [ ] DotScreenShader 点阵动画运行
- [ ] EtherealShadows 阴影漂浮
- [ ] 主题切换时背景平滑过渡

---

## 性能基准

**布局调整不应降低以下性能指标：**

| 指标 | 当前值 | 最低要求 | 测试方法 |
|------|--------|----------|---------|
| 图表更新帧率 | 60fps | 60fps | Chrome DevTools Performance |
| Logo 脉冲动画帧率 | 60fps | 60fps | Performance Monitor |
| 面板拖动帧率 | 60fps | 55fps | 拖动时录制性能 |
| 页面初始渲染时间 | ~800ms | <850ms | Lighthouse |
| 交互响应延迟 | <50ms | <100ms | 点击到反馈时间 |
| 内存占用（10分钟） | ~80MB | <100MB | Memory Profiler |

---

## 回归测试策略

### Before 实施前
1. 录制当前所有动效的视频（30fps, 1080p）
2. 使用 Chrome DevTools Performance 记录关键交互
3. 截取关键帧截图（hover 状态、动画中间态）
4. 记录所有 transition/animation CSS 值

### After 实施后
1. 录制新布局所有动效的视频
2. 逐帧对比 Before/After
3. 验证 CSS transition/animation 值未变
4. 确认性能指标达标

### 发现问题时
- 立即 git revert 到安全状态
- 隔离问题组件
- 修复后重新测试
- 不允许"差不多就行"，必须100%一致

---

## 代码审查检查点

### Pull Request 必须包含
- [ ] Before/After 动效对比视频（至少5个关键交互）
- [ ] Performance Profiler 截图（证明帧率达标）
- [ ] 明确列出所有修改的文件
- [ ] 确认没有修改任何组件内部 CSS 或动画代码
- [ ] 确认所有测试通过

### 审查者必须验证
- [ ] 观看对比视频，确认动效无差异
- [ ] 检查 git diff，确认只修改了布局容器代码
- [ ] 本地运行，手动测试所有交互
- [ ] 检查 console 无新增警告或错误

---

## 应急回滚计划

如果发现任何动效或交互受影响：

1. **立即回滚**: `git revert <commit-hash>`
2. **隔离问题**: 在新分支测试单个改动
3. **修复验证**: 确保问题完全解决
4. **重新部署**: 通过完整测试流程

**底线**: 宁可不上线新布局，也不允许破坏现有动效体验。

---

## 总结

**保证承诺**:
- ✅ 所有现有动效、过渡、动画 100% 保持不变
- ✅ 所有现有交互、hover 效果、点击行为 100% 保持不变
- ✅ 性能指标不降低，帧率保持 60fps
- ✅ 仅修改布局容器和空间分配逻辑
- ✅ 通过完整测试验证后才合并

**实施原则**:
1. 组件封装 - 现有组件作为黑盒，不打开内部
2. 容器隔离 - 新布局容器不注入任何样式到子组件
3. Props 透传 - 保持所有现有 props 不变
4. 测试驱动 - 先测试，后合并
5. 视频对比 - 眼见为实，100% 一致才通过


