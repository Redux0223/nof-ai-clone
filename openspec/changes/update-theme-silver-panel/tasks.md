## 1. Implementation
- [x] 1.1 Define `silver-panel` token set in `app/globals.css` using OKLCH neutrals and silver accents (`--background`, `--foreground`, `--card`, `--popover`, `--muted`, `--border`, `--ring`, `--accent`, and foreground companions).
- [x] 1.2 Set `ThemeProvider` default theme (dark appearance) and lock to `silver-panel` tokens; avoid changing motion/interaction configs.
- [x] 1.3 Verify shadcn/ui primitives consume tokens without local overrides (button, card, tabs, dropdown, popover, table, input).
- [x] 1.4 Update `components/main-chart.tsx` palette to neutral lines and subtle silver/white highlight; preserve animations.
- [x] 1.5 Update `components/crypto-ticker.tsx` to silver/white on black with low‑chroma accent where needed.
- [x] 1.6 Ensure contrast ratios: text ≥ 4.5:1, essential UI glyphs ≥ 3:1 on their backgrounds.
- [x] 1.7 Run visual QA on `/`, `/leaderboard`, `/models/[slug]`, `/demo`, `/waitlist` using Chrome MCP; capture desktop/mobile screenshots.
- [x] 1.8 Document token ranges and extension guidance in README (OKLCH ranges for neutral/silver).
- [x] 1.9 Lint and smoke test (`pnpm lint`; manual interaction checks). 

## 2. Validation
- [x] 2.1 Validate proposal: `openspec validate update-theme-silver-panel --strict`.
- [ ] 2.2 Run shadcn MCP UI audit checklist to confirm primitives match tokens.
- [ ] 2.3 After deploy, archive the change with `openspec archive update-theme-silver-panel --yes`.


