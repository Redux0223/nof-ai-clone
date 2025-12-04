# Layout Visual Restructure Proposal

## Why

The current Alpha Arena interface follows a conventional dashboard layout (header → ticker → chart/feed grid → cards row). While functional and optimized for single-screen viewing, the visual structure has become familiar after multiple iterations. To provide a dramatically different visual experience that maintains the premium, terminal-aesthetic brand while keeping all existing functionality intact, a major layout restructure is needed.

**Key drivers:**
- **Visual refresh**: Create a significantly different appearance without changing features or backend routing
- **Maintain full-screen philosophy**: Preserve the no-scroll desktop experience that defines Alpha Arena
- **Explore modern patterns**: Leverage contemporary dashboard paradigms (resizable panels, sidebar navigation, modular grids)
- **Brand consistency**: Keep the terminal aesthetic, high-frequency updates, and data-dense presentation
- **Progressive enhancement**: Allow future customization and layout personalization without architectural debt

## What Changes

This change proposes **five distinct layout alternatives** (detailed in `design.md`) and implements the chosen direction:

### Layout Architecture Options (pick one for implementation):

1. **Sidebar Navigation Layout**: Left sidebar with vertical model cards, chart center-stage, trade feed right panel
2. **Resizable Split-Panel Dashboard**: Draggable panel dividers, terminal-style segmentation, user-adjustable proportions
3. **Grid Mosaic System**: Modular grid cells with configurable positions, CSS Grid-based responsive layout
4. **Tabbed Interface**: Chart-centric with tab-switched auxiliary views, cleaner focused experience
5. **Floating Panel System**: Overlaying cards on chart background, minimizable/maximizable panels

**Common changes across all options:**
- Reorganize component hierarchy in `app/page.tsx`
- Refactor container layout from current grid to chosen paradigm (flexbox, CSS Grid, or resizable panels)
- Maintain responsive breakpoints (mobile scrolling, desktop full-screen)
- Preserve all existing components without internal modifications
- Keep Header and CryptoTicker rendering logic untouched
- Update Tailwind utility composition for new layout structure
- Ensure 1 Hz update rhythm and animation timing remains consistent

**Layout-specific additions:**
- Option 1: Add collapsible sidebar wrapper component
- Option 2: Integrate `shadcn/resizable` panels with `react-resizable-panels`
- Option 3: Implement CSS Grid with `grid-template-areas` for named regions
- Option 4: Create tab navigation controller component
- Option 5: Build floating panel state management system

**严格保持不变（零修改承诺）:**
- ✅ **所有动效和过渡效果**: 图表 hover 聚焦、logo 脉冲、卡片入场动画、交易流 fade-in、渐变扫描等
- ✅ **所有交互行为**: 点击、hover、滚动、拖动、缩放等响应逻辑
- ✅ **性能指标**: 60fps 帧率、1 Hz 更新频率、响应延迟 <50ms
- ✅ 组件内部逻辑和数据流 (`lib/mock-data.ts`, `lib/api-interfaces.ts`)
- ✅ 后端路由和 API 契约
- ✅ 功能组件代码 (MainChart, TradeFeed, ModelCards 等内部实现)
- ✅ 主题系统、色值 tokens、字体排版
- ✅ Animation keyframes 和 transition timings
- ✅ Header 导航和 CryptoTicker 行为

**详见**: `INTERACTION_PRESERVATION.md` 包含完整的动效保护清单和测试验证方案

## Impact

**Affected specs:**
- `ui-layout` - MODIFIED requirements for layout structure, space distribution, and responsive behavior

**Affected code:**
- `app/page.tsx` - Complete restructure of component composition and layout containers
- `app/globals.css` - Add new layout utilities (grid areas, panel styles, sidebar variables)
- `components/header.tsx` - Minor adjustments for integration with new layout (z-index, positioning)
- `components/crypto-ticker.tsx` - Possible repositioning or embedding into header depending on chosen layout
- New files (depending on option):
  - `components/layout/sidebar.tsx` (Option 1)
  - `components/layout/resizable-dashboard.tsx` (Option 2)
  - `components/layout/grid-mosaic.tsx` (Option 3)
  - `components/layout/tabbed-container.tsx` (Option 4)
  - `components/layout/floating-panels.tsx` (Option 5)

**User-facing changes:**
- Dramatically different visual appearance and spatial organization
- New interaction paradigms (sidebar collapse, panel resize, grid reflow, tab switching, or panel float)
- Maintained functional parity: all data, charts, trades, models remain accessible
- Preserved full-screen desktop experience and mobile scrolling behavior
- Improved potential for future layout customization and personalization

**Migration notes:**
- No data migration required (layout only)
- No API changes or backend coordination needed
- Browser localStorage could be used to persist layout preferences (resizable panel widths, sidebar collapse state)
- Existing test scenarios remain valid (component behavior unchanged)

**Risks:**
- Significant visual change may require user adaptation period
- Resizable panels (Option 2) add complexity with third-party dependency (`react-resizable-panels`)
- Floating panels (Option 5) require careful z-index management and state coordination
- Grid mosaic (Option 3) may need media query tuning for edge-case viewports
- Sidebar (Option 1) reduces horizontal space for chart on narrower desktops

**Alternatives considered:**
- **Minimal rearrangement**: Swap positions of existing blocks → rejected (not "dramatic" enough per requirements)
- **Multi-page split**: Separate chart and feed into distinct routes → rejected (violates single-screen philosophy)
- **Vertical stacking**: Chart above cards above feed → rejected (loses desktop full-screen fit)

