# Add Shader Background System

## Why

The project currently has a beautiful shader-based background in `components/ui/hero.tsx` using `@paper-design/shaders-react` (MeshGradient + PulsingBorder), but this is isolated to a single demo component. To achieve a cohesive, modern visual identity across the Alpha Arena dashboard, we need to extract and systematize this shader background so it can be applied globally or per-page with theme-aware color palettes that align with the existing OKLCH design system.

The current implementation mixes background rendering with unrelated UI (header, hero text, badges), making it non-reusable. Extracting it into a dedicated component will:
- Enable consistent visual branding across all pages
- Provide theme integration (light/dark mode support via existing CSS variables)
- Improve code organization and maintainability
- Support accessibility (prefers-reduced-motion, text readability overlays)

## What Changes

- **Create `components/ui/shader-background.tsx`**: A standalone client component that renders dual-layer MeshGradient (base color layer + optional wireframe overlay) with a subtle radial gradient scrim for text readability
- **Create `lib/shader-theme.ts`**: Centralized theme configuration mapping color variants (`brand`, `dark`, `light`) to OKLCH-based color arrays, sourced from existing CSS custom properties
- **Integrate into `app/layout.tsx`**: Mount ShaderBackground as the global background layer with `fixed` positioning, `pointer-events-none`, and negative z-index to stay behind all content
- **Document component API**: Clear props for variant selection, speed control, wireframe toggle, opacity adjustment, and prefers-reduced-motion support

### Component API Surface
```tsx
<ShaderBackground
  variant="brand" | "dark" | "light"  // Theme preset
  colors?: string[]                    // Override base colors
  wireframeColors?: string[]           // Override wireframe colors
  speed?: number                       // Animation speed (default 0.3)
  wireframe?: boolean                  // Enable wireframe layer (default true)
  opacity?: number                     // Scrim opacity for readability (0-1)
  className?: string                   // Additional styling
  disableOnPRM?: boolean               // Respect prefers-reduced-motion (default true)
/>
```

## Impact

### Affected Capabilities
- **New**: `ui-components` (shader-background capability)
- **New**: `theme-system` (shader theme configuration)

### Affected Code
- **New files**:
  - `components/ui/shader-background.tsx` (~120 lines)
  - `lib/shader-theme.ts` (~80 lines)
- **Modified files**:
  - `app/layout.tsx` (add ShaderBackground import and render)
  - `app/globals.css` (potentially add shader-specific utilities if needed)
- **Reference file** (no changes, used as source):
  - `components/ui/hero.tsx` (existing shader implementation)

### Dependencies
- Already installed: `@paper-design/shaders-react@^0.0.60`
- Already available: Framer Motion (optional for future enhancements)

### Breaking Changes
None. This is purely additive. The existing `hero.tsx` component remains unchanged and can be refactored separately if desired.

### Migration Path
After implementation:
1. Global background automatically applies via layout
2. Pages can override by rendering additional ShaderBackground with different variants
3. Optional: Remove duplicate shader code from hero.tsx in a follow-up refactor (out of scope for this change)

## Success Criteria

- [ ] ShaderBackground component renders dual MeshGradient layers
- [ ] Theme variants (`brand`, `dark`, `light`) map to OKLCH color system
- [ ] Global mounting in layout.tsx with correct z-index and pointer-events
- [ ] Text content remains readable with scrim overlay
- [ ] Respects `prefers-reduced-motion` (reduces speed or disables wireframe)
- [ ] No SSR hydration mismatches
- [ ] Component is documented with JSDoc comments and prop descriptions
- [ ] Manual QA confirms visual consistency across dashboard pages

## Non-Goals (Deferred)

- Refactoring `hero.tsx` to remove duplicate shader code (can be done later)
- Adding Storybook stories (no testing infrastructure yet per project.md)
- Advanced props like density, intensity, custom noise functions (YAGNI)
- Dynamic runtime theme switching via hook (add if requested)
- Performance profiling on low-end devices (no current performance requirements)

