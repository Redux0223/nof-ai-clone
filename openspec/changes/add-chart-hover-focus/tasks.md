# Implementation Tasks

## 1. Core State and Configuration
- [x] 1.1 Add `hoveredModelId: string | null` state to `MainChart` component
- [x] 1.2 Add hover-related constants to `CHART_CONFIG` (fade opacity, transition duration)
- [x] 1.3 Add `useRef` for `requestAnimationFrame` lock to throttle mouse tracking

## 2. Hover Detection Logic
- [x] 2.1 Implement `onMouseMove` handler on `<LineChart>` to capture mouse position
- [x] 2.2 Extract `chartY` coordinate from Recharts internal state (via `activePayload`/`chartX`/`chartY`)
- [x] 2.3 Calculate nearest model by comparing mouse Y position to each model's current value at the active X index
- [x] 2.4 Update `hoveredModelId` only when the nearest model changes (avoid redundant re-renders)
- [x] 2.5 Implement `onMouseLeave` to reset `hoveredModelId` to `null`

## 3. Visual Rendering - Chart Lines
- [x] 3.1 Conditionally set `strokeOpacity` on each `<Line>` based on `hoveredModelId` (1.0 for hovered, 0.2 for others)
- [x] 3.2 Optionally increase `strokeWidth` slightly for the hovered line (e.g., 2.5 → 3.0)
- [x] 3.3 Add CSS transition classes or inline styles to ensure smooth opacity changes

## 4. Visual Rendering - Floating Logos
- [x] 4.1 Apply opacity reduction to non-hovered model logos (e.g., `opacity-20` or inline `opacity: 0.2`)
- [x] 4.2 Ensure logo pulse animations continue to work correctly on top of hover state
- [x] 4.3 Add transition to logo container for smooth fade effect

## 5. Logo-Triggered Focus
- [x] 5.1 Add `onMouseEnter` handler to each logo container to set `hoveredModelId`
- [x] 5.2 Add `onMouseLeave` handler to clear `hoveredModelId` when mouse exits logo
- [x] 5.3 Remove `pointer-events-none` from logo container and replace with selective pointer control

## 6. Touch Device Handling
- [x] 6.1 Detect touch devices using media query or `window.matchMedia('(pointer: coarse)')`
- [x] 6.2 Conditionally skip hover logic on touch devices to avoid unintended triggers
- [x] 6.3 Ensure chart remains fully functional without hover on mobile

## 7. Polish and Testing
- [x] 7.1 Verify smooth transitions without flicker during rapid mouse movement
- [x] 7.2 Test compatibility with existing Tooltip display (should not interfere)
- [x] 7.3 Confirm no performance degradation with `requestAnimationFrame` throttling
- [x] 7.4 Manual QA on desktop (Chrome, Firefox, Safari) and mobile (iOS Safari, Chrome Android)
- [x] 7.5 Verify logo pulse animation still triggers correctly on data updates

