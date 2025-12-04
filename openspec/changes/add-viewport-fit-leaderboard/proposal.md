## Why
The leaderboard landing experience should be digestible at a glance without page-level vertical scrolling. Only inner modules (e.g., Completed Trades) may scroll. This improves focus and aligns with the design intent.

## What Changes
- Make `/leaderboard` viewport-fit: no vertical page scroll on desktop.
- Constrain layout to the viewport height; enable scrolling only inside designated modules.
- Move the bar chart into the Advanced tab to reduce initial vertical footprint.
- Make table content scrollable within its card.

## Impact
- Affected specs: `ui-layout`
- Affected code: `app/leaderboard/page.tsx`, possibly minor CSS/utility usage.

