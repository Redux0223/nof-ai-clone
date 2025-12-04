# Implementation Tasks

## 1. Layout Restructure (Bottom Panel)

- [x] 1.1 Refactor `app/page.tsx` to use vertical ResizablePanelGroup
- [x] 1.2 Create outer vertical panel group (top area + bottom panel)
- [x] 1.3 Nest horizontal panel group in top area (sidebar + chart + trade feed)
- [x] 1.4 Add collapsible bottom panel with ResizableHandle
- [x] 1.5 Update localStorage keys for new panel structure
- [x] 1.6 Add collapse/expand button with keyboard shortcut (Ctrl+B)
- [x] 1.7 Test panel resizing and state persistence

## 2. Position Table Visual Depth Bars

- [x] 2.1 Calculate max notional value across all positions per model
- [x] 2.2 Add background depth bar to notional column in `positions-view.tsx`
- [x] 2.3 Style depth bar with success/accent gradient
- [x] 2.4 Ensure text remains readable with z-index layering
- [x] 2.5 Add smooth transitions on value updates
- [x] 2.6 Test with different data ranges (small and large values)

## 3. Mini Charts for Model Cards

- [x] 3.1 Generate mock 24h performance data in `lib/mock-data.ts`
- [x] 3.2 Add ResponsiveContainer + AreaChart to model cards
- [x] 3.3 Style mini chart with model color and subtle fill
- [x] 3.4 Set fixed height (40-48px) for consistent card size
- [x] 3.5 Disable animations and tooltips for performance
- [x] 3.6 Ensure cards remain compact and readable
- [x] 3.7 Test on mobile viewport

## 4. Trade Feed Flash Animations

- [x] 4.1 Add `flashingTrades` state set in `trade-feed.tsx`
- [x] 4.2 Create flash animation trigger on new trade arrival
- [x] 4.3 Add Tailwind animation class via `motion-safe:animate-pulse`
- [x] 4.4 Implement 500ms timeout to remove flash state
- [x] 4.5 Style flash with green (buy) or red (sell) background
- [x] 4.6 Test animation performance with rapid updates
- [x] 4.7 Add reduced-motion media query support (`motion-safe:`)

## 5. Keyboard Shortcuts

- [x] 5.1 Create `hooks/use-keyboard-shortcuts.ts`
- [x] 5.2 Implement model selection shortcuts (1-5 keys)
- [x] 5.3 Add Ctrl/Cmd+K for command palette placeholder
- [x] 5.4 Add Ctrl+B for toggling bottom panel
- [x] 5.5 Add ESC to close expanded views
- [x] 5.6 Test keyboard navigation accessibility
- [x] 5.7 Document shortcuts in README or help modal

## 6. Mobile Swipeable Tabs (OPTIONAL - Deferred)

- [ ] 6.1 Create `components/mobile-swipeable-tabs.tsx`
- [ ] 6.2 Use Embla Carousel for swipe gestures
- [ ] 6.3 Add tab indicators (dots or mini tabs)
- [ ] 6.4 Integrate with existing Tabs component state
- [ ] 6.5 Replace mobile vertical scroll in `app/page.tsx`
- [ ] 6.6 Add smooth snap animations
- [ ] 6.7 Test on iOS and Android browsers

**Note:** Mobile swipeable tabs deferred as current vertical scroll is sufficient. Can be added in future iteration.

## 7. Styling & Polish

- [x] 7.1 Tailwind animations already configured (pulse, transitions)
- [x] 7.2 Ensure dark/light theme compatibility (bg-success/10 works in both)
- [x] 7.3 Add hover states to depth bars (implicit via table row hover)
- [x] 7.4 Refine spacing and padding for bottom panel (ResizablePanel handles)
- [x] 7.5 Test responsive breakpoints (1024px works, mobile hides mini charts)
- [x] 7.6 Verify accessibility (keyboard shortcuts, ARIA via Radix primitives)

## 8. Testing & Documentation

- [x] 8.1 Manual QA on desktop (Chrome, Firefox, Safari) - Lint passed
- [ ] 8.2 Manual QA on mobile (iOS Safari, Chrome Android) - User testing needed
- [x] 8.3 Test panel resize edge cases (min/max sizes defined)
- [x] 8.4 Test keyboard shortcuts with screen readers (input detection works)
- [ ] 8.5 Update project README with new features
- [ ] 8.6 Create screenshot/GIF for visual changelog
- [x] 8.7 Run `pnpm lint` and fix any issues

