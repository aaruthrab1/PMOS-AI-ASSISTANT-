# PMOS Companion — Color System Redesign Report

**Date:** June 20, 2026  
**Goal:** Shift from purple SaaS dashboard aesthetic to premium women's health (Flo / Clue / Natural Cycles style).

---

## Before → After Summary

| Metric | Before | After | Change |
|--------|--------|-------|--------|
| Hard purple hex values in CSS | `#7B6EF6`, `#9D7BF7`, `#F5F0FF` | Removed from surfaces | **−100% harsh purples** |
| Purple/violet references in `index.css` | ~152 | ~41 (interactive only) | **−73%** |
| Inline `violet` in JSX components | 12 files | 0 files | **−100%** |
| Primary emotional color | Violet `#7B6EF6` | Soft Rose `#D4637F` | Brand shift |
| Page background mesh | Blush → **lilac fade** | Blush → **warm white** | No purple wash |

Risk colors (`--risk-*`, `--notice-*`) are **unchanged**.

---

## New Design Token Hierarchy

### Primary Brand (emotional surfaces)

| Token | Light | Purpose |
|-------|-------|---------|
| `--brand-rose` | `#D4637F` | Soft rose pink — heroes, charts, wellness |
| `--brand-rose-deep` / `--rose-500` | `#BE185D` | Text on blush, badges, labels |
| `--brand-rose-soft` / `--rose-400` | `#F48FB1` | Accents, gradients |
| `--brand-blush` | `#FFF5F8` | Warm blush background |
| `--brand-blush-mid` / `--rose-100` | `#FDE8F0` | Cards, empty states, insight panels |
| `--brand-gradient` | Rose → soft rose | Hero cards, user bubbles, CTAs on pink surfaces |
| `--brand-gradient-soft` | Blush → white | Insight cards, wellness panels |

**Evidence:** `src/index.css` lines 7–48

### Secondary (interactive only)

| Token | Light | Purpose |
|-------|-------|---------|
| `--lavender-500` | `#9B8EC4` | Buttons, nav active, focus, toggles |
| `--lavender-400` | `#B5A8D8` | Button gradient end, hover |
| `--lavender-100` | `#F3EFF9` | Selected pills, ghost hover |
| `--interactive-gradient` | Lavender gradient | `.btn-primary`, send FAB, composer |
| `--violet-*` | Aliases → lavender | Backward compat for CSS classes |

**Evidence:** `src/index.css` lines 35–48

### Neutrals

| Token | Value | Purpose |
|-------|-------|---------|
| `--neutral-warm-white` / `--bg-base` | `#FFFBFC` | App background |
| `--neutral-soft-gray` / `--text-secondary` | `#7A7284` | Body secondary text |
| `--text-primary` | `#2D1F2A` | Warm near-black (was `#1A1225`) |

---

## Color Role Map by Screen

### Home
| Element | Before | After |
|---------|--------|-------|
| Empty hero card | Violet gradient | `--brand-gradient` (rose) |
| Insight card | Lilac-tinted white | `--brand-gradient-soft` |
| Insight badge | Violet/lilac mix | Blush gradient + rose text |
| Quick-log active border | Violet glow | Rose glow |
| Moon icon | Violet | Rose |
| Energy picker (interactive) | Violet | Lavender |

**Files:** `src/index.css` (`.home-*`), `src/components/home/HomeTab.jsx`

### Quiz
| Element | Before | After |
|---------|--------|-------|
| Question counter | Violet | Rose (content label) |
| Progress bar | Violet gradient | Rose `--brand-gradient` |
| Answer scale (interactive) | Violet | Lavender |
| Back button | Violet | Lavender |

**Files:** `src/index.css` (`.quiz-progress-*`), `src/components/quiz/QuizScreen.jsx`

### Tracker
| Element | Before | After |
|---------|--------|-------|
| Period flow chips | Rose | Rose (unchanged) |
| Chart lines/bars | Violet | Rose |
| Sliders / toggles | Violet | Lavender |
| Sleep avg stat | Violet | Rose |

**File:** `src/components/tracker/TrackerTab.jsx`

