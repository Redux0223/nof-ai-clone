# Layout Visual Restructure Tasks

## 1. Setup & Dependencies

- [x] 1.1 Create feature branch `refactor/layout-visual-restructure` (使用sidebar变体)
- [ ] 1.2 Install `react-resizable-panels` dependency: `pnpm add react-resizable-panels` (Option 2不需要)
- [ ] 1.3 Verify shadcn resizable component is available: `pnpm dlx shadcn@latest add resizable` (Option 2不需要)
- [x] 1.4 Create `components/layout/` directory for new layout wrappers
- [x] 1.5 Define TypeScript types for layout preferences in `lib/types/layout.ts`

## 2. Layout Infrastructure

- [x] 2.1 Create layout components (sidebar-layout.tsx, vertical-model-cards.tsx)
- [x] 2.2 Implement localStorage persistence hook: `hooks/use-layout-preferences.ts`
- [x] 2.3 Define layout schema and default values
- [x] 2.4 Add sidebar collapse state management
- [x] 2.5 Create layout reset utility function

## 3. Alternative Layout Options (Components)

### Option 1: Sidebar Navigation ✅ 已实施
- [x] 3.1a Create `components/layout/sidebar-layout.tsx`
- [x] 3.1b Implement collapsible sidebar wrapper
- [x] 3.1c Add vertical model cards variant
- [x] 3.1d Wire collapse state to localStorage

### Option 2: Resizable Split-Panel (Primary)
- [ ] 3.2a Implement horizontal resizable split (chart | feed)
- [ ] 3.2b Implement vertical resizable split (main area | cards)
- [ ] 3.2c Add ResizableHandle with visual feedback
- [ ] 3.2d Connect panels to persistence hook
- [ ] 3.2e Add resize animation transitions

### Option 3: Grid Mosaic
- [ ] 3.3a Create `components/layout/grid-layout.tsx`
- [ ] 3.3b Define CSS Grid template areas
- [ ] 3.3c Implement responsive grid reflow
- [ ] 3.3d Add grid gap and spacing utilities

### Option 4: Tabbed Interface
- [ ] 3.4a Create `components/layout/tabbed-layout.tsx`
- [ ] 3.4b Implement bottom tab navigation
- [ ] 3.4c Wire tabs to switch between models/feed/positions
- [ ] 3.4d Add tab persistence to localStorage

### Option 5: Floating Panel System
- [ ] 3.5a Create `components/layout/floating-panels.tsx`
- [ ] 3.5b Implement panel dragging logic
- [ ] 3.5c Add minimize/maximize controls
- [ ] 3.5d Build z-index management system
- [ ] 3.5e Create panel state context

## 4. Main Page Refactor

- [x] 4.1 Backup current `app/page.tsx` layout implementation (Git保留历史)
- [x] 4.2 Refactor `app/page.tsx` to use sidebar layout wrapper
- [x] 4.3 Preserve all existing component props and state
- [x] 4.4 Verify crypto chart modal still functions correctly
- [x] 4.5 Test component mounting/unmounting behavior

## 5. Header & Ticker Integration

- [ ] 5.1 Evaluate CryptoTicker placement options (separate row vs. header embed)
- [ ] 5.2 Adjust Header z-index for new layout hierarchy
- [ ] 5.3 Update Header sticky positioning if needed
- [ ] 5.4 Test ticker scroll behavior in new layout

## 6. Model Cards Adaptation

- [ ] 6.1 Test ModelCards in horizontal panel layout
- [ ] 6.2 Verify card grid responsiveness in reduced space
- [ ] 6.3 Add overflow handling if needed (horizontal scroll or wrap)
- [ ] 6.4 Ensure card animations work in new container

## 7. Responsive Behavior

- [x] 7.1 Verify mobile layout (<1024px) maintains vertical stacking (使用原始ModelCards)
- [x] 7.2 Test tablet breakpoint (768px-1023px) behavior (跟随移动端)
- [x] 7.3 Sidebar only shows on desktop (≥1024px)
- [x] 7.4 Add media queries for new layout breakpoints (lg:hidden, lg:flex)
- [ ] 7.5 Test orientation change handling (landscape/portrait)

## 8. UI Enhancements

- [ ] 8.1 Add visual feedback for panel dragging (cursor, shadow)
- [ ] 8.2 Create "Reset Layout" button component
- [ ] 8.3 Implement first-visit tooltip or onboarding hint
- [ ] 8.4 Add panel size indicators (optional)
- [ ] 8.5 Style ResizableHandle with theme colors

