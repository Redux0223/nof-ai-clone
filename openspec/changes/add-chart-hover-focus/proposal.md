# Chart Hover Focus Interaction

## Why
Users viewing the main equity chart need to isolate individual model performance curves when multiple lines overlap or cluster. Currently all curves display at full opacity simultaneously, making visual comparison difficult when 6+ models are plotted together. Adding hover-based focus improves data legibility without requiring additional controls or filters.

## What Changes
- Add hover detection to the main chart (`components/main-chart.tsx`) that identifies which model curve the user's mouse is nearest to
- Dim non-hovered curves to ~20% opacity while keeping the focused curve at full opacity
- Synchronize the visual treatment: fade the corresponding logo badges on the right side of the chart to match curve focus state
- Provide smooth CSS transitions (200–300ms) for opacity changes to avoid jarring visual jumps
- Support hover triggers from both the chart area and the floating model logo badges
- Disable the feature on touch devices to avoid accidental triggers

**Non-breaking:** This is a pure enhancement to existing chart rendering. No API changes, no data structure modifications.

## Impact
- **Affected specs:** New capability `chart-interactions` (no existing spec to modify)
- **Affected code:**
  - `components/main-chart.tsx` - primary implementation
  - `lib/mock-data.ts` - potentially add hover-related config constants
  - `app/globals.css` - may add transition utilities if needed (though Tailwind covers most)
- **User experience:** Improved chart legibility, especially when multiple curves are close together
- **Performance:** Minimal overhead (single state variable, throttled mouse tracking via requestAnimationFrame)
- **Accessibility:** Focus state does not interfere with keyboard navigation or screen readers; purely visual enhancement

