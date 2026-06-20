# PMOS Companion — Feature Flags & Coming Soon Report

**Date:** June 20, 2026  
**Based on:** Feature Compliance Audit (June 20, 2026) — items marked ⚠️ PARTIALLY IMPLEMENTED or 🐛 IMPLEMENTED BUT BROKEN for AI-dependent surfaces.

---

## 1. Features Hidden (default: all disabled)

| Feature | Flag | Audit status | User-facing replacement |
|---------|------|--------------|-------------------------|
| **Sakhi Chat** (full tab) | `VITE_FEATURE_CHAT` | 🐛 BROKEN without API key; language detection gaps | Full-page `ComingSoonCard` on Chat tab |
| **Weekly AI Insight** (Home) | `VITE_FEATURE_WEEKLY_INSIGHTS` | 🐛 BROKEN — `/api/weekly-insight` needs Anthropic | `ComingSoonCard` in Insights section |
| **Myth Fact-Checker** (Chat modal) | `VITE_FEATURE_MYTH_CHECKER` | 🐛 BROKEN — `/api/myth-check` needs API key | Myth button hidden; no modal, no errors |
| **AI Doctor Report** (Home + Quiz) | `VITE_FEATURE_AI_REPORTS` | 🐛 BROKEN — `/api/health-story` needs API key | `ComingSoonCard` replaces generate CTA |

**Also suppressed when all AI flags are off:**
- `AiStatusBanner` — no “Backend offline” / “AI not configured” alerts shown to users

---

## 2. Files Changed

| File | Change |
|------|--------|
| `src/config/featureFlags.js` | **New** — `FEATURE_FLAGS` + `hasAnyAiFeature()` |
| `src/components/shared/ComingSoonCard.jsx` | **New** — reusable premium placeholder |
| `src/index.css` | `.coming-soon-*` styles (blush gradient, sparkle icon, badge) |
| `src/i18n/locales/en.json` | `comingSoon.*` copy for all four features |
| `src/App.jsx` | `AiStatusBanner` only when any AI feature enabled |
| `src/components/chat/ChatTab.jsx` | Gate → `ComingSoonCard` or `ChatTabActive` |
| `src/components/chat/ChatComposer.jsx` | Conditional myth-check button |
| `src/components/home/HomeTab.jsx` | Gate weekly insight + doctor report CTA |
| `src/components/quiz/QuizScreen.jsx` | Gate quiz result report generation card |
| `.env.example` | Documented `VITE_FEATURE_*` variables |

---

## 3. Feature Flags Created

Defined in `src/config/featureFlags.js`:

```js
FEATURE_FLAGS = {
  CHAT:              VITE_FEATURE_CHAT              // default: false
  WEEKLY_INSIGHTS:   VITE_FEATURE_WEEKLY_INSIGHTS   // default: false
  MYTH_CHECKER:      VITE_FEATURE_MYTH_CHECKER      // default: false
  AI_REPORTS:        VITE_FEATURE_AI_REPORTS        // default: false
}
```

**Enable for production demo** (requires `ANTHROPIC_API_KEY` + running backend):

```bash
# Add to .env (Vite reads VITE_ prefixed vars)
VITE_FEATURE_CHAT=true
VITE_FEATURE_WEEKLY_INSIGHTS=true
VITE_FEATURE_MYTH_CHECKER=true
VITE_FEATURE_AI_REPORTS=true
```

Restart `npm run dev` after changing flags.

---

## 4. Features Still Active

These passed the compliance audit as fully functional (local-first, no AI required):

| Area | Features |
|------|----------|
| **Home** | Greeting, risk hero (quiz score), cycle strip, region tips, quick logs, Myth of the Day (static), Talk to Sakhi nav (opens Coming Soon tab) |
| **Quiz** | Full adaptive flow, scoring, risk results, start tracking CTA |
| **Tracker** | Period, sleep, weight, mood, metabolic logs; calendars; charts; local insights |
| **Androgen** | Weekly check-in wizard, Face SVG, trend charts |
| **Care** | Journey tracker, Myth Deck swipe game, cycle visualizer, clinics, tests |
| **Settings** | Theme, language, region, simple language, reset data |
| **Shell** | Bottom nav (all 6 tabs), header, theme toggle, PWA shell |

**Intentionally not hidden** (working without AI):
- Myth Deck (`CareTab`) — fully implemented swipe UI with local scoring
- Myth of the Day — static content from `constants/myths.js`
- Doctor Report **screen** + PDF — only reachable when `VITE_FEATURE_AI_REPORTS=true` and API succeeds

---

## Design: ComingSoonCard

- Soft blush gradient background (`--brand-gradient-soft`)
- Sparkle icon in rose-tinted orb
- Uppercase **Coming Soon** badge
- Title + short description (i18n keys)
- No loading spinners, no error states, no retry buttons

---

## Rationale

Per audit, AI features fail with **503** when `ANTHROPIC_API_KEY` is missing and previously showed error banners, skeleton loaders, and retry UI. Hiding incomplete AI surfaces behind a polished Coming Soon experience ensures judges and users only see **100% reliable** functionality during demo, while navigation and layout remain unchanged.
