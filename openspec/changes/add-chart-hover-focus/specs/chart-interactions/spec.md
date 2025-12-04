# Chart Interactions Specification

## ADDED Requirements

### Requirement: Hover-Based Curve Focus
When the user hovers over the main equity chart area, the system SHALL identify the nearest model curve to the mouse pointer and visually emphasize that curve while de-emphasizing all others.

#### Scenario: Hover over chart identifies nearest curve
- **WHEN** the user moves the mouse within the main chart area
- **THEN** the system calculates which model's curve is closest to the mouse Y position at the current X coordinate
- **AND** sets that model as the focused model

#### Scenario: Focused curve remains at full opacity
- **WHEN** a model curve is focused via hover
- **THEN** that curve displays at full opacity (1.0) and may optionally increase stroke width slightly (e.g., 2.5px → 3.0px)
- **AND** all other curves fade to reduced opacity (≤0.25)

#### Scenario: Mouse leaves chart area
- **WHEN** the user moves the mouse outside the chart boundaries
- **THEN** all curves return to full opacity
- **AND** no curve is emphasized

### Requirement: Synchronized Logo Highlighting
The floating model logo badges on the right side of the chart SHALL mirror the focus state of their corresponding curves.

#### Scenario: Logo fades when its curve is not focused
- **WHEN** a curve is focused and it is NOT the logo's associated model
- **THEN** the logo's container opacity reduces to match the curve (≤0.25)
- **AND** the transition is smooth (200–300ms)

#### Scenario: Logo remains visible when its curve is focused
- **WHEN** the logo's associated curve is focused
- **THEN** the logo displays at full opacity
- **AND** pulse animations (on data updates) continue to work correctly

### Requirement: Logo-Initiated Focus
Users SHALL be able to trigger focus by hovering directly on the floating model logo badges.

#### Scenario: Hover on logo focuses its curve
- **WHEN** the user hovers over a model's logo badge
- **THEN** that model's curve becomes focused
- **AND** all other curves and logos fade as per standard focus behavior

#### Scenario: Mouse leaves logo
- **WHEN** the user moves the mouse away from the logo
- **THEN** focus is cleared and all curves return to full opacity

### Requirement: Smooth Visual Transitions
All opacity changes triggered by hover interactions SHALL transition smoothly using CSS.

#### Scenario: Opacity changes are animated
- **WHEN** focus state changes (entering, switching, or clearing)
- **THEN** opacity transitions over 200–300ms with ease-in-out timing
- **AND** no visual flicker or jump occurs

#### Scenario: Rapid mouse movement is handled gracefully
- **WHEN** the user moves the mouse quickly across multiple curves
- **THEN** updates are throttled via requestAnimationFrame
- **AND** the UI remains responsive without lag

### Requirement: Touch Device Exclusion
On touch-enabled devices, hover focus SHALL be disabled to prevent accidental activation.

#### Scenario: Touch device detection
- **WHEN** the application loads on a device with coarse pointer (touch screen)
- **THEN** hover detection logic is skipped
- **AND** all curves and logos remain at full opacity at all times

#### Scenario: Desktop with touch
- **WHEN** the device supports both mouse and touch (e.g., Surface laptop)
- **THEN** the system prefers mouse interaction (fine pointer)
- **AND** hover focus works as expected

### Requirement: Non-Interference with Existing Features
Hover focus SHALL NOT interfere with existing chart interactions including tooltips, data updates, and logo pulse animations.

#### Scenario: Tooltip displays correctly
- **WHEN** the user hovers over the chart
- **THEN** the Recharts tooltip continues to show values for all models at that X coordinate
- **AND** focus highlighting does not obscure tooltip data

#### Scenario: Data update pulse animations preserved
- **WHEN** chart data updates and triggers logo pulse animation
- **THEN** the pulse effect applies to the logo regardless of current focus state
- **AND** pulse animation completes normally even if logo is dimmed

#### Scenario: No state mutation bugs
- **WHEN** the user rapidly hovers, leaves, and re-enters the chart
- **THEN** focus state updates correctly without stale or stuck values
- **AND** cleanup logic (useEffect return, componentWillUnmount) prevents memory leaks

