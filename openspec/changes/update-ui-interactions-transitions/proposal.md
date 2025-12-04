## Why
We need to significantly elevate perceived quality and interactivity without altering existing page structures. The core principle is smooth transitions: state changes should feel fluid with clear hover/focus feedback, accessible states, and tasteful entrance animations—critical for a real‑time market surface.

### Scope surfaces (observed interactive touchpoints)
- Header: nav links, external links, dropdown trigger (`components/header.tsx`)
- Crypto Ticker: scrolling price items (`components/crypto-ticker.tsx`)
- Main Chart: view/time toggle buttons (`components/main-chart.tsx`)
- Trade Feed: tabs, per‑row hover/entrance, filter `Select` (`components/trade-feed.tsx`)
- Model Cards: grid cards linking to model pages (`components/model-cards.tsx`)
- Model Chat: expand/collapse affordance (`components/model-chat.tsx`)
- Positions View: table rows + small `VIEW` buttons (`components/positions-view.tsx`)
- Leaderboard: tabs + sortable table rows/links (`app/leaderboard/page.tsx`)
- Model Detail: breadcrumb links, stat cards, tables (`app/models/[slug]/page.tsx`)
- Waitlist: inputs, select, submit button (`app/waitlist/page.tsx`)

## What Changes
- Add default transitions to interactive primitives: transition-colors/opacity/transform, duration‑200–300, ease‑in‑out.
- Hover transforms: subtle lift (hover:-translate-y-1/2) for cards; CTA buttons hover:scale-105; hover:shadow amplify.
- State-aware styling: focus-visible rings; disabled opacity/cursor; active scale (active:scale-95) where appropriate.
- Graceful entrances: fade/slide with stagger for lists (trade feed rows, model cards) using Framer Motion where already present; CSS keyframes fallback only if needed.
- Introduce optional shadcn primitives to polish UX (Tooltip/HoverCard, Skeleton, Toast/Sonner) without changing component props.
- Minimal intrusion: DOM structure unchanged; only className-level edits and existing shadcn wrappers.

## Impact
- Affected specs: `ui-interactions`
- Affected code: `components/*` (header, main-chart controls, model-cards, trade-feed, model-chat, positions-view), `app/*` (leaderboard/models/waitlist), `app/globals.css` (tiny utility additions if required).
- No data-layer or routing changes. No breaking component APIs.