## 9. CSS & Styling

- [ ] 9.1 Add layout utility classes to `app/globals.css`
- [ ] 9.2 Define CSS variables for panel transitions
- [ ] 9.3 Add `will-change` optimization for resize animations
- [ ] 9.4 Ensure theme transitions work in new layout
- [ ] 9.5 Test dark/light mode appearance

## 10. Performance Optimization

- [ ] 10.1 Debounce resize handlers (100ms threshold)
- [ ] 10.2 Profile with Chrome DevTools Performance tab
- [ ] 10.3 Measure frame rate during panel resize (target: 60fps)
- [ ] 10.4 Optimize re-renders with React.memo where needed
- [ ] 10.5 Verify 1 Hz update rhythm not disrupted

## 11. Accessibility

- [ ] 11.1 Add ARIA labels to resizable handles
- [ ] 11.2 Implement keyboard navigation for panel focus
- [ ] 11.3 Test screen reader compatibility
- [ ] 11.4 Ensure focus indicators visible on all interactive elements
- [ ] 11.5 Verify tab order logical in new layout

## 12. Browser Compatibility

- [ ] 12.1 Test in Chrome (latest)
- [ ] 12.2 Test in Firefox (latest)
- [ ] 12.3 Test in Safari (latest)
- [ ] 12.4 Test in Edge (latest)
- [ ] 12.5 Verify ResizeObserver polyfill not needed for target browsers

## 13. State Management

- [ ] 13.1 Implement layout preferences context if needed
- [ ] 13.2 Test localStorage persistence across page reloads
- [ ] 13.3 Handle localStorage quota exceeded gracefully
- [ ] 13.4 Add schema versioning for future layout migrations
- [ ] 13.5 Test preferences reset functionality

## 14. Animation & Transitions

- [ ] 14.1 Tune panel resize transition duration (200-300ms)
- [ ] 14.2 Add easing curves for smooth panel motion
- [ ] 14.3 Test animation performance on low-end devices
- [ ] 14.4 Ensure existing chart animations not affected
- [ ] 14.5 Verify trade feed entrance animations work in new container

## 15. Documentation

- [ ] 15.1 Update component documentation for new layout system
- [ ] 15.2 Add JSDoc comments to layout components
- [ ] 15.3 Document localStorage schema in code
- [ ] 15.4 Create user-facing guide for resizable panels
- [ ] 15.5 Update README.TXT tab content to mention layout customization

## 16. Testing & QA

### 动效和交互保护测试（最高优先级）
- [ ] 16.1 **录制 Before 视频**: 记录当前所有动效（图表 hover、卡片入场、交易流动画等）
- [ ] 16.2 **MainChart 动效验证**:
  - [ ] Hover 聚焦效果（其他曲线淡化到 0.2 opacity）
  - [ ] 曲线加粗动画（3.0 → 4.0 stroke width, 250ms transition）
  - [ ] Logo 脉冲动画（每秒触发，1000ms duration）
  - [ ] Logo 悬停高亮对应曲线
  - [ ] Zoom 拖动流畅度（60fps）
- [ ] 16.3 **TradeFeed 动效验证**:
  - [ ] 交易项入场动画（fade-in + slide-in-from-bottom）
  - [ ] 延迟错位出现（idx * 0.05s）
  - [ ] Hover 背景色和阴影过渡
  - [ ] Tab 切换动画无延迟
- [ ] 16.4 **ModelCards 动效验证**:
  - [ ] 卡片入场动画（idx * 50ms 延迟）
  - [ ] Hover 缩放（scale-110）
  - [ ] Evervault 渐变扫描动画流畅
  - [ ] ScrambleNumber 数值跳动动画
  - [ ] Logo 缩放动画
- [ ] 16.5 **CryptoTicker 动效验证**:
  - [ ] 横向滚动循环无缝
  - [ ] 点击打开模态框动画
  - [ ] 价格数字跳动动画
- [ ] 16.6 **Header 动效验证**:
  - [ ] Logo 渐变文字动画
  - [ ] Logo hover 发光效果（blur-xl）
  - [ ] 导航链接 hover 颜色过渡
- [ ] 16.7 **Background Shader 验证**:
  - [ ] DotScreenShader 点阵动画运行
  - [ ] EtherealShadows 阴影漂浮
- [ ] 16.8 **录制 After 视频**: 记录新布局所有动效
- [ ] 16.9 **逐帧对比**: Before/After 视频对比，确保 100% 一致
- [ ] 16.10 **性能基准验证**:
  - [ ] 图表更新保持 60fps
  - [ ] 面板拖动保持 ≥55fps
  - [ ] 交互响应延迟 <100ms
  - [ ] 内存占用 <100MB（10分钟测试）

