# Fix Chart Logo Alignment Precision

## Why
The floating model logos on the right side of the main chart are not precisely aligned with their corresponding curve endpoints. Users report visible vertical offset between logo positions and actual curve values, especially noticeable after window resize or when charts render at different heights. This precision issue undermines the visual clarity and professional appearance of the chart.

**Root causes:**
1. **Timing mismatch**: Chart container height calculation may lag behind actual Recharts rendering
2. **Coordinate system mismatch**: DOM-based positioning doesn't perfectly match Recharts' internal SVG coordinate system
3. **Floating point precision**: Accumulated rounding errors in percentage-based calculations
4. **Dynamic height complexity**: ResponsiveContainer with `height="100%"` creates race conditions between DOM layout and React state updates

## What Changes
- Add direct measurement of actual Recharts SVG rendering dimensions using refs
- Calculate logo positions based on Recharts' actual internal coordinate scale, not DOM percentages
- Add synchronization mechanism to ensure logo positions update after chart re-renders
- Implement pixel-perfect alignment by accounting for all margins, paddings, and SVG transformations
- Add visual debugging option (dev-only) to verify alignment with guide lines

**Non-breaking:** This is a pure precision fix. No API changes, no data structure modifications.

## Impact
- **Affected specs:** Modifying existing `chart-rendering` capability (alignment precision requirement)
- **Affected code:**
  - `components/main-chart.tsx` - logo position calculation logic
  - No changes to data flow or event handling
- **User experience:** Pixel-perfect logo alignment at all screen sizes and zoom levels
- **Performance:** Negligible impact (one-time ref-based measurement per render)
- **Testing:** Manual visual verification required across different viewport sizes

