# Theme System Specification

## ADDED Requirements

### Requirement: Shader Theme Configuration
The system SHALL provide centralized shader theme configuration that maps color variants to OKLCH-based color palettes.

#### Scenario: Define theme variants
- **WHEN** the shader theme module is imported
- **THEN** the module SHALL export a `ShaderVariant` type including "brand", "dark", and "light"
- **AND** each variant SHALL have a corresponding color preset

#### Scenario: Resolve brand variant
- **WHEN** `getShaderColors({ variant: "brand" })` is called
- **THEN** the function SHALL return base colors derived from OKLCH chart colors
- **AND** base colors SHALL include at least 4 colors spanning purple, cyan, warm, and orange tones
- **AND** wireframe colors SHALL include dark base, light foreground, and accent colors
- **AND** background color SHALL be `oklch(0.08 0 0)` (dark background)

#### Scenario: Resolve dark variant
- **WHEN** `getShaderColors({ variant: "dark" })` is called
- **THEN** the function SHALL return monochrome colors with subtle accent
- **AND** base colors SHALL use low-chroma neutrals (0.08 to 0.2 lightness)
- **AND** wireframe colors SHALL use mid-range neutrals
- **AND** background color SHALL be `oklch(0.08 0 0)`

#### Scenario: Resolve light variant
- **WHEN** `getShaderColors({ variant: "light" })` is called
- **THEN** the function SHALL return light cream colors with subtle warmth
- **AND** base colors SHALL use high-lightness OKLCH values (0.94 to 0.985)
- **AND** wireframe colors SHALL use border and ring colors
- **AND** background color SHALL be `oklch(0.985 0.005 85)` (cream background)

#### Scenario: Override with custom colors
- **WHEN** `getShaderColors({ variant: "brand", colors: customArray })` is called
- **THEN** the function SHALL return the custom colors for baseColors
- **AND** wireframe colors SHALL remain from the preset
- **AND** background color SHALL remain from the preset

#### Scenario: Override wireframe colors
- **WHEN** `getShaderColors({ variant: "brand", wireframeColors: customArray })` is called
- **THEN** the function SHALL return the custom colors for wireframeColors
- **AND** base colors SHALL remain from the preset
- **AND** background color SHALL remain from the preset

### Requirement: Shader Theme TypeScript Interface
The shader theme module SHALL export TypeScript types for theme configuration.

#### Scenario: Define ShaderTheme type
- **WHEN** a developer imports from shader-theme module
- **THEN** TypeScript SHALL provide a `ShaderTheme` interface
- **AND** ShaderTheme SHALL include `baseColors: string[]`
- **AND** ShaderTheme SHALL include `wireframeColors: string[]`
- **AND** ShaderTheme SHALL include `backgroundColor: string`

#### Scenario: Define ShaderVariant type
- **WHEN** a developer imports ShaderVariant
- **THEN** TypeScript SHALL restrict values to "brand" | "dark" | "light"
- **AND** TypeScript SHALL prevent invalid variant strings

### Requirement: Shader Theme OKLCH Integration
The shader theme configuration SHALL use OKLCH color values consistent with the global CSS design system.

#### Scenario: Source colors from globals.css
- **WHEN** theme presets are defined
- **THEN** colors SHALL use OKLCH syntax matching CSS custom properties
- **AND** chart colors SHALL align with `--chart-1` through `--chart-6`
- **AND** neutral colors SHALL align with `--background`, `--foreground`, `--border`, `--ring`

#### Scenario: Maintain color coherence
- **WHEN** multiple theme variants are used across pages
- **THEN** colors SHALL maintain visual coherence with the global palette
- **AND** brand variant SHALL use the most vibrant colors
- **AND** light variant SHALL use high-lightness, low-chroma colors
- **AND** dark variant SHALL use low-lightness, low-chroma colors

### Requirement: Shader Theme Documentation
The shader theme module SHALL include JSDoc comments documenting color selection rationale.

#### Scenario: Document color sources
- **WHEN** a developer reads the shader-theme.ts file
- **THEN** comments SHALL indicate which CSS custom properties each color derives from
- **AND** comments SHALL explain the visual intent of each variant (e.g., "monochrome", "vibrant")

#### Scenario: Document extension pattern
- **WHEN** a developer wants to add a new variant
- **THEN** comments SHALL provide guidance on how to extend THEME_PRESETS
- **AND** comments SHALL recommend color count and chroma/lightness ranges

