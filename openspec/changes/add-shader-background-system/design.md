# Design: Shader Background System

## Context

Alpha Arena currently uses a terminal-inspired aesthetic with OKLCH color system, subtle textures, and high-frequency data updates. The existing shader demo in `hero.tsx` showcases beautiful animated mesh gradients but is tightly coupled to showcase-specific UI elements. To bring this visual quality to the production dashboard without compromising performance or accessibility, we need a decoupled, theme-aware background system.

### Constraints
- Must not interfere with existing layout or z-index stacking
- Must maintain 60fps animation performance
- Must respect accessibility standards (WCAG AA contrast, prefers-reduced-motion)
- Must integrate with existing OKLCH color system
- Must avoid SSR hydration issues (no `Math.random()` in render)

### Stakeholders
- End users: Quant researchers and investors who need data-focused UI
- Developers: Need simple API for theme variants without color management complexity

## Goals / Non-Goals

### Goals
1. Extract reusable shader background component from hero.tsx
2. Provide theme-aware color mapping aligned with existing OKLCH palette
3. Enable global application via layout.tsx with zero impact on existing components
4. Support accessibility (readability scrim, motion preferences)
5. Maintain clean separation: background layer vs content layer

### Non-Goals
1. Advanced shader customization (noise patterns, custom uniforms) - YAGNI
2. Dynamic runtime theme switching - add later if requested
3. Performance profiling/optimization beyond baseline 60fps - no current requirement
4. Storybook integration - no testing infrastructure per project.md
5. Refactoring existing hero.tsx - separate effort

## Decisions

### Decision 1: Component Architecture
**Chosen**: Single `ShaderBackground` client component with declarative props

**Why**:
- Simple API: variant strings + optional overrides
- No context/provider complexity needed for MVP
- Easy to reason about: one component, one responsibility
- Follows existing shadcn/ui primitive pattern

**Alternatives considered**:
- Context Provider pattern: Overkill for static background; adds unnecessary indirection
- Hook-based: `useShaderBackground()` - Would require portal or imperative DOM manipulation, less React-idiomatic
- Multiple specialized components: `<BrandBackground>`, `<DarkBackground>` - Less flexible, more code duplication

### Decision 2: Theme Configuration Strategy
**Chosen**: Centralized `lib/shader-theme.ts` with variant-to-OKLCH mappings

**Why**:
- Single source of truth for shader colors
- Decouples color logic from component rendering
- Easy to extend with new variants without touching component code
- Leverages existing CSS custom properties via `oklch()` strings

**Alternatives considered**:
- Inline color definitions in component: Harder to maintain, theme changes require component edits
- CSS classes with theme variables: MeshGradient requires JS color strings, not CSS classes
- Dynamic CSS variable reading via getComputedStyle: Adds runtime overhead, SSR incompatible

### Decision 3: Text Readability Approach
**Chosen**: Subtle radial gradient scrim overlay (configurable opacity)

**Why**:
- Non-intrusive: preserves shader visibility while ensuring contrast
- Flexible: opacity prop allows per-page tuning
- Performant: simple CSS gradient, no additional canvas/WebGL work
- Graceful: scrim darkens toward bottom/edges where content is less dense

**Alternatives considered**:
- Backdrop blur on content: Expensive, causes layout issues with fixed positioning
- Reduce shader opacity: Loses visual impact, makes background feel washed out
- Dark overlay on entire background: Too heavy-handed, defeats shader purpose
- Text shadows on content: Not sufficient for low-contrast color combinations

### Decision 4: Positioning Strategy
**Chosen**: `fixed inset-0 -z-10 pointer-events-none` in component root

**Why**:
- Fixed positioning keeps background stable during scroll
- Negative z-index ensures it stays behind all content without manual stacking management
- pointer-events-none prevents accidental interaction blocking
- Self-contained: no need to modify parent layout

**Alternatives considered**:
- Absolute positioning: Would scroll with content, defeats "ambient background" goal
- Z-index 0 with content z-index management: Error-prone, requires coordinating with all components
- Portal to body: Adds complexity, harder to reason about in Next.js App Router

