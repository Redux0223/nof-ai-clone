# Theme System — Silver Panel Variant

## ADDED Requirements

### Requirement: Silver Panel Theme Variant
The system SHALL provide a `silver-panel` theme variant tuned for a plated‑silver + black + white high‑tech panel aesthetic.

#### Scenario: Activate silver-panel variant
- **WHEN** the theme variant `silver-panel` is active
- **THEN** CSS custom properties SHALL set a dark neutral background using OKLCH with lightness in [0.09, 0.15] and chroma ≤ 0.03
- **AND** the foreground text color SHALL be high‑lightness white using OKLCH with lightness ≥ 0.95 and chroma ≤ 0.01
- **AND** border and muted tokens SHALL use mid‑lightness neutrals (lightness in [0.28, 0.42], chroma ≤ 0.03)
- **AND** ring/accent tokens SHALL use a metallic silver highlight (lightness in [0.75, 0.88], chroma ≤ 0.04, hue near cool‑neutral 240°–300°)

#### Scenario: Card and popover surfaces
- **WHEN** components read `--card` and `--popover`
- **THEN** these surfaces SHALL be subtly elevated above `--background` (ΔL in OKLCH: 0.01–0.03)
- **AND** their `*-foreground` tokens SHALL maintain contrast with WCAG ratio ≥ 4.5:1 for body text

#### Scenario: Default theme selection
- **WHEN** the application initializes without an existing user preference
- **THEN** the default appearance SHALL be the `silver-panel` variant (dark appearance)
- **AND** all motion/interaction timings and easing curves SHALL remain unchanged

#### Scenario: Chart and ticker color adherence
- **WHEN** rendering the main chart and crypto ticker
- **THEN** primary strokes/fills SHALL use neutral tones derived from the theme tokens
- **AND** any highlight color SHALL use white/silver accents with chroma ≤ 0.04
- **AND** gridlines SHALL be 1px and low‑contrast (opacity ≤ 0.25 against background)

#### Scenario: Accessibility and contrast
- **WHEN** the theme is applied across routes and components
- **THEN** text elements SHALL achieve contrast ≥ 4.5:1 on their backgrounds
- **AND** non‑text essential UI indicators (icons, borders for inputs) SHALL achieve contrast ≥ 3:1

#### Scenario: Token source and syntax
- **WHEN** tokens are defined in CSS
- **THEN** values SHALL use OKLCH syntax consistent with the global design system
- **AND** component styles SHALL reference CSS variables instead of hardcoded colors


