# Change Proposal: Update Card Sizes and Artistic Fonts

## Why

The current UI, while professional and clean, lacks visual impact and typographic hierarchy. Users expect a more dramatic, high-tech aesthetic that matches the "Alpha Arena" branding. The cards are compact and font usage is conservative, which works for dense information display but doesn't create the "突兀" (striking/bold) impression requested. By enlarging cards to fill the viewport and introducing diverse artistic fonts, we can create a more immersive, futuristic trading terminal experience while maintaining usability and avoiding visual conflicts.

## What Changes

- **Card Size Expansion**: Increase card dimensions by 20-40% to fill screen space more aggressively
  - Main chart padding: `p-6` → `p-10`
  - Trade feed height: `h-[650px]` → `h-[750px]`
  - Trade feed width: `420px` → `480px`
  - Model cards aspect ratio: `aspect-[1/1]` → `aspect-[1.2/1]` (mobile), `aspect-[5/2]` → `aspect-[3/1]` (desktop)
  - Model card icons: `32px` → `48px` (mobile), `24px` → `36px` (desktop)

- **Artistic Font System**: Introduce 5 specialized fonts for different UI elements
  - **Orbitron** (Bold): Header titles, logo watermark - futuristic tech aesthetic
  - **Bebas Neue**: Chart titles - ultra-bold, minimalist impact
  - **Rajdhani** (Bold): Model card names - geometric, clean readability
  - **Audiowide**: Tab labels - electronic, retro-future styling
  - **Righteous**: Trade feed info - bold, attention-grabbing
  - Retain JetBrains Mono for numeric data (precision)

- **Layout Optimization**: Adjust container spacing to accommodate larger cards
  - Container padding: `px-6 py-8` → `px-4 py-4`
  - Chart minimum height: `min-h-[350px]` → `min-h-[450px]`
  - Button sizes: `h-9 w-9` → `h-11 w-11`

- **Visual Enhancement**: Strengthen card presence without causing overflow
  - Border width: `2px` → `3px`
  - Enhanced box shadows and hover effects
  - Increased transform scale on hover: `scale(1.1)` → `scale(1.15)`

- **Responsive Strategy**: Maintain mobile/tablet usability
  - Mobile: 75-85% font scale, 20% card enlargement
  - Tablet: Medium sizing with vertical stacking
  - Desktop: Full enhancement with horizontal layout

## Impact

- **Affected specs**: `specs/ui-layout/spec.md` (visual hierarchy, typography, card sizing)
- **Affected code**:
  - `app/layout.tsx` - Font imports and configuration
  - `app/globals.css` - Font variables, utility classes, enhanced animations
  - `app/page.tsx` - Main layout grid and container spacing
  - `components/main-chart.tsx` - Card sizing and title fonts
  - `components/trade-feed.tsx` - Card sizing and content fonts
  - `components/model-cards.tsx` - Card dimensions, icon sizes, fonts
  - `components/header.tsx` - Title font application
  - `components/crypto-ticker.tsx` - Font application

- **Performance**: +5-10KB for font files (acceptable with next/font optimization)
- **Accessibility**: Maintains WCAG AA contrast ratios, larger touch targets improve mobile UX
- **Theme compatibility**: All enhancements work with existing Silver Panel dark/light themes
- **Breaking changes**: None - purely visual enhancement, no API/data changes

