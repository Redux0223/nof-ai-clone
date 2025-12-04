## Why
We want to restyle the site to a plated‑silver + black + white high‑tech panel aesthetic while keeping all animations and interactions unchanged. This update should centralize neutral/metallic tokens in OKLCH so shadcn/ui primitives inherit the look consistently.

## What Changes
- Introduce a new `silver-panel` theme variant and make it the default appearance.
- Define an OKLCH neutral/metallic palette (silver, graphite, white) via CSS custom properties and ensure primitives map to tokens (no component‑level overrides).
- Align chart and ticker colors to neutral lines with subtle white/silver accents; preserve existing motion and interaction timings.
- Clarify contrast requirements and QA gates; provide guidance to extend the palette safely.

## Impact
- Affected specs: `theme-system`
- Affected code: `app/globals.css`, `components/ui/*` (token consumption), `components/main-chart.tsx`, `components/crypto-ticker.tsx`, `components/header.tsx`, `components/theme-provider.tsx` (default theme)
- Breaking changes: none (visual only; interactions and behaviors remain the same)


