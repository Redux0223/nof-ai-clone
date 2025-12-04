# Layout Visual Restructure Design

## Context

Alpha Arena currently uses a conventional grid-based dashboard layout optimized for single-screen desktop viewing. The layout has been refined through multiple iterations (`update-viewport-fit-homepage`, `optimize-homepage-single-screen`) but maintains a familiar spatial structure. 

**Current Layout Structure:**
```
┌─────────────────────────────────────────────┐
│ Header (nav, logo, theme toggle)            │
├─────────────────────────────────────────────┤
│ CryptoTicker (horizontal scrolling prices)  │
├─────────────────────────────────────────────┤
│ Main Content Area                           │
│ ┌────────────────────┬──────────────────┐   │
│ │                    │                  │   │
│ │   MainChart        │   TradeFeed      │   │
│ │   (2/3 width)      │   (1/3 width)    │   │
│ │                    │   [4 tabs]       │   │
│ │                    │                  │   │
│ └────────────────────┴──────────────────┘   │
│                                             │
│ ModelCards (horizontal 8-card row)          │
└─────────────────────────────────────────────┘
```

**Constraints:**
- Must preserve full-screen fit on desktop (≥1024px), no vertical scroll
- Must maintain all existing components and data flows
- Must keep terminal aesthetic and high-frequency updates
- Must not modify backend routes or API interfaces
- Must remain responsive (mobile gets scrolling behavior)

**Stakeholders:**
- Users: Need intuitive navigation and data visibility
- Developers: Need maintainable structure without breaking existing logic
- Product: Want dramatic visual change to refresh brand perception

## Goals / Non-Goals

**Goals:**
- **Visual distinction**: Layout should look markedly different from current structure at first glance
- **Functional parity**: All data, interactions, and updates work identically
- **Modern patterns**: Adopt contemporary dashboard paradigms (resizable panels, sidebars, grids)
- **Flexibility**: Enable future customization and layout persistence
- **Performance**: Maintain 1 Hz update rate without layout thrash

**Non-Goals:**
- Not changing component internals or data fetching logic
- Not adding new features or metrics
- Not modifying backend APIs or routes
- Not requiring database changes or server coordination
- Not breaking mobile responsive behavior

## Decisions

### Decision 1: Five Layout Alternatives

**What**: Propose five distinct layout architectures, each delivering a dramatically different visual experience.

**Why**: Rather than commit to a single redesign without validation, offering multiple proven patterns allows stakeholders to choose the direction that best aligns with product vision and user needs.

**Alternatives Proposed:**

#### Option 1: Sidebar Navigation Layout

**Concept**: Vertical left sidebar for model cards, chart takes center, trade feed on right.

**Visual Structure:**
```
┌───┬─────────────────────────────────────┬────────┐
│   │ Header                              │        │
├───┼─────────────────────────────────────┼────────┤
│   │ CryptoTicker                        │        │
│ M ├─────────────────────────────────────┤  Trade │
│ o │                                     │  Feed  │
│ d │                                     │        │
│ e │        Main Chart                   │  Tabs  │
│ l │                                     │        │
│ s │                                     │        │
│   │                                     │        │
└───┴─────────────────────────────────────┴────────┘
```

**Implementation:**
- Sidebar: 200-220px fixed width, collapsible to 60px (icon-only mode)
- Model cards: Vertical stack with compact view (logo + value, expands on hover)
- Chart: Flexbox `flex-1` to fill remaining horizontal space
- Trade feed: Fixed 400-450px right panel
- Uses standard flexbox layout

**Pros:**
- Familiar pattern (VSCode, trading platforms)
- Sidebar collapse provides chart space optimization
- Vertical model list scales better for future additions
- Clear spatial hierarchy

**Cons:**
- Reduces horizontal chart space on narrower desktops
- Sidebar adds complexity (collapse state, persistence)
- Vertical model cards lose horizontal density

**Suitable for**: Users who want persistent model access and clean separation

---

#### Option 2: Resizable Split-Panel Dashboard

**Concept**: Draggable panel dividers allow user-controlled space allocation.

**Visual Structure:**
```
┌─────────────────────────────────────────────┐
│ Header                                      │
├─────────────────────────────────────────────┤
│ CryptoTicker                                │
├─────────────────────────────────────────────┤
│ Main Chart            │ Trade Feed          │
│                       │                     │
│         ←──────────→  │                     │
│                       │                     │
├───────────────────────┴─────────────────────┤
│              ↕                              │
├─────────────────────────────────────────────┤
│ Model Cards (horizontal)                    │
└─────────────────────────────────────────────┘
```

**Implementation:**
- Use `shadcn/resizable` (wraps `react-resizable-panels`)
- Horizontal divider between chart and trade feed
- Vertical divider between main area and model cards
- Panel sizes persist to localStorage
- Min/max constraints per panel

**Pros:**
- User-controlled layout personalization
- Terminal-authentic aesthetic (like tmux/screen)
- Adapts to different use cases (chart focus vs. feed focus)
- Premium feature differentiator

**Cons:**
- Third-party dependency (`react-resizable-panels`)
- Complexity in state management and persistence
- Requires user education (discoverability)
- Potential performance concern with resize handlers