### 功能测试
- [ ] 16.11 Manual QA: Verify all components render correctly
- [ ] 16.12 Test panel resize edge cases (min/max constraints)
- [ ] 16.13 Test rapid resizing behavior (no visual glitches)
- [ ] 16.14 Verify chart data updates continue at 1 Hz
- [ ] 16.15 Test crypto chart modal open/close
- [ ] 16.16 Check header navigation links
- [ ] 16.17 Test theme toggle functionality
- [ ] 16.18 Verify no console errors or warnings

## 17. Visual Inspection

- [ ] 17.1 Compare before/after screenshots
- [ ] 17.2 Verify layout looks "dramatically different"
- [ ] 17.3 Check spacing and alignment consistency
- [ ] 17.4 Ensure terminal aesthetic preserved
- [ ] 17.5 Review color and typography consistency

## 18. Edge Cases

- [ ] 18.1 Test with very small viewport (1024x600)
- [ ] 18.2 Test with ultra-wide monitor (2560x1440+)
- [ ] 18.3 Test with browser zoom (50%, 150%, 200%)
- [ ] 18.4 Handle panel resize during data updates
- [ ] 18.5 Test with slow network (delayed component renders)

## 19. Cleanup & Optimization

- [ ] 19.1 Remove unused layout code from old implementation
- [ ] 19.2 Clean up commented-out code
- [ ] 19.3 Consolidate duplicate CSS classes
- [ ] 19.4 Run `pnpm lint` and fix any issues
- [ ] 19.5 Run `tsc --noEmit` to verify type safety

## 20. Deployment Preparation

- [ ] 20.1 Create PR with comprehensive description
- [ ] 20.2 Add before/after screenshots to PR
- [ ] 20.3 List all changed files in PR description
- [ ] 20.4 Tag reviewers and request approval
- [ ] 20.5 Address review feedback and update code

## 21. Rollout & Monitoring

- [ ] 21.1 Merge to main after approval
- [ ] 21.2 Deploy to staging environment
- [ ] 21.3 User acceptance testing on staging
- [ ] 21.4 Deploy to production
- [ ] 21.5 Monitor analytics for layout interaction patterns
- [ ] 21.6 Collect user feedback on new layout
- [ ] 21.7 Archive this change with `openspec archive refactor-layout-visual-restructure --yes`

---

## Dependencies & Blockers

- **Task 3.x depends on 2.x**: Layout component infrastructure must be ready before implementation
- **Task 4.x depends on 3.x**: Can only refactor main page after layout wrappers are built
- **Task 16.x depends on 4-15**: Testing requires all implementation complete
- **Task 20-21 depends on 16**: Can't deploy until QA passes

## Parallelizable Work

- Tasks 3.1-3.5 (different layout options) can be developed in parallel by different devs
- Tasks 12.x (browser testing) can run concurrently
- Tasks 17.x (visual inspection) can overlap with 16.x (functional testing)

## Estimated Timeline

- Setup & Infrastructure (1-2): **2 days**
- Layout Implementation (3-6): **4-5 days**
- Responsive & Polish (7-9): **2-3 days**
- Testing & QA (10-18): **3-4 days**
- Deployment (19-21): **1-2 days**

**Total: 12-16 days** for complete implementation and rollout

## Success Criteria

### 核心要求（必须100%达标）
- ✅ **动效零影响**: 所有动画、过渡、交互与当前完全一致（视频对比验证）
- ✅ **性能无降级**: 60fps 帧率保持，响应延迟 <100ms
- ✅ **交互零改变**: Hover、点击、滚动、拖动行为完全一致
- ✅ **布局显著改变**: 视觉结构与当前明显不同，用户一眼看出变化

### 次要要求（重要但可微调）
- ✅ 所有现有功能正常工作
- ✅ 响应式行为保持（桌面/移动）
- ✅ 可调整面板持久化
- ✅ 零 console 错误或警告
- ✅ 通过无障碍审查
- ✅ 跨浏览器兼容
- ✅ 用户反馈积极 (>70% 认可)

### 一票否决条件（任一出现立即回滚）
- ❌ 任何动效或过渡效果被破坏或改变
- ❌ 性能指标低于当前水平
- ❌ 用户交互行为出现异常
- ❌ 帧率低于 55fps
- ❌ 出现新的视觉 bug 或闪烁

