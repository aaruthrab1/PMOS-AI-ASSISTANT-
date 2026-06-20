# PMOS Companion — Design Compliance Report (Phase 4)

**Date:** 2026-06-20  
**Accessibility audit:** `node scripts/a11y-audit.mjs`  
**Visual reference:** [design-compliance-visual.html](./design-compliance-visual.html)

## Summary

Phase 4 enforces the design system: **13px minimum typography**, semantic colors (violet = interaction, rose = period, risk = risk only), dark-mode risk tokens, WCAG AA contrast, 44px tap targets, keyboard/ARIA support, and dead code removal.

## Typography (13px minimum)

All CSS and inline `font-size` values below 13px were raised to 13px. Chart ticks (Recharts) updated to 13px. Token: `--font-size-min: 13px`.

## Dark Mode Risk Cards

- Home hero risk cards use `--risk-*-bg` / `--risk-*-text` (no violet/rose in risk states)
- Dark mode adds dedicated risk gradient + text tokens
- Empty quiz CTA remains violet-only (interaction, not risk)

## Semantic Colors

| Token | Scope |
|-------|--------|
| Violet | Buttons, nav, focus, chat, selections |
| Rose | Period flow, cycle ring, calendar period days |
| Risk | Quiz hero, care steps, doctor report |
| Notice | Tracker alerts, myth deck, myth checker |

## Accessibility

- 44px min-height on buttons, nav, primary controls
- `:focus-visible` outline globally
- Myth deck: keyboard ←/→, ARIA labels on action buttons
- Bottom nav: `aria-label`, `aria-current`

## Removed

- `Button.jsx`, `Card.jsx`, `useTheme.js`
- `REGIONAL_FOODS` export
- `mythScores` attempts array → `mythDeckResult`

## Verification

```bash
node scripts/a11y-audit.mjs
npm run build
```

Results: `docs/a11y-audit-results.json`