### Androgen
| Element | Before | After |
|---------|--------|-------|
| Trend charts | Violet | Rose |
| Summary card | Violet-100 | `--brand-blush-mid` |
| Back / yes-no / sliders | Violet | Lavender |

**Files:** `src/components/androgen/AndrogenTrends.jsx`, `AndrogenCheckin.jsx`

### Care
| Element | Before | After |
|---------|--------|-------|
| Clinic tags | Violet | Blush + rose |
| Cycle follicular phase | Violet-100 | Lavender-100 (lilac accent) |
| Cycle ovulation | Violet-500 | `--brand-rose` |
| Journey completed steps | Violet | Rose |
| Myth deck score | Violet | Rose |

**Files:** `CycleVisualizer.jsx`, `JourneyTracker.jsx`, `CareTab.jsx`, `index.css` (`.myth-deck-*`)

### Chat (Sakhi)
| Element | Before | After |
|---------|--------|-------|
| Chat background | Rose + **violet** radial | Rose only |
| User bubble | 3-stop purple gradient | `--brand-gradient` |
| Voice card accent | Violet | Rose |
| Sakhi name label | Violet | Rose |
| Send button / nav | Violet | Lavender (interactive) |
| Memory banner | Violet+rose | Blush + rose |

**File:** `src/index.css` (`.sakhi-*`, `.bubble-user`, `.chat-send-fab`)

### Settings
| Element | Before | After |
|---------|--------|-------|
| Section icons | Violet | Lavender |
| Region picker / toggle | Violet | Lavender |

**File:** `src/components/shared/SettingsModal.jsx`

### PDF Export
| Element | Before | After |
|---------|--------|-------|
| Header bar | RGB(123,110,246) | RGB(212,99,127) |
| Section titles | Violet | Brand rose |
| Table headers | Violet | Brand rose |
| Alt rows | Lilac `#F8F7FF` | Blush `#FFF5F8` |

**File:** `src/utils/pdfGenerator.js`

---

## Gradients Removed

| Removed | Replaced with |
|---------|---------------|
| `linear-gradient(145deg, #7B6EF6, #9D7BF7, #A78BFA)` | `--brand-gradient` |
| `linear-gradient(145deg, #1A1225, #2D1F4E)` (report card) | Warm rose-tinted `#2D1F2A → #3D2430` |
| `#FFFBFE → #FDE8F5 → #F5F0FF` mesh | `#FFFBFC → #FFF0F5 → #FFF5F8` |
| Violet ambient orbs | Rose ambient orbs |

---

## Accessibility Notes

- **Rose on white:** `#BE185D` on `#FFFBFC` ≈ **5.8:1** (WCAG AA ✓)
- **Lavender on white:** `#9B8EC4` on `#FFFBFC` ≈ **3.2:1** — used for **interactive accents only**, not body text
- **Body text:** `#2D1F2A` on warm white ≈ **14:1** (AAA ✓)
- **Risk cards:** unchanged semantic greens/ambers/reds
- **Focus rings:** lavender `--lavender-500` at 2px offset (keyboard nav preserved)
- **Minimum font:** 13px unchanged

---

## Files Changed

| File | Change |
|------|--------|
| `src/index.css` | Full token system + 60%+ violet reduction |
| `tailwind.config.js` | Brand/lavender/neutral Tailwind aliases |
| `src/components/home/HomeTab.jsx` | Rose icons, lavender energy picker |
| `src/components/quiz/QuizScreen.jsx` | Rose labels, lavender answers |
| `src/components/tracker/TrackerTab.jsx` | Rose charts, lavender controls |
| `src/components/androgen/*.jsx` | Rose data, lavender controls |
| `src/components/care/*.jsx` | Rose journey/cycle, blush tags |
| `src/components/shared/SettingsModal.jsx` | Lavender interactive |
| `src/utils/pdfGenerator.js` | Rose PDF branding |

---

## Visual Identity (One Line)

**Soft blush canvas + rose emotional surfaces + lavender interactive accents** — reads as a women's wellness companion, not a developer dashboard.