### Decision 5: Prefers-Reduced-Motion Handling
**Chosen**: Detect `prefers-reduced-motion` and reduce speed to 0.1 (near-static) or disable wireframe

**Why**:
- Respects user preferences for reduced animation
- Keeps visual design intact (colors remain) while reducing motion
- Simple implementation: one media query check via React hook or CSS
- Gradual degradation: base layer stays, only wireframe toggles

**Alternatives considered**:
- Completely hide shader: Loses entire visual identity for accessibility users
- Pause animation entirely (speed=0): WebGL shader may show artifacts when frozen
- Only reduce speed, keep wireframe: Still potentially distracting for motion-sensitive users

## Technical Patterns

### Component Structure
```tsx
// components/ui/shader-background.tsx
"use client"
import { MeshGradient } from "@paper-design/shaders-react"
import { useMemo } from "react"
import { getShaderColors, type ShaderVariant } from "@/lib/shader-theme"

// Props interface with sensible defaults
interface ShaderBackgroundProps {
  variant?: ShaderVariant
  colors?: string[]
  wireframeColors?: string[]
  speed?: number
  wireframe?: boolean
  opacity?: number
  className?: string
  disableOnPRM?: boolean
}

export function ShaderBackground({ 
  variant = "brand", 
  speed = 0.3,
  wireframe = true,
  opacity = 0.5,
  disableOnPRM = true,
  ...props 
}: ShaderBackgroundProps) {
  // Theme resolution
  const theme = useMemo(() => getShaderColors({ variant, ...props }), [variant, props])
  
  // PRM detection (can use media query or hook)
  const prefersReducedMotion = disableOnPRM && typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false
  
  const effectiveSpeed = prefersReducedMotion ? 0.1 : speed
  const showWireframe = wireframe && !prefersReducedMotion
  
  return (
    <div 
      className={`fixed inset-0 -z-10 pointer-events-none ${props.className ?? ""}`}
      aria-hidden="true"
    >
      {/* Base color layer */}
      <MeshGradient
        className="absolute inset-0 w-full h-full"
        colors={theme.baseColors}
        speed={effectiveSpeed}
        backgroundColor={theme.backgroundColor}
      />
      
      {/* Wireframe overlay */}
      {showWireframe && (
        <MeshGradient
          className="absolute inset-0 w-full h-full opacity-60"
          colors={theme.wireframeColors}
          speed={effectiveSpeed * 0.8}
          wireframe
          backgroundColor="transparent"
        />
      )}
      
      {/* Readability scrim */}
      <div 
        className="absolute inset-0"
        style={{
          opacity,
          background: "radial-gradient(ellipse 1200px 600px at 50% 120%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.40) 50%, rgba(0,0,0,0.55) 100%)"
        }}
      />
    </div>
  )
}
```

