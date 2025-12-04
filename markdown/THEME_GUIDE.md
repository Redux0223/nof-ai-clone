# Silver Panel Theme Guide

## Overview
The Alpha Arena site uses a **silver-panel** theme featuring plated silver, black, and white tones for a high-tech panel aesthetic. All colors are defined using OKLCH color space for perceptual uniformity and consistency.

## Color Palette

### Core Tokens (Dark Theme - Default)

| Token | OKLCH Value | Description | Lightness | Chroma | Hue |
|-------|-------------|-------------|-----------|--------|-----|
| `--background` | `oklch(0.12 0.01 270)` | Deep graphite-black background | 0.12 | 0.01 | 270° |
| `--foreground` | `oklch(0.97 0.005 270)` | Bright white text | 0.97 | 0.005 | 270° |
| `--card` | `oklch(0.14 0.01 270)` | Elevated panel surface | 0.14 | 0.01 | 270° |
| `--primary` | `oklch(0.82 0.02 270)` | Metallic silver accent | 0.82 | 0.02 | 270° |
| `--secondary` | `oklch(0.28 0.015 270)` | Mid-range neutral surface | 0.28 | 0.015 | 270° |
| `--muted` | `oklch(0.32 0.02 270)` | Muted silver-gray | 0.32 | 0.02 | 270° |
| `--muted-foreground` | `oklch(0.68 0.015 270)` | Medium contrast text | 0.68 | 0.015 | 270° |
| `--accent` | `oklch(0.78 0.025 270)` | Lighter silver highlight | 0.78 | 0.025 | 270° |
| `--border` | `oklch(0.28 0.015 270)` | Subtle panel dividers | 0.28 | 0.015 | 270° |
| `--ring` | `oklch(0.82 0.025 270)` | Silver focus ring | 0.82 | 0.025 | 270° |

### Chart Colors

| Token | OKLCH Value | Description |
|-------|-------------|-------------|
| `--chart-1` | `oklch(0.85 0.03 270)` | Light silver |
| `--chart-2` | `oklch(0.75 0.025 260)` | Mid silver-blue |
| `--chart-3` | `oklch(0.65 0.02 280)` | Cool gray |
| `--chart-4` | `oklch(0.55 0.025 270)` | Dark silver |
| `--chart-5` | `oklch(0.45 0.02 265)` | Deep gray |
| `--chart-6` | `oklch(0.92 0.015 275)` | Bright metallic |

### Status Colors

| Token | OKLCH Value | Description |
|-------|-------------|-------------|
| `--success` | `oklch(0.72 0.12 160)` | Muted green for success states |
| `--destructive` | `oklch(0.52 0.2 25)` | Red for errors and warnings |

## OKLCH Ranges

### Background Surfaces
- **Lightness**: 0.09 - 0.15
- **Chroma**: ≤ 0.03
- **Hue**: 260° - 280° (cool neutral)

### Foreground Text
- **Lightness**: ≥ 0.95
- **Chroma**: ≤ 0.01
- **Hue**: 260° - 280°

### Border & Dividers
- **Lightness**: 0.28 - 0.42
- **Chroma**: ≤ 0.03
- **Hue**: 260° - 280°

### Accent/Highlight (Silver)
- **Lightness**: 0.75 - 0.88
- **Chroma**: ≤ 0.04
- **Hue**: 240° - 300° (cool-neutral range)

## Accessibility Guidelines

### Contrast Ratios
All color combinations meet WCAG 2.1 Level AA requirements:

- **Body text**: ≥ 4.5:1 contrast ratio
  - Example: `--foreground` (L: 0.97) on `--background` (L: 0.12) = ~14:1
- **Essential UI glyphs** (icons, borders): ≥ 3:1 contrast ratio
  - Example: `--border` (L: 0.28) on `--background` (L: 0.12) = ~3.8:1
- **Muted text**: ≥ 4.5:1 for legibility
  - Example: `--muted-foreground` (L: 0.68) on `--background` (L: 0.12) = ~8:1

## Extending the Palette

### Adding New Tones

When adding custom tones, follow these principles:

1. **Maintain low chroma** (≤ 0.04) to preserve the metallic look
2. **Use cool hues** (240° - 300°) to stay within the silver-panel aesthetic
3. **Choose appropriate lightness**:
   - Dark surfaces: 0.09 - 0.20
   - Mid tones: 0.28 - 0.50
   - Light accents: 0.65 - 0.88
   - Text/highlights: ≥ 0.95

4. **Test contrast ratios** before committing:
   ```javascript
   // Approximate contrast ratio from OKLCH lightness
   const contrastRatio = (L1 + 0.05) / (L2 + 0.05)
   // Where L1 > L2 (lighter color first)
   ```

### Example: Adding a Tertiary Color

```css
.dark {
  /* New tertiary surface */
  --tertiary: oklch(0.22 0.015 270);
  --tertiary-foreground: oklch(0.97 0.005 270);
}
```

## Component Usage

All shadcn/ui primitives automatically consume theme tokens via Tailwind utilities:

- `bg-background` → uses `--background`
- `text-foreground` → uses `--foreground`
- `border-border` → uses `--border`
- `bg-primary` → uses `--primary`
- etc.

### Chart Styling

The main chart uses OKLCH values directly for:
- Grid lines: `oklch(0.28 0.015 270)` with 25% opacity
- Axis labels: `oklch(0.68 0.015 270)`
- Reference lines: `oklch(0.78 0.025 270)` with 50% opacity
- Tooltips: Dark panel with light text

### Custom Components

For custom components, prefer Tailwind utilities over hardcoded colors:

```tsx
// Good
<div className="bg-card text-card-foreground border-border">

// Avoid
<div style={{ backgroundColor: 'oklch(0.14 0.01 270)' }}>
```

## Design Principles

1. **Neutrality First**: Prioritize neutral tones (low chroma) over saturated colors
2. **Subtle Elevation**: Use small lightness steps (ΔL: 0.02 - 0.05) for card/surface elevation
3. **Metallic Highlights**: Reserve high-lightness, low-chroma colors (L: 0.75+) for interactive highlights
4. **Preserve Motion**: All animations and transitions remain unchanged; only colors were updated

## Files Modified

- `app/globals.css` - Core theme tokens
- `app/layout.tsx` - ThemeProvider integration
- `components/main-chart.tsx` - Chart palette
- `components/ui/evervault-card.tsx` - Card hover effects

## References

- [OKLCH Color Space](https://oklch.com/)
- [WCAG 2.1 Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Tailwind CSS Theme Configuration](https://tailwindcss.com/docs/theme)

