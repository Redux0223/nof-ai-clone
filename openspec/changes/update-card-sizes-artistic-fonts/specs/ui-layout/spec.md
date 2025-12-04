# UI Layout Specification Delta

## MODIFIED Requirements

### Requirement: Card Sizing and Spacing
The dashboard SHALL use enlarged card components to maximize viewport utilization while maintaining responsive overflow prevention.

#### Scenario: Main chart card displays at enhanced size
- **WHEN** the main chart card is rendered on desktop viewport
- **THEN** the card SHALL have `p-10` padding (increased from `p-6`)
- **AND** the chart area SHALL have minimum height of 450px (increased from 350px)
- **AND** the card SHALL NOT cause horizontal or vertical overflow

#### Scenario: Trade feed card displays at enhanced size
- **WHEN** the trade feed card is rendered on desktop viewport
- **THEN** the card SHALL have `p-8` padding (increased from `p-5`)
- **AND** the card SHALL have fixed height of 750px (increased from 650px)
- **AND** the card SHALL have width of 480px (increased from 420px)
- **AND** internal content SHALL scroll independently without affecting layout

#### Scenario: Model cards display at enlarged aspect ratios
- **WHEN** model cards are rendered on mobile viewport
- **THEN** each card SHALL use `aspect-[1.2/1]` ratio (increased from `aspect-[1/1]`)
- **AND** icons SHALL be 48px (increased from 32px)
- **WHEN** model cards are rendered on desktop viewport
- **THEN** each card SHALL use `aspect-[3/1]` ratio (increased from `aspect-[5/2]`)
- **AND** icons SHALL be 36px (increased from 24px)
- **AND** the 7-column grid SHALL fit without wrapping

### Requirement: Typography System
The dashboard SHALL use a diverse artistic font system to create visual hierarchy and brand impact.

#### Scenario: Header uses futuristic tech font
- **WHEN** the header component renders the brand text
- **THEN** it SHALL apply the Orbitron font family (`.font-tech` utility class)
- **AND** the font SHALL load with `display: 'swap'` to prevent FOUT
- **AND** the text SHALL maintain readability at all viewport sizes

#### Scenario: Chart title uses bold impact font
- **WHEN** the main chart renders its title "TOTAL ACCOUNT VALUE"
- **THEN** it SHALL apply the Bebas Neue font family (`.font-impact` utility class)
- **AND** the font size SHALL be `text-3xl` (increased from `text-xl`)
- **AND** letter spacing SHALL remain `tracking-wider` for readability

#### Scenario: Model card names use geometric font
- **WHEN** model cards render AI model names
- **THEN** they SHALL apply the Rajdhani font family (`.font-geometric` utility class)
- **AND** font weight SHALL be 700 (Bold)
- **AND** text size SHALL be `text-sm` on mobile (increased from `text-[10px]`)

#### Scenario: Tab labels use electronic style font
- **WHEN** trade feed tabs render labels
- **THEN** they SHALL apply the Audiowide font family (`.font-electronic` utility class)
- **AND** text size SHALL be `text-xs` (increased from `text-[10px]`)
- **AND** tabs SHALL maintain equal width distribution

#### Scenario: Trade information uses bold artistic font
- **WHEN** trade feed items render trade descriptions
- **THEN** they SHALL apply the Righteous font family (`.font-bold-art` utility class)
- **AND** text size SHALL be `text-base` (increased from `text-sm`)
- **AND** model name colors SHALL remain distinguishable

#### Scenario: Numeric data retains monospace font
- **WHEN** any component displays numeric data (prices, values, P&L)
- **THEN** it SHALL continue using JetBrains Mono font (`.font-mono` utility class)
- **AND** alignment SHALL remain consistent for tables and lists

### Requirement: Visual Enhancement Effects
The dashboard SHALL apply strengthened visual effects to cards without causing performance degradation.

#### Scenario: Cards display enhanced borders
- **WHEN** card components are rendered
- **THEN** border width SHALL be 3px (increased from 2px)
- **AND** box shadows SHALL include multi-layer depth effect
- **AND** dark mode SHALL use adjusted shadow colors for silver theme

#### Scenario: Model cards show amplified hover effects
- **WHEN** user hovers over a model card
- **THEN** the card SHALL lift with `translateY(-4px)` (increased from `-2px`)
- **AND** the card SHALL scale to 1.02 (increased from no scale)
- **AND** box shadow SHALL intensify without flickering
- **AND** animation SHALL complete in 300ms with ease-in-out timing

#### Scenario: Logo pulse animation shows stronger effect
- **WHEN** chart data updates and triggers logo pulse
- **THEN** logos SHALL scale to 1.35 (increased from 1.25) at peak
- **AND** animation duration SHALL remain 1 second
- **AND** animation SHALL apply drop-shadow filter at peak

## ADDED Requirements

### Requirement: Font Loading Strategy
The application SHALL optimize font loading to minimize layout shift and improve perceived performance.

#### Scenario: Fonts preload with display swap
- **WHEN** the application initializes
- **THEN** all artistic fonts SHALL be configured with `display: 'swap'` option
- **AND** font subsets SHALL be limited to 'latin' to reduce file size
- **AND** only required font weights SHALL be loaded (not all available weights)

#### Scenario: Font fallback stack is defined
- **WHEN** a custom font fails to load or is still loading
- **THEN** each font SHALL have a system fallback defined in CSS
- **AND** fallback fonts SHALL have similar metrics to minimize layout shift
- **AND** user SHALL see functional text without delay

### Requirement: Responsive Container Strategy
The application SHALL adjust card sizes and spacing dynamically across viewport breakpoints to prevent overflow.

#### Scenario: Mobile layout uses compact sizing
- **WHEN** viewport width is less than 768px
- **THEN** container padding SHALL reduce to `px-4 py-4` (from `px-6 py-8`)
- **AND** font sizes SHALL scale to 75-85% of desktop values
- **AND** model cards SHALL use 2-column grid with 20% enlargement
- **AND** no horizontal scrolling SHALL occur

#### Scenario: Desktop layout uses full enhancement
- **WHEN** viewport width is greater than 1024px
- **THEN** all enlargement factors SHALL apply fully
- **AND** horizontal layout SHALL use flex-based distribution
- **AND** chart and trade feed SHALL coexist without wrapping
- **AND** zoom controls SHALL remain accessible

### Requirement: Accessibility Preservation
The enhanced design SHALL maintain or improve accessibility standards despite visual changes.

#### Scenario: Contrast ratios meet WCAG AA
- **WHEN** text is rendered over any background color
- **THEN** contrast ratio SHALL be at least 4.5:1 for normal text
- **AND** contrast ratio SHALL be at least 3:1 for large text (>18px)
- **AND** dark mode silver theme SHALL maintain compliant contrast

#### Scenario: Touch targets are adequately sized
- **WHEN** interactive elements are rendered on touch devices
- **THEN** minimum touch target size SHALL be 44x44 CSS pixels
- **AND** button sizes increased to `h-11 w-11` SHALL meet this requirement
- **AND** spacing between targets SHALL prevent accidental activation

#### Scenario: Keyboard navigation remains functional
- **WHEN** user navigates using keyboard only
- **THEN** focus indicators SHALL remain visible on all interactive elements
- **AND** focus ring styles SHALL work with new border widths
- **AND** tab order SHALL follow logical visual hierarchy

