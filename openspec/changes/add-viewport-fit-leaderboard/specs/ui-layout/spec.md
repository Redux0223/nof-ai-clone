## ADDED Requirements

### Requirement: Viewport-fit Leaderboard Layout
The system SHALL render the `/leaderboard` main view within one viewport without vertical page scrolling on desktop breakpoints; vertical scrolling SHALL be allowed only inside designated inner modules (e.g., Completed Trades, large tables) via internal scroll regions.

#### Scenario: No page-level scroll on desktop
- **GIVEN** a desktop viewport (≥1024px width)
- **WHEN** the user visits `/leaderboard`
- **THEN** the page does not vertically scroll
- **AND** the header remains visible
- **AND** the main content fits within the viewport height

#### Scenario: Internal scroll in data module
- **GIVEN** the leaderboard stats table
- **WHEN** the content exceeds its allocated height
- **THEN** a vertical scrollbar appears within the table container only
- **AND** the rest of the page remains fixed without vertical scrolling

#### Scenario: Compact initial view
- **GIVEN** the default tab is "OVERALL STATS"
- **WHEN** the page loads
- **THEN** high-footprint visualizations (e.g., bar chart) are not shown in the default view
- **AND** they are accessible under an alternate tab (e.g., Advanced)

