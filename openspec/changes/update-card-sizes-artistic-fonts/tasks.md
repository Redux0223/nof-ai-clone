# Implementation Tasks

## 1. Font System Setup
- [x] Create change proposal directory structure
- [ ] 1.1 Import artistic fonts in `app/layout.tsx`
  - [ ] Add Orbitron (weights: 400, 700, 900)
  - [ ] Add Bebas Neue (weight: 400)
  - [ ] Add Rajdhani (weights: 400, 700)
  - [ ] Add Audiowide (weight: 400)
  - [ ] Add Righteous (weight: 400)
  - [ ] Configure font variables and display swap
- [ ] 1.2 Update `app/globals.css` with font variables
  - [ ] Add CSS custom properties for new fonts
  - [ ] Create utility classes (.font-tech, .font-impact, etc.)
  - [ ] Test font loading and FOUT prevention

## 2. Layout and Container Adjustments
- [ ] 2.1 Update `app/page.tsx` main layout
  - [ ] Reduce container padding: `px-6 py-8` → `px-4 py-4`
  - [ ] Adjust grid gap: `gap-8` → `gap-6` (desktop: `gap-4`)
  - [ ] Update trade feed width: `lg:grid-cols-[1fr_420px]` → `lg:grid-cols-[1fr_480px]`
  - [ ] Verify no overflow on mobile/tablet/desktop breakpoints

## 3. Main Chart Enhancements
- [ ] 3.1 Update `components/main-chart.tsx`
  - [ ] Increase card padding: `p-6` → `p-10`
  - [ ] Apply Bebas Neue to title: add `font-impact` class
  - [ ] Increase title size: `text-xl` → `text-3xl`
  - [ ] Increase button sizes: `h-9 w-9` → `h-11 w-11`
  - [ ] Update minimum height: `min-h-[350px]` → `min-h-[450px]`
  - [ ] Test chart responsiveness and logo alignment

## 4. Trade Feed Enhancements
- [ ] 4.1 Update `components/trade-feed.tsx`
  - [ ] Increase card padding: `p-5` → `p-8`
  - [ ] Increase fixed height: `h-[650px]` → `h-[750px]`
  - [ ] Apply Audiowide to tabs: add `font-electronic` class
  - [ ] Increase tab button size: `py-3` → `py-4`, `text-[10px]` → `text-xs`
  - [ ] Apply Righteous to trade items: add `font-bold-art` class
  - [ ] Increase trade text size: `text-sm` → `text-base`
  - [ ] Verify scroll behavior and content overflow

## 5. Model Cards Enhancements
- [ ] 5.1 Update `components/model-cards.tsx`
  - [ ] Update aspect ratios: `aspect-[1/1]` → `aspect-[1.2/1]` (mobile)
  - [ ] Update aspect ratios: `aspect-[5/2]` → `aspect-[3/1]` (desktop)
  - [ ] Increase icon sizes: `32px` → `48px` (mobile), `24px` → `36px` (desktop)
  - [ ] Apply Rajdhani to model names: add `font-geometric` class
  - [ ] Increase name text size: `text-[10px]` → `text-sm` (mobile)
  - [ ] Increase padding: `p-4 lg:p-3` → `p-6 lg:p-5`
  - [ ] Test grid responsiveness across breakpoints

## 6. Header Enhancements
- [ ] 6.1 Update `components/header.tsx`
  - [ ] Apply Orbitron to brand text: add `font-tech` class
  - [ ] Increase title size if applicable
  - [ ] Test alignment with theme toggle

## 7. Crypto Ticker Enhancements
- [ ] 7.1 Update `components/crypto-ticker.tsx`
  - [ ] Apply Rajdhani or Audiowide to crypto symbols
  - [ ] Increase text sizes proportionally
  - [ ] Test scrolling animation performance

## 8. Visual Enhancement Styles
- [ ] 8.1 Update `app/globals.css` with enhanced effects
  - [ ] Increase card border width: `border-2` → `border-3` where appropriate
  - [ ] Add enhanced box shadow styles (.enhanced-card)
  - [ ] Update hover transform: `scale(1.1)` → `scale(1.15)` in breathe animation
  - [ ] Add text-shadow to highlight elements in dark mode
  - [ ] Test shadow performance on low-end devices

## 9. Responsive Testing
- [ ] 9.1 Mobile viewport (<768px)
  - [ ] Verify cards don't overflow
  - [ ] Verify fonts scale appropriately (75-85%)
  - [ ] Test touch targets (min 44x44px)
- [ ] 9.2 Tablet viewport (768px-1024px)
  - [ ] Verify layout stacking
  - [ ] Test font readability at medium sizes
- [ ] 9.3 Desktop viewport (>1024px)
  - [ ] Verify full enhancement is visible
  - [ ] Test chart zoom with new dimensions
  - [ ] Verify no horizontal scroll

## 10. Performance and Compatibility
- [ ] 10.1 Font loading optimization
  - [ ] Verify display: 'swap' on all fonts
  - [ ] Check font file sizes in network tab
  - [ ] Test FOUT/FOIT behavior
- [ ] 10.2 Browser compatibility
  - [ ] Test Chrome, Firefox, Safari, Edge
  - [ ] Verify CSS custom properties work
  - [ ] Test theme transitions with new styles
- [ ] 10.3 Accessibility audit
  - [ ] Verify contrast ratios (WCAG AA)
  - [ ] Test keyboard navigation
  - [ ] Verify screen reader compatibility with new fonts

## 11. Documentation and Cleanup
- [ ] 11.1 Update any inline documentation
- [ ] 11.2 Take before/after screenshots
- [ ] 11.3 Validate with `openspec validate update-card-sizes-artistic-fonts --strict`

