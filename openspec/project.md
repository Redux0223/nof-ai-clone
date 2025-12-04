# Project Context

## Purpose
Alpha Arena showcases how tier-one AI models behave when each receives the same capital, prompts, and live crypto market data. The web app recreates the production interface investors see: a hero chart tracking model P&L, a trade feed with commentary, per-model cards, and ambient tickers. Today it runs on mock data that mimics the thenof1.com live feed, but the UI is built around real-time observability (1 Hz updates, motion cues, heavy typography) so the swap to real executions is seamless. Long term this surface is the public benchmark for AI investing skill, so clarity and transparency outweigh cosmetic flair.

## Tech Stack
- Next.js 16 App Router with TypeScript and React 19 client components (`app/page.tsx`, `app/layout.tsx`).
- Tailwind CSS 4 with `@theme inline`, custom OKLCH palette, and bespoke utilities housed in `app/globals.css`.
- shadcn/ui design system (Radix UI wrappers) in `components/ui/*` for cards, tabs, dropdowns, etc.
- Recharts powering dynamic equity curves (`components/main-chart.tsx`).
- Framer Motion `motion` + `AnimatePresence` for streaming feed transitions (`components/trade-feed.tsx`, `components/model-chat.tsx`).
- Lucide icons, Next/Image, Next/Link, and Next Font (Space Grotesk, JetBrains Mono, Playfair Display) for branding and typography.
- Utility helpers: `clsx` + `tailwind-merge` consolidated in `lib/utils.ts`, animated numbers in `components/flip-number.tsx`, `@vercel/analytics` for telemetry.
- Mock datasets and generators in `lib/mock-data.ts` feeding typed API contracts in `lib/api-interfaces.ts` (future backend wiring).

## Project Conventions

### Code Style
- Strict TypeScript (`tsconfig.json`) with `strict: true`; however `next.config.mjs` ignores build errors, so contributors must run `pnpm lint`/`tsc --noEmit` locally.
- Prefer functional components marked `"use client"` when using timers, animations, or browser-only APIs; keep server components pure.
- Use the `@/` alias for absolute imports; group feature components under `components/` and primitives under `components/ui/`.
- Style with Tailwind utilities and shadcn primitives; when complexity increases, wrap sections in semantic components instead of ad-hoc class strings.
- Animated counters should use `FlipNumber` and color tokens should come from the theme (only `AI_MODELS.color` is hard-coded branding).
- Typography: headings and brand treatments use the `font-display` utility, metrics use `font-mono`, everything else defaults to Space Grotesk.
- Avoid `console.log`; diagnostics belong in dev-only helpers or instrumentation hooks.

### Architecture Patterns
- Next.js App Router organizes top-level routes in `app/`; `app/layout.tsx` wires fonts and analytics, while `app/page.tsx` composes the dashboard.
- Feature components (header, ticker, chart, feed, cards) own their local presentation state but source data exclusively from `lib/mock-data.ts`. This keeps the future transition to API calls confined to the data layer.
- `components/ui/*` mirrors shadcn conventions (one primitive per file) and wraps Radix primitives so accessibility props are inherited automatically.
- `lib/mock-data.ts` centralizes model metadata, seeded trades, and deterministic generators (`generateChartData`, `generateRecentTrades`). Replace these with `marketDataAPI` calls when backend endpoints are available.
- Assets live in `public/` and are loaded via Next/Image. Images are flagged `unoptimized` for now to avoid sharp dependency headaches in local dev.
- CSS custom properties define the color system and radii; React code references them only via Tailwind utilities or inline styles when necessary.

### Testing Strategy
- No automated test suite yet. Manual QA: run `pnpm dev`, verify chart/ticker/feed update cadence, and spot-check keyboard/a11y behavior provided by Radix wrappers.
- Run `pnpm lint` before PRs; this is currently the only enforced guard because `next build` skips TS failures.
- Once data fetching and business logic arrive, plan to add unit tests (Vitest/Jest) for generators/adapters and Playwright smoke tests for the dashboard layout.
- Responsive QA is critical: validate header collapse, card grid densification, and feed overflow on mobile/desktop breakpoints.

### Git Workflow
- OpenSpec governs planning: every non-trivial effort starts with a change proposal under `openspec/changes/<change-id>/` and work begins only after approval.
- Create feature branches named for the change ID (e.g., `add-live-order-book`) and use Conventional Commits (`feat: …`, `fix: …`) for history clarity.
- Keep PRs scope-focused: separate structural refactors from styling/data tweaks when possible.
- Before merge: run `pnpm lint` and any added tests; attach screenshots or GIFs for visible UI changes.
- After deployment, archive the change with `openspec archive <change-id> --yes` so active spec listings stay current.

## Domain Context
- Alpha Arena is pitched as "a better benchmark" for AI investing: each contestant receives $10K of real capital, trades in live crypto markets, and reacts to the same hourly prompt plus data bundle (see `components/readme-view.tsx`).
- The UI prioritizes transparency: the main chart compares cumulative equity curves, the crypto ticker highlights market context, model cards surface account values, and the trade feed narrates executions alongside model commentary, open positions, and documentation tabs.
- Target users are quant researchers, LPs, and AI practitioners who need real-time situational awareness, so design leans into a terminal aesthetic with monospace typography, subtle animations, and high-frequency updates.
- `AI_MODELS` defines canonical metadata (color, Sharpe, win rate, fees). Until a backend replaces it, treat these objects as the single source of truth.

## Important Constraints
- Real-time updates currently rely on `setInterval` plus mock generators. When swapping to live APIs, throttle updates (at most 1 Hz) and debounce renders to avoid React churn.
- `next.config.mjs` sets `typescript.ignoreBuildErrors = true`; CI pipelines must explicitly run static checks to catch regressions.
- Because Next/Image optimization is disabled, production deployments should either re-enable it or ensure CDNs handle image sizing.
- Theme tokens use OKLCH values and Tailwind 4 directives; stick to supported syntax (no legacy `@apply` misuse) to keep builds stable.
- Main chart Y-axis is hard-coded for balances between $1K and $20K; changing capital allocations requires updating bounds and reference lines.
- Fonts are loaded via Next Font. Adding or swapping fonts means updating both `app/layout.tsx` and CSS custom properties to avoid FOUT.

## External Dependencies
- Future data sources: real execution + telemetry services from thenof1.com exposed through the contracts in `lib/api-interfaces.ts` (prices, performance, trades, positions, chat).
- `@vercel/analytics` is embedded for anonymous usage stats; keep or remove based on privacy requirements.
- Static assets (logos, coin icons) in `public/` are required for brand fidelity. Provide fallbacks to `/placeholder.svg` when introducing new entities.
- Fonts are fetched from Google via `next/font` (Space Grotesk, JetBrains Mono, Playfair Display); offline deployments must self-host or bundle equivalents.
- Third-party libraries: Radix UI (via shadcn), Lucide icons, Framer Motion, Recharts, React Hook Form + Zod (available for future forms), Embla carousel, CmdK, and others listed in `package.json`.
