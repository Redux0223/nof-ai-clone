# Optimize Rendering Performance

## Why
Chrome DevTools performance trace reveals critical rendering performance issues: 2,852ms LCP (94.7% render delay), 485ms forced reflow time, and 118 console warnings about chart dimension errors. These issues significantly degrade user experience without providing any value. Current implementation causes unnecessary re-renders and layout thrashing that can be eliminated through proper component lifecycle management and dimension tracking.

## What Changes
- Fix chart component dimension initialization to eliminate 118 console warnings
- Reduce forced reflow time from 485ms to <50ms through batched DOM reads
- Implement proper ResizeObserver for chart containers to prevent premature rendering
- Add React.memo optimization for model cards to prevent unnecessary re-renders
- Implement code splitting with dynamic imports for non-critical components
- Optimize font loading strategy using Next.js font optimization features
- Fix image aspect ratio issues for consistent rendering
- Add debouncing for chart updates to reduce computation overhead
- Disable chart animations where they don't provide UX value

## Impact
- Affected specs: NEW `performance` capability (rendering optimization)
- Affected code:
  - `components/main-chart.tsx` - Add dimension guards and memo
  - `components/model-cards.tsx` - Add React.memo with equality check
  - `components/crypto-candlestick-chart.tsx` - Fix dimension handling
  - `components/leaderboard-bar-chart.tsx` - Fix dimension handling
  - `components/model-trading-chart.tsx` - Fix dimension handling
  - `app/page.tsx` - Add dynamic imports for code splitting
  - `app/layout.tsx` - Optimize font loading configuration
  - `components/*` - Fix Next/Image aspect ratio properties
- Expected improvements:
  - LCP: 2,852ms → ~1,200ms (58% reduction)
  - Forced reflow: 485ms → ~50ms (90% reduction)
  - Console warnings: 118 → 0 (100% elimination)
  - First render: ~40% faster
- **NO layout or visual changes** - purely internal optimization