### Theme Configuration
```ts
// lib/shader-theme.ts
export type ShaderVariant = "brand" | "dark" | "light"

export interface ShaderTheme {
  baseColors: string[]
  wireframeColors: string[]
  backgroundColor: string
}

const THEME_PRESETS: Record<ShaderVariant, ShaderTheme> = {
  brand: {
    // Derived from existing chart colors + primary/accent
    baseColors: [
      "oklch(0.08 0 0)",        // --background (dark base)
      "oklch(0.5 0.18 265)",    // --chart-1 (purple)
      "oklch(0.6 0.16 200)",    // --chart-2 (cyan)
      "oklch(0.7 0.13 85)",     // --chart-3 (warm)
      "oklch(0.58 0.18 25)",    // --chart-5 (orange)
    ],
    wireframeColors: [
      "oklch(0.08 0 0)",        // Dark base
      "oklch(0.95 0 0)",        // --foreground (light)
      "oklch(0.5 0.18 265)",    // chart-1
      "oklch(0.7 0.13 85)",     // chart-3
    ],
    backgroundColor: "oklch(0.08 0 0)",
  },
  dark: {
    // Monochrome with subtle purple accent
    baseColors: [
      "oklch(0.08 0 0)",
      "oklch(0.15 0 0)",
      "oklch(0.2 0 0)",
      "oklch(0.55 0.2 265)",
    ],
    wireframeColors: [
      "oklch(0.08 0 0)",
      "oklch(0.4 0 0)",
      "oklch(0.6 0 0)",
    ],
    backgroundColor: "oklch(0.08 0 0)",
  },
  light: {
    // Light cream with subtle color
    baseColors: [
      "oklch(0.985 0.005 85)",  // --background (cream)
      "oklch(0.94 0.008 85)",   // --secondary
      "oklch(0.7 0.13 85)",     // --chart-3
      "oklch(0.5 0.18 265)",    // --chart-1
    ],
    wireframeColors: [
      "oklch(0.985 0.005 85)",
      "oklch(0.88 0.008 85)",   // --border
      "oklch(0.65 0.015 280)",  // --ring
    ],
    backgroundColor: "oklch(0.985 0.005 85)",
  },
}

export function getShaderColors(options: {
  variant?: ShaderVariant
  colors?: string[]
  wireframeColors?: string[]
}): ShaderTheme {
  const preset = THEME_PRESETS[options.variant ?? "brand"]
  return {
    baseColors: options.colors ?? preset.baseColors,
    wireframeColors: options.wireframeColors ?? preset.wireframeColors,
    backgroundColor: preset.backgroundColor,
  }
}
```

### Layout Integration
```tsx
// app/layout.tsx (additions)
import { ShaderBackground } from "@/components/ui/shader-background"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="...">
      <body className="font-sans antialiased">
        <ShaderBackground variant="brand" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Risks / Trade-offs

### Risk: WebGL Performance on Low-End Devices
**Mitigation**: MeshGradient is already proven in hero.tsx; no additional complexity. If issues arise, add feature detection to fall back to static gradient.

### Risk: Color Combinations May Have Insufficient Contrast
**Mitigation**: Scrim overlay ensures baseline readability. QA task includes contrast checking across all dashboard sections. Opacity prop allows per-page tuning.

### Risk: Z-Index Conflicts with Existing Components
**Mitigation**: Use `-z-10` (negative index) which is below default stacking context. Existing components use positive z-index or default (0).

### Trade-off: Fixed Positioning May Cause Repaint on Scroll
**Impact**: Modern browsers handle fixed-position shaders efficiently. Benefits (consistent background) outweigh potential minor repaint cost.

### Trade-off: Opacity Scrim Darkens Entire Background
**Impact**: Necessary for readability. Alternative (per-element backdrop blur) is more expensive and causes layout issues.

## Migration Plan

### Phase 1: Implementation (This Change)
1. Create shader-theme.ts with brand/dark/light presets
2. Create shader-background.tsx component
3. Integrate into layout.tsx with variant="brand"
4. QA across all dashboard pages
5. Adjust scrim opacity if needed

### Phase 2: Optional Enhancements (Future)
- Add more variants (e.g., "mono", "warm", "cool") if requested
- Expose advanced props (intensity, density) if use cases emerge
- Create useShaderBackground hook for dynamic runtime switching
- Add Storybook stories when testing infrastructure is added

### Rollback Plan
If shader background causes performance issues or visual problems:
1. Remove `<ShaderBackground />` from layout.tsx
2. Revert to existing background via globals.css
3. Component remains available for selective use

## Open Questions

1. **Should we add a global toggle for shader on/off?**
   - Lean: No, rely on prefers-reduced-motion for accessibility
   - If users request manual toggle, add later as settings panel feature

2. **Should scrim opacity differ between light and dark mode?**
   - Initial: Use same opacity (0.5) for consistency
   - Can add variant-specific defaults if QA reveals issues

3. **Should wireframe layer speed be configurable separately?**
   - Initial: No, use `speed * 0.8` as sensible default
   - Add `wireframeSpeed` prop only if use case emerges

4. **Should we provide a `useShaderTheme()` hook for reading current colors?**
   - Initial: No, component is self-contained
   - Add if other components need to coordinate colors with shader (unlikely)