**Suitable for**: Power users who want control and customization

---

#### Option 3: Grid Mosaic System

**Concept**: CSS Grid with named areas, components placed in grid cells.

**Visual Structure:**
```
┌──────────────────────┬──────────────────────┐
│ Header               │ Header               │
├──────────────────────┴──────────────────────┤
│ Ticker               │ Ticker               │
├──────────────────────┬──────────────────────┤
│                      │                      │
│  Main Chart          │   Trade Feed         │
│                      │                      │
├──────────────────────┴──────────────────────┤
│ Model Cards (8-column grid)                 │
└─────────────────────────────────────────────┘
```

Alternative Grid Layout:
```
┌──────────┬──────────┬──────────┬──────────┐
│ Header   │ Header   │ Header   │ Header   │
├──────────┴──────────┴──────────┴──────────┤
│ Chart    │ Chart    │ Feed     │ Feed     │
│ Chart    │ Chart    │ Feed     │ Feed     │
├──────────┼──────────┼──────────┼──────────┤
│ Ticker   │ Ticker   │ Models   │ Models   │
└──────────┴──────────┴──────────┴──────────┘
```

**Implementation:**
- CSS Grid with `grid-template-areas` for semantic layout
- Responsive grid adjustments via media queries
- Components assigned to named grid areas
- Easy to rearrange by changing template

**Pros:**
- Clean, declarative layout definition
- Easy to test alternative arrangements
- No third-party dependencies
- Browser-native performance
- Simple responsive rewrites

**Cons:**
- Fixed proportions (less flexible than resizable)
- Requires careful span/gap tuning
- Media query complexity for edge cases
- Less "premium" feel than resizable panels

**Suitable for**: Clean, modern aesthetic with modular flexibility

---

#### Option 4: Tabbed Interface

**Concept**: Chart always visible, tabs switch auxiliary content.

**Visual Structure:**
```
┌─────────────────────────────────────────────┐
│ Header                                      │
├─────────────────────────────────────────────┤
│ CryptoTicker                                │
├─────────────────────────────────────────────┤
│                                             │
│         Main Chart (full width)             │
│                                             │
├─────────────────────────────────────────────┤
│ [Models] [Trades] [Positions] [Market]      │
├─────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────┐ │
│ │ Tab Content (ModelCards or TradeFeed)   │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

**Implementation:**
- Chart takes 60-70% vertical space
- Bottom 30-40% is tabbed container
- Tabs: Models Overview | Trade Feed | Positions | Market Data
- Only one tab visible at a time
- Uses existing `shadcn/tabs` component

**Pros:**
- Chart gets maximum prominence
- Cleaner, less cluttered interface
- Familiar pattern (trading apps)
- No layout complexity
- Easy to add new tabs

**Cons:**
- Model cards not always visible (requires tab switch)
- Reduces information density
- May not feel "dramatic" enough
- Less simultaneous data access

**Suitable for**: Chart-first users who prefer focused views

---

#### Option 5: Floating Panel System

**Concept**: Chart as background, overlaying cards that can be minimized/maximized.

**Visual Structure:**
```
┌─────────────────────────────────────────────┐
│ Header                                      │
├─────────────────────────────────────────────┤
│ ┌─────┐                         ┌────────┐ │
│ │Tckr │  Main Chart (full)      │ Trade  │ │
│ └─────┘                         │ Feed   │ │
│                                 │ [min]  │ │
│                                 └────────┘ │
│ ┌───┬───┬───┬───┬───┬───┬───┬───┐         │
│ │ M │ M │ M │ M │ M │ M │ M │ M │ (float)│
│ └───┴───┴───┴───┴───┴───┴───┴───┘         │
└─────────────────────────────────────────────┘
```

**Implementation:**
- Chart fills entire content area
- Panels overlay with absolute positioning
- Each panel: draggable, minimizable, resizable
- Panel state stored in React context + localStorage
- Z-index orchestration for focus management

**Pros:**
- Highly dynamic and interactive
- Maximum chart visibility
- Unique, premium aesthetic
- Future-proof for dashboards

**Cons:**
- High complexity (panel management, drag/drop, state)
- Overlays may obscure chart data
- Accessibility concerns (keyboard nav)
- Potential performance issues with many panels
- Non-standard pattern may confuse users

**Suitable for**: Advanced users wanting Bloomberg-terminal-style customization

---

### Decision 2: Recommended Starting Point

**Chosen**: **Option 2 (Resizable Split-Panel Dashboard)** as the primary implementation target.

**Rationale:**
1. **Dramatic visual change**: Draggable dividers and panel paradigm fundamentally alter the layout feel
2. **User empowerment**: Personalization aligns with "premium platform" positioning
3. **Terminal aesthetic**: Panel splits evoke tmux/screen, fitting the brand
4. **Future-proof**: Resizable foundation enables progressive panel additions
5. **Proven pattern**: Common in financial terminals (Bloomberg, trading platforms)

**Fallback**: If `react-resizable-panels` integration proves problematic, **Option 3 (Grid Mosaic)** is the safe alternative (zero dependencies, clean implementation).

---

### Decision 3: Component Preservation Strategy

**What**: Keep all existing feature components unchanged; only modify `app/page.tsx` composition.

**Why**: Minimizes risk, maintains test coverage, and isolates layout changes to a single file.

**Approach:**
- `MainChart`, `TradeFeed`, `ModelCards`, `CryptoTicker`, `Header` remain untouched
- New layout components wrap existing components as children
- Props passed through without modification
- Internal state and data flows unchanged

---

### Decision 4: Responsive Breakpoint Strategy

**What**: Desktop (≥1024px) gets new layout with resizable panels; mobile (<1024px) retains vertical stacking with scroll.

**Why**: Touch devices don't benefit from resizable panels (poor drag UX), and mobile users expect scrolling.

**Implementation:**
```tsx
// Desktop: Resizable panels
<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={65}>
    <MainChart />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={35}>
    <TradeFeed />
  </ResizablePanel>
