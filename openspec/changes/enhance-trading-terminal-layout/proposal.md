# Enhance Trading Terminal Layout

## Why

The current layout lacks the professional trading terminal feel and visual information density found in platforms like Hyperliquid. Users need:
- Better spatial organization with a dedicated bottom panel for positions (following professional trading platform conventions)
- Visual depth indicators in position tables to quickly assess portfolio allocation
- Mini charts on model cards for at-a-glance performance trends
- Enhanced visual feedback in the trade feed to highlight new trades
- Improved mobile layout with swipeable tabs for better content access

These enhancements will transform the interface from a simple dashboard into a sophisticated trading terminal that provides situational awareness at a glance, matching the expectations of quant researchers and AI practitioners.

## What Changes

- **BREAKING**: Restructure main page layout from horizontal panels to vertical layout with collapsible bottom panel
- Add visual depth bars to position table cells (similar to order book depth visualization)
- Implement mini area charts for model cards showing recent 24h performance trends
- Add flash animation to new trade feed items for immediate visual feedback
- Replace mobile vertical scroll with swipeable tab interface for Chart/Trades/Positions
- Create keyboard shortcuts for quick navigation (1-5 for models, Ctrl+K for command palette)

## Impact

**Affected specs:**
- `ui-layout` - Major restructure with new requirement for bottom collapsible panel

**Affected code:**
- `app/page.tsx` - Layout restructure from horizontal to vertical ResizablePanelGroup
- `components/positions-view.tsx` - Add visual depth bars to table cells
- `components/model-cards.tsx` - Add mini chart rendering with Recharts AreaChart
- `components/trade-feed.tsx` - Add flash animation states and transitions
- New file: `hooks/use-keyboard-shortcuts.ts` - Centralized keyboard navigation
- New file: `components/mobile-swipeable-tabs.tsx` - Mobile-optimized tab interface

**User-facing changes:**
- Desktop users will see a professional three-section layout (sidebar | main content | bottom positions panel)
- Position tables now display visual depth bars making portfolio distribution immediately apparent
- Model cards show sparkline charts for quick performance assessment
- Trade feed items flash green/red when new trades arrive
- Mobile users can swipe between content sections instead of scrolling

**Migration notes:**
- Existing localStorage panel sizes will be reset on first load (graceful fallback to defaults)
- No data migration required - purely UI enhancement

