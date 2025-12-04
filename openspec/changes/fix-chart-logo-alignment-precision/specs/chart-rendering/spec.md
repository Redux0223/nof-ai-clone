# Chart Rendering Specification

## MODIFIED Requirements

### Requirement: Floating Logo Position Accuracy
Floating model logos positioned at the right edge of the main chart SHALL be aligned with pixel-perfect precision to their corresponding curve endpoints, maintaining accuracy across all viewport sizes, zoom levels, and dynamic layout changes.

#### Scenario: Logo aligns with curve endpoint at standard viewport
- **WHEN** the chart renders at default desktop viewport (1920x1080)
- **THEN** each model logo's vertical center is positioned exactly at the Y coordinate of its curve's rightmost data point
- **AND** the maximum vertical offset between logo center and curve endpoint is ≤ 1 pixel

#### Scenario: Logo alignment persists during window resize
- **WHEN** the user resizes the browser window from 300px to 4000px width
- **THEN** logos continuously adjust their positions to remain aligned with curve endpoints
- **AND** no visual "settling" or position correction occurs after resize completes
- **AND** alignment precision remains ≤ 1 pixel throughout the resize

#### Scenario: Logo alignment survives browser zoom
- **WHEN** the user changes browser zoom level (50%, 75%, 100%, 125%, 150%, 200%)
- **THEN** logos scale proportionally with the chart
- **AND** vertical alignment remains accurate at all zoom levels
- **AND** no cumulative floating-point errors cause drift

#### Scenario: Logo follows curve during data updates
- **WHEN** new data points are added to the chart (every 1 second)
- **THEN** logos smoothly transition to new positions matching updated curve endpoints
- **AND** transition animation preserves alignment throughout its 0.5s duration
- **AND** logos arrive at precisely the correct final position (≤ 1px error)

#### Scenario: Logo alignment correct on initial page load
- **WHEN** the page first loads and chart renders
- **THEN** logos are immediately positioned correctly without visible adjustment
- **AND** no "pop-in" or position correction occurs after initial render
- **AND** alignment is accurate even if chart container height changes during layout

#### Scenario: Logo positioning accounts for all coordinate transformations
- **WHEN** calculating logo Y position
- **THEN** calculation accounts for Recharts' SVG viewBox coordinates
- **AND** calculation accounts for ResponsiveContainer's internal transformations
- **AND** calculation accounts for all CSS margins, padding, and transforms
- **AND** calculation uses the same coordinate system as Recharts' Line rendering

### Requirement: Coordinate Calculation Robustness
Logo position calculations SHALL be resilient to edge cases and maintain precision under all operating conditions.

#### Scenario: Handle zero or undefined container height
- **WHEN** chart container height is not yet available (loading state)
- **THEN** logos are hidden or positioned at a safe default
- **AND** positions update correctly once container height is measured
- **AND** no JavaScript errors occur during intermediate states

#### Scenario: Clamp positions to chart boundaries
- **WHEN** a data value exceeds Y_MAX or falls below Y_MIN due to data anomalies
- **THEN** corresponding logo is clamped to the chart's visual boundaries
- **AND** logo does not overflow outside the chart area
- **AND** clamping behavior is visually smooth without jarring jumps

#### Scenario: Coordinate precision in extreme conditions
- **WHEN** chart is rendered at very small (< 300px) or very large (> 3000px) heights
- **THEN** logo positioning remains accurate
- **AND** floating-point precision errors do not accumulate
- **AND** alignment quality is consistent across size range