</ResizablePanelGroup>

// Mobile: Stack with scroll
<div className="flex flex-col gap-2">
  <MainChart />
  <TradeFeed />
  <ModelCards />
</div>
```

---

### Decision 5: Layout Persistence

**What**: Store panel sizes and sidebar state in `localStorage`.

**Why**: Users expect layout customization to persist across sessions.

**Schema**:
```typescript
interface LayoutPreferences {
  version: '1.0'
  chartPanelSize: number // percentage
  feedPanelSize: number
  cardsPanelSize: number
  sidebarCollapsed?: boolean // if Option 1 chosen
  timestamp: number
}
```

**Key**: `alpha-arena:layout-v1`

---

## Risks / Trade-offs

### Risk: User Adaptation

**Concern**: Dramatic layout change may confuse existing users.

**Mitigation**:
- Add tooltip on first visit: "Drag panel dividers to customize layout"
- Provide "Reset Layout" button in settings
- Keep mobile layout familiar (vertical stack)
- Document layout in README.TXT tab

### Risk: Performance Degradation

**Concern**: Resizable panels may cause layout thrash on drag or animation stutter.

**Mitigation**:
- Debounce resize handlers (100ms)
- Use `will-change: width` for panel transitions
- Profile with DevTools Performance tab
- Fall back to fixed grid if framerate drops below 30fps

### Risk: Dependency Lock-in

**Concern**: `react-resizable-panels` adds third-party dependency.

**Mitigation**:
- Library is actively maintained (Vercel-sponsored)
- Abstraction layer allows swapping implementation
- Grid fallback ready if library becomes unmaintained

### Risk: Z-index Complexity (Option 5)

**Concern**: Floating panels complicate stacking context.

**Mitigation**:
- Define z-index scale in CSS variables
- Use React Context for focus management
- Only relevant if Option 5 chosen (not recommended for v1)

---

## Migration Plan

### Phase 1: Preparation (1-2 days)
1. Create branch: `refactor/layout-visual-restructure`
2. Install dependencies: `pnpm add react-resizable-panels`
3. Add `components/layout/resizable-dashboard.tsx` wrapper
4. Define layout types and localStorage schema

### Phase 2: Desktop Implementation (3-4 days)
1. Refactor `app/page.tsx` to use ResizablePanelGroup
2. Implement horizontal split (chart | feed)
3. Add vertical split (main area | cards)
4. Wire up localStorage persistence
5. Add reset button and first-visit tooltip

### Phase 3: Responsive Refinement (1-2 days)
1. Verify mobile stacking behavior unchanged
2. Test tablet breakpoint (768px-1023px)
3. Adjust min/max panel constraints
4. Ensure animations smooth across devices

### Phase 4: Polish & Testing (2-3 days)
1. Add visual feedback for dragging
2. Tune transition timings
3. Cross-browser testing (Chrome, Firefox, Safari, Edge)
4. Accessibility audit (keyboard navigation, screen readers)
5. Performance profiling (ensure 60fps during resize)

### Phase 5: Rollout (1 day)
1. Merge PR after approval
2. Deploy to staging
3. User acceptance testing
4. Production deployment
5. Monitor analytics for layout interaction metrics

**Total estimated time**: 8-12 days

### Rollback Plan

If critical issues arise:
1. Revert PR to restore previous layout
2. Previous layout remains in git history
3. No data loss (layout is purely presentational)
4. Users lose customization preferences (acceptable for emergency)

---

## Open Questions

1. **Panel constraints**: What min/max sizes should we enforce? (e.g., chart ≥40% width, feed ≤50%)
2. **Default sizes**: Should defaults favor chart (70/30) or balanced (60/40)?
3. **Reset trigger**: Should reset be in header, context menu, or settings page?
4. **Mobile breakpoint**: Keep at 1024px or adjust to 768px for tablet optimization?
5. **Alternative layout toggle**: Should we allow users to switch between Option 2 and Option 3 via settings?
6. **CryptoTicker placement**: Keep as separate row or embed into header for space savings?
7. **Animation preferences**: Should panel resize be animated or instant?
8. **First-visit onboarding**: Tooltip only or full modal explaining resizable panels?

**Next steps**: Validate these questions with product and design teams before implementation begins.


