# UI Components Specification

## ADDED Requirements

### Requirement: Shader Background Component
The system SHALL provide a reusable `ShaderBackground` component that renders animated mesh gradient backgrounds with theme-aware color palettes.

#### Scenario: Render dual-layer mesh gradient
- **WHEN** ShaderBackground is mounted with default props
- **THEN** the component SHALL render two MeshGradient layers (base color layer + wireframe overlay)
- **AND** both layers SHALL animate at the configured speed
- **AND** the wireframe layer SHALL have 60% opacity
- **AND** the wireframe layer speed SHALL be 80% of the base layer speed

#### Scenario: Apply fixed positioning
- **WHEN** ShaderBackground is rendered
- **THEN** the component SHALL use `fixed` positioning covering the full viewport
- **AND** the component SHALL have negative z-index (-10) to stay behind all content
- **AND** the component SHALL have `pointer-events-none` to avoid blocking interactions
- **AND** the component SHALL have `aria-hidden="true"` for accessibility

#### Scenario: Apply theme variant
- **WHEN** ShaderBackground receives a `variant` prop ("brand", "dark", or "light")
- **THEN** the component SHALL resolve colors from the theme configuration
- **AND** base layer colors SHALL match the variant's color palette
- **AND** wireframe layer colors SHALL match the variant's wireframe palette
- **AND** background color SHALL match the variant's base background

#### Scenario: Override theme colors
- **WHEN** ShaderBackground receives custom `colors` or `wireframeColors` props
- **THEN** the component SHALL use the provided colors instead of theme defaults
- **AND** the component SHALL maintain the variant's background color
- **AND** the component SHALL validate that color arrays are non-empty

#### Scenario: Control animation speed
- **WHEN** ShaderBackground receives a `speed` prop
- **THEN** the base layer SHALL animate at the specified speed
- **AND** the wireframe layer SHALL animate at 80% of the specified speed
- **AND** speed values SHALL accept any positive number (typically 0.1-2.0)

#### Scenario: Toggle wireframe layer
- **WHEN** ShaderBackground receives `wireframe={false}`
- **THEN** the component SHALL render only the base color layer
- **AND** the wireframe layer SHALL not be mounted

#### Scenario: Adjust readability scrim
- **WHEN** ShaderBackground receives an `opacity` prop (0-1)
- **THEN** the component SHALL render a radial gradient overlay with the specified opacity
- **AND** the gradient SHALL darken from center to edges for text readability
- **AND** opacity 0 SHALL hide the scrim completely
- **AND** opacity 1 SHALL apply full darkening

#### Scenario: Respect prefers-reduced-motion
- **WHEN** ShaderBackground is mounted with `disableOnPRM={true}` (default)
- **AND** the user's system has `prefers-reduced-motion: reduce` enabled
- **THEN** the component SHALL reduce animation speed to 0.1 (near-static)
- **AND** the component SHALL disable the wireframe layer
- **AND** the base layer SHALL remain visible with minimal animation

#### Scenario: Ignore prefers-reduced-motion when disabled
- **WHEN** ShaderBackground receives `disableOnPRM={false}`
- **AND** the user's system has `prefers-reduced-motion: reduce` enabled
- **THEN** the component SHALL animate at the configured speed
- **AND** the wireframe layer SHALL remain visible if enabled

#### Scenario: Apply custom className
- **WHEN** ShaderBackground receives a `className` prop
- **THEN** the component SHALL append the custom classes to the root element
- **AND** custom classes SHALL not override fixed positioning or z-index

### Requirement: Shader Background TypeScript Interface
The ShaderBackground component SHALL export a TypeScript interface defining all accepted props.

#### Scenario: Define prop types
- **WHEN** a developer imports ShaderBackground
- **THEN** TypeScript SHALL provide autocomplete for all props
- **AND** `variant` SHALL be typed as `"brand" | "dark" | "light"`
- **AND** `colors` and `wireframeColors` SHALL be typed as `string[] | undefined`
- **AND** `speed`, `opacity` SHALL be typed as `number | undefined`
- **AND** `wireframe`, `disableOnPRM` SHALL be typed as `boolean | undefined`
- **AND** `className` SHALL be typed as `string | undefined`

### Requirement: Shader Background Accessibility
The ShaderBackground component SHALL support accessibility standards and user preferences.

#### Scenario: Mark as decorative
- **WHEN** ShaderBackground is rendered
- **THEN** the component SHALL include `aria-hidden="true"`
- **AND** screen readers SHALL ignore the background element

#### Scenario: Maintain text contrast
- **WHEN** ShaderBackground is applied as a page background
- **THEN** foreground text SHALL meet WCAG AA contrast requirements (4.5:1 for body text)
- **AND** the radial scrim SHALL provide sufficient darkening for readability
- **AND** opacity prop SHALL allow per-page contrast tuning

### Requirement: Shader Background Performance
The ShaderBackground component SHALL maintain smooth animation performance across devices.

#### Scenario: Animate at 60fps
- **WHEN** ShaderBackground is rendered on a modern desktop browser
- **THEN** animations SHALL run at 60fps or higher
- **AND** the component SHALL not cause layout jank or reflow

#### Scenario: Avoid SSR hydration issues
- **WHEN** ShaderBackground is server-rendered and hydrated
- **THEN** the component SHALL not produce hydration warnings
- **AND** the component SHALL not use random values in render
- **AND** client-only logic (media queries) SHALL execute only after mount

