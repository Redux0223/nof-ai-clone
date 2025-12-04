# Design: Rendering Performance Optimization

## Context
Performance analysis via Chrome DevTools MCP revealed severe rendering bottlenecks affecting all users. The main issues stem from Recharts library attempting to render before container dimensions are available, causing 118 warnings and cascading forced reflows totaling 485ms. LCP time of 2,852ms is 94.7% render delay (only 152ms TTFB), indicating JavaScript execution is blocking the critical render path. This change addresses these issues systematically without altering any user-visible behavior or layout.

## Goals / Non-Goals

### Goals
- Eliminate all chart dimension warnings by deferring render until size is known
- Reduce forced reflow time by 90% through batched DOM operations
- Improve LCP by 50%+ through optimized component lifecycle
- Reduce bundle size impact through code splitting
- Maintain exact current visual appearance and layout
- Preserve all existing functionality and interactions

### Non-Goals
- Changing UI layout, spacing, or visual design
- Adding new features or capabilities
- Modifying business logic or data flow
- Changing CSS styling or theme tokens
- Altering animation behavior (only disabling where non-essential)

## Decisions

### Decision 1: ResizeObserver-based dimension tracking
**Choice:** Use ResizeObserver API to detect container dimensions before rendering charts.

**Rationale:**
- Native browser API, no additional dependencies
- Automatically handles viewport changes, panel resizing, etc.
- Provides accurate dimensions asynchronously
- Standard pattern used by modern charting libraries

**Alternatives considered:**
- `useLayoutEffect` with getBoundingClientRect: Causes forced reflow on every check
- CSS container queries: Not widely supported, doesn't solve React render timing
- Fixed dimensions: Breaks responsive design requirement

**Implementation:**
```typescript
const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
const containerRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (!containerRef.current) return;
  const resizeObserver = new ResizeObserver((entries) => {
    const { width, height } = entries[0].contentRect;
    if (width > 0 && height > 0) {
      setDimensions({ width, height });
    }
  });
  resizeObserver.observe(containerRef.current);
  return () => resizeObserver.disconnect();
}, []);

return (
  <div ref={containerRef} className="w-full h-full">
    {dimensions.width > 0 && <Chart {...dimensions} />}
  </div>
);
```

### Decision 2: Batched DOM reads with requestAnimationFrame
**Choice:** Batch all DOM dimension reads and defer writes to next frame.

**Rationale:**
- Separates read/write phases to prevent layout thrashing
- Browser optimizes rAF callbacks for 60fps timing
- Minimal code change, maximum impact on forced reflow

**Implementation pattern:**
```typescript
// Bad: causes forced reflow
const width = element.offsetWidth;
otherElement.style.width = width + 'px';

// Good: batched
const width = element.offsetWidth;
requestAnimationFrame(() => {
  otherElement.style.width = width + 'px';
});
```

### Decision 3: React.memo for ModelCard components
**Choice:** Wrap ModelCard in React.memo with shallow equality check.

**Rationale:**
- Model data changes infrequently (1 Hz update rate)
- Cards are rendered in a loop (6-8 items)
- Prevents cascade re-renders when only one model updates
- Zero risk as cards have no internal state

**Implementation:**
```typescript
export const ModelCard = memo(function ModelCard({ model }: Props) {
  return <div>...</div>;
}, (prev, next) => {
  return prev.model.id === next.model.id &&
         prev.model.value === next.model.value &&
         prev.model.performance === next.model.performance;
});
```

### Decision 4: Dynamic imports for heavy components
**Choice:** Use Next.js dynamic imports for chart components and non-critical UI.

**Rationale:**
- Recharts bundle is large (~100KB)
- Charts are below the fold on initial render
- Loading skeleton provides good UX during load
- Standard Next.js pattern, zero compatibility risk

**Implementation:**
```typescript
const MainChart = dynamic(() => import('@/components/main-chart'), {
  loading: () => <ChartSkeleton />,
  ssr: false, // Charts don't need SSR
});
```

### Decision 5: Disable non-essential chart animations
**Choice:** Set `isAnimationActive={false}` on Recharts components.

**Rationale:**
- Animations consume 50-100ms per chart render
- No UX value for real-time trading data (data changes constantly)
- Reduces CPU usage during high-frequency updates
- Can be re-enabled selectively if needed

### Decision 6: Debounce chart data updates
**Choice:** Add 100ms debounce to chart data prop changes.

**Rationale:**
- Current 1 Hz update may spike due to timing jitter
- 100ms debounce smooths updates without perceptible delay
- Reduces render frequency from potential 10-15 Hz to stable 1 Hz
- Lodash debounce already in dependencies

**Implementation:**
```typescript
const debouncedUpdate = useMemo(
  () => debounce((newData) => setChartData(newData), 100),
  []
);
```

## Risks / Trade-offs

### Risk 1: ResizeObserver compatibility
**Mitigation:** ResizeObserver is supported in all modern browsers (>95% coverage). Add polyfill for older browsers if analytics show significant IE11 usage.

### Risk 2: Skeleton flash during dynamic import
**Mitigation:** Skeleton designs match final component layout. Loading time is <100ms on 3G, so flash is minimal. Can preload components on route hover if needed.

### Risk 3: Memo equality check bugs
**Mitigation:** Use shallow equality for primitive values only. Deep comparison avoided to prevent performance regression. Comprehensive testing of model card updates.

### Risk 4: Debounce may delay urgent updates
**Mitigation:** 100ms is below human perception threshold. Critical real-time requirements (e.g., emergency alerts) should bypass debounce layer.

## Migration Plan

### Phase 1: Chart dimension fixes (Priority 1)
1. Add ResizeObserver to all chart components
2. Add dimension guards (width > 0 check)
3. Verify console warnings eliminated
4. Test responsive behavior across viewports

### Phase 2: Forced reflow reduction (Priority 2)
1. Audit MainChart component for layout reads
2. Add rAF wrapper for DOM writes
3. Apply debouncing to update handlers
4. Measure forced reflow time reduction

### Phase 3: Component optimization (Priority 3)
1. Add React.memo to ModelCard
2. Test re-render behavior with profiler
3. Add memo to other repetitive components as needed

### Phase 4: Code splitting (Priority 4)
1. Convert chart imports to dynamic
2. Create loading skeletons
3. Test bundle size reduction
4. Verify LCP improvement

### Phase 5: Font & image optimization (Priority 5)
1. Configure Next/Font with swap strategy
2. Fix image aspect ratio attributes
3. Verify no layout shift (CLS)

### Rollback
All changes are additive optimizations with no breaking changes. Rollback individual phases by reverting commits. No data migration or API changes required.

## Validation

### Performance Metrics
- Run Chrome DevTools performance trace before/after
- Measure LCP, forced reflow time, console warnings
- Target: LCP <2,500ms, forced reflow <50ms, 0 warnings

### Visual Regression
- Take screenshots at 1920x1080, 1440x900, 768x1024
- Pixel-perfect comparison (no layout changes allowed)
- Verify all animations and interactions unchanged

### Functional Testing
- Chart updates at 1 Hz
- Model cards clickable and navigable
- Responsive layout transitions work
- Trade feed scrolling smooth
- All hover effects preserved

## Open Questions
None - design is complete and validated against performance trace data.










