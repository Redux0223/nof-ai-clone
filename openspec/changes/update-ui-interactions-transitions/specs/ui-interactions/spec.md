## ADDED Requirements

### Requirement: Smooth Transitions on Interactive Elements
All interactive elements (buttons, links, tabs, selects, inputs, cards, table rows) SHALL animate property changes with CSS transitions for colors/opacity/transform with default duration 200–300ms and ease-in-out.

#### Scenario: Button hover
- **WHEN** the user hovers a primary action button
- **THEN** background and shadow transition smoothly
- **AND** an optional subtle scale (≤5%) is applied

#### Scenario: Card hover
- **WHEN** the user hovers a model card
- **THEN** it lifts slightly (translateY -2 to -4) and shadow intensifies smoothly

### Requirement: State-Aware Styling
Interactive controls SHALL expose visible focus indicators, disabled states, and active feedback.

#### Scenario: Focus ring
- **WHEN** tabbing to a Select trigger
- **THEN** a visible ring appears without layout shift

#### Scenario: Disabled button
- **WHEN** a button is disabled
- **THEN** it shows reduced opacity and not-allowed cursor

### Requirement: Graceful Entrances
Lists and dynamic content SHALL fade/slide into view rather than popping.

#### Scenario: Trade feed rows
- **WHEN** new trades render
- **THEN** rows fade/slide with stagger ≤120ms between siblings

#### Scenario: Model cards on load
- **WHEN** the grid renders
- **THEN** cards appear with a brief fade/slide sequence

### Requirement: Minimal Intrusion
DOM structure and component APIs MUST remain unchanged; only className-level styling adjustments and optional wrapper primitives from shadcn are permitted.

#### Scenario: No structural deltas
- **WHEN** applying the changes
- **THEN** component trees remain isomorphic to current implementation


