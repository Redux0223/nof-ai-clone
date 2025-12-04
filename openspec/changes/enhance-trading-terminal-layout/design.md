# Design: Enhanced Trading Terminal Layout

## Context

The current dashboard uses a horizontal split layout (Chart | Trade Feed) with model cards displayed inline. After analyzing professional trading platforms like Hyperliquid, we identified several UX patterns that improve information density and situational awareness:

1. **Bottom positions panel** - Industry standard for showing account state separate from decision-making tools
2. **Visual depth indicators** - Order book-style visualization helps users quickly assess allocation
3. **Mini charts** - Sparklines provide trend context without expanding details
4. **Immediate feedback** - Flash animations draw attention to state changes
5. **Mobile optimization** - Swipeable tabs are more intuitive than scrolling on touch devices

Stakeholders: Quant researchers, AI practitioners, and LPs who need real-time trading oversight.

## Goals / Non-Goals

### Goals
- Maintain sidebar model cards (existing navigation pattern)
- Add professional three-section layout (sidebar | main | bottom panel)
- Improve information density without cluttering the interface
- Support keyboard-first workflows for power users
- Optimize mobile UX with gesture-based navigation

### Non-Goals
- Not adding real trading functionality (still mock data)
- Not replacing the chart library (continue using Recharts)
- Not implementing full command palette (only scaffold Ctrl+K)
- Not supporting tablet-specific layouts (rely on breakpoints)

## Decisions

### 1. Layout Architecture

**Decision:** Use nested ResizablePanelGroup (vertical outer, horizontal inner)

```
┌─────────────────────────────────────────────────┐
│ Header + Crypto Ticker                          │
├──────┬────────────────────┬────────────────────┤
│ Side │ Main Chart         │ Trade Feed         │
│ bar  │                    │                    │
│      │                    │                    │
├──────┴────────────────────┴────────────────────┤
│ Positions Panel (collapsible, 30% default)     │
│ [Model tabs] [Table with depth bars]           │
└─────────────────────────────────────────────────┘
```

**Rationale:**
- Vertical split feels more natural for "market data above, account below"
- Collapsible panel saves space when user only wants chart focus
- Matches mental model of professional trading platforms

**Alternatives considered:**
- Grid layout (4 quadrants) - Too complex, harder to resize
- Keep horizontal with tabs for positions - Loses spatial separation

### 2. Depth Bar Visualization

**Decision:** Use absolute-positioned background div with dynamic width percentage

```tsx
<td className="relative">
  <div 
    className="absolute inset-0 bg-success/10"
    style={{ width: `${(value / max) * 100}%` }}
  />
  <span className="relative z-10">{value}</span>
</td>
```

**Rationale:**
- Simple to implement and performant
- Works with existing table structure
- No layout shift as values update

**Trade-offs:**
- Slight z-index complexity (mitigated with relative positioning)
- Needs max value calculation (cached per render cycle)

### 3. Mini Chart Implementation

**Decision:** Use Recharts AreaChart with minimal config, fixed 40px height

**Rationale:**
- Already using Recharts for main chart (no new dependency)
- AreaChart provides clean sparkline aesthetic
- Fixed height maintains card layout consistency

**Alternatives considered:**
- Canvas-based library (e.g., Chart.js) - Overkill for simple sparklines
- Pure SVG paths - More control but reinventing the wheel

**Performance consideration:**
- Disable animations (`isAnimationActive={false}`)
- Reuse ResponsiveContainer with fixed dimensions
- Generate mock data once, not per card render

### 4. Flash Animation Pattern

**Decision:** State-based animation with Set + setTimeout cleanup

```tsx
const [flashingTrades, setFlashingTrades] = useState<Set<string>>(new Set())

// On new trade
setFlashingTrades(prev => new Set(prev).add(trade.id))
setTimeout(() => {
  setFlashingTrades(prev => {
    const next = new Set(prev)
    next.delete(trade.id)
    return next
  })
}, 500)
```

**Rationale:**
- Explicit state management avoids CSS-only timing issues
- Set structure allows multiple simultaneous flashes
- 500ms duration balances noticeability with subtlety

**Accessibility:**
- Respect `prefers-reduced-motion` media query
- Use color + border (not color alone) for flash

### 5. Keyboard Shortcuts

**Decision:** Custom React hook with global event listener

**Rationale:**
- Centralized logic easier to maintain than scattered handlers
- Can easily add/remove shortcuts as features evolve
- Works with existing React state management

**Security consideration:**
- Check for input focus to avoid hijacking form fields
- Use `e.preventDefault()` sparingly

### 6. Mobile Swipeable Interface

**Decision:** Use Embla Carousel for touch gestures, integrate with Radix Tabs state

**Rationale:**
- Embla is already in dependencies (used elsewhere)
- Native touch behavior with momentum scrolling
- Can sync with Tabs API for consistent state

**Trade-offs:**
- Adds slight complexity to mobile render path
- Must test thoroughly on iOS/Android browsers

## Risks / Trade-offs

### Risk: Layout Shift on First Load
**Impact:** Users with saved panel sizes may see unexpected layout  
**Mitigation:** 
- Graceful fallback to defaults if localStorage schema changes
- Add migration helper that detects old keys and resets

### Risk: Performance Degradation
**Impact:** Multiple charts + animations may cause jank  
**Mitigation:**
- Use `will-change` CSS hints sparingly
- Batch state updates with `unstable_batchedUpdates` if needed
- Profile with React DevTools and Chrome Performance tab

### Risk: Accessibility Regression
**Impact:** Keyboard users may struggle with new shortcuts  
**Mitigation:**
- Ensure all shortcuts have visible button equivalents
- Test with screen readers (NVDA, VoiceOver)
- Add skip links for panel navigation

### Trade-off: Complexity vs. Features
Accepting moderate complexity increase in `app/page.tsx` for significant UX improvement. Mitigated by:
- Clear component boundaries (each section is self-contained)
- Comprehensive inline comments for layout logic
- Extraction of reusable patterns (depth bars, flash animations)

## Migration Plan

### Phase 1: Layout Restructure (Days 1-2)
1. Implement vertical panel structure in `app/page.tsx`
2. Test resize behavior and localStorage persistence
3. Deploy behind feature flag if available

### Phase 2: Visual Enhancements (Days 3-4)
1. Add depth bars to positions table
2. Implement mini charts in model cards
3. Add flash animations to trade feed

### Phase 3: Interactions (Day 5)
1. Keyboard shortcuts implementation
2. Mobile swipeable tabs
3. Final polish and accessibility pass

### Rollback Strategy
If critical issues arise:
1. Feature flag disable (if implemented)
2. Revert layout changes, keep visual enhancements
3. Full revert to previous commit if necessary

**Breaking change note:** Panel size localStorage keys will change from `panelSizes` to `verticalPanelSizes` + `horizontalPanelSizes`. Existing saved sizes will be ignored (graceful degradation).

## Open Questions

1. **Command Palette Scope**: Should Ctrl+K open a full command palette now, or just show a placeholder for future implementation?  
   *Recommendation:* Placeholder for now, full palette is separate change

2. **Mini Chart Data Source**: Use same mock data as main chart, or generate separate 24h trend?  
   *Recommendation:* Separate simplified data (less memory, faster render)

3. **Mobile Panel Collapse**: Should bottom panel be hidden by default on mobile to save space?  
   *Recommendation:* Yes, show in swipeable tabs instead

4. **Depth Bar Colors**: Use model-specific colors or universal success/accent gradient?  
   *Recommendation:* Universal green gradient for consistency, model colors reserved for emphasis

