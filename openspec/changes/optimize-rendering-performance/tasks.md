# Implementation Tasks

## 1. Chart Dimension Fixes (Priority 1 - Eliminates 118 warnings)
- [ ] 1.1 Add ResizeObserver hook to `components/main-chart.tsx`
  - Create dimension state and containerRef
  - Implement ResizeObserver with cleanup
  - Add dimension guard (width > 0 && height > 0)
- [ ] 1.2 Apply same pattern to `components/crypto-candlestick-chart.tsx`
- [ ] 1.3 Apply same pattern to `components/leaderboard-bar-chart.tsx`
- [ ] 1.4 Apply same pattern to `components/model-trading-chart.tsx`
- [ ] 1.5 Verify console is clean (0 warnings)
- [ ] 1.6 Test responsive behavior (resize window, check all charts)

## 2. Forced Reflow Reduction (Priority 2 - Saves ~400ms)
- [ ] 2.1 Audit `components/main-chart.tsx` for DOM reads (search for offsetWidth, offsetHeight, getBoundingClientRect)
- [ ] 2.2 Batch DOM reads before writes using temp variables
- [ ] 2.3 Wrap DOM writes in requestAnimationFrame
- [ ] 2.4 Add debounce (100ms) to chart data updates using lodash
- [ ] 2.5 Run Chrome DevTools performance trace to measure improvement
- [ ] 2.6 Verify forced reflow time reduced to <50ms

## 3. Component Optimization (Priority 3 - Reduces re-renders)
- [ ] 3.1 Wrap ModelCard in React.memo in `components/model-cards.tsx`
- [ ] 3.2 Add custom equality function checking id, value, performance
- [ ] 3.3 Use React DevTools Profiler to verify re-render reduction
- [ ] 3.4 Apply React.memo to TradeFeedItem if profiler shows excessive renders
- [ ] 3.5 Verify all model card interactions still work (hover, click, navigation)

## 4. Code Splitting (Priority 4 - Improves LCP)
- [ ] 4.1 Convert MainChart import to dynamic in `app/page.tsx`
- [ ] 4.2 Create ChartSkeleton component matching chart layout
- [ ] 4.3 Set ssr:false for chart dynamic import
- [ ] 4.4 Convert TradeFeed to dynamic import with loading skeleton
- [ ] 4.5 Convert ModelCards to dynamic import with loading skeleton
- [ ] 4.6 Run `pnpm build` and verify bundle sizes reduced
- [ ] 4.7 Test loading behavior on simulated 3G network

## 5. Chart Animation Optimization (Priority 5)
- [ ] 5.1 Add `isAnimationActive={false}` to all Recharts components
- [ ] 5.2 Remove `dot={true}` for Line charts with >50 data points
- [ ] 5.3 Test that charts still update smoothly without animation
- [ ] 5.4 Verify visual appearance matches current design

## 6. Font & Image Optimization (Priority 6)
- [ ] 6.1 Add `display: 'swap'` to all font declarations in `app/layout.tsx`
- [ ] 6.2 Add `preload: true` for critical fonts (Space Grotesk)
- [ ] 6.3 Limit loaded font weights to only those used (400, 500, 700)
- [ ] 6.4 Find all Next/Image components with aspect ratio warnings
- [ ] 6.5 Add `style={{ width: 'auto', height: '..px' }}` to fix ratios
- [ ] 6.6 Verify no CLS (Cumulative Layout Shift) introduced

## 7. Performance Validation
- [ ] 7.1 Run Chrome DevTools performance trace on optimized build
- [ ] 7.2 Verify LCP < 2,500ms (target ~1,200ms)
- [ ] 7.3 Verify forced reflow < 50ms
- [ ] 7.4 Verify 0 console warnings
- [ ] 7.5 Take before/after screenshots at 1920x1080, 1440x900
- [ ] 7.6 Pixel-diff comparison to ensure no visual changes
- [ ] 7.7 Test all interactive features (hover, click, scroll, resize)

## 8. Documentation
- [ ] 8.1 Update performance baseline in markdown/PERFORMANCE_TEST_GUIDE.md
- [ ] 8.2 Document ResizeObserver pattern for future chart components
- [ ] 8.3 Add performance monitoring recommendations
- [ ] 8.4 Update README with optimization achievements

## Notes
- Each task should be verified independently before proceeding
- Run `pnpm lint` after each section
- Take performance measurements at tasks 2.5, 4.7, and 7.1
- If any task causes visual regression, rollback and reassess
- All changes must preserve current layout and interactions exactly










