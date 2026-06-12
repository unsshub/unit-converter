# Unit Converter Web App — Product Requirements Document

**Date:** 2026-06-12  
**Status:** Draft  
**Author:** AI Architect (via brainstorming session)

---

## 1. Product Overview

A single-page web application for instant unit conversion across the 8 most-used categories. No page reloads, no server round-trips for conversions. Deployable to any static host (GitHub Pages, Netlify, etc.). Works offline after first load via Service Worker.

**Core value proposition:** Type a number → see results instantly. Zero-wait UX matching the speed of unitconverters.net, rebuilt as a modern SPA with full RTL/Arabic support.

---

## 2. Architecture

**Pattern:** Static SPA — single HTML file + vanilla JS + CSS. No framework, no build step, no backend.

**Conversion model:** All units defined by their conversion factor relative to a single SI base unit per category. Conversion formula: `result = value × from_factor / to_factor`. Temperature uses direct formula lookup (not factor-based).

**Currency:** Live exchange rates fetched from a free REST API (`open.er-api.com` or `exchangerate-api.com` free tier). Rates cached in `localStorage` with 30-minute TTL. Stale rates shown with "last updated" timestamp.

**Offline:** Service Worker caches the app shell. Conversion factors embedded in JS (always available offline). Currency falls back to last cached rates.

---

## 3. Feature Map

### 3.1 Quick Convert (Homepage Default)

16–20 common conversion pairs displayed in a 2-column grid. Each row shows the pair name, input field, and instant result.

| Pair | Pair |
|------|------|
| cm ↔ inches | inches ↔ cm |
| kg ↔ lbs | lbs ↔ kg |
| °C ↔ °F | °F ↔ °C |
| mm ↔ inches | inches ↔ mm |
| m ↔ feet | feet ↔ m |
| km ↔ miles | miles ↔ km |
| cm ↔ feet | feet ↔ cm |
| g ↔ oz | oz ↔ g |
| L ↔ gal (US) | gal (US) ↔ L |
| mph ↔ kph | kph ↔ mph |

### 3.2 Category Converters

| Category | Base Unit | Notable Units | Count |
|----------|-----------|---------------|-------|
| **Length** | meter | km, cm, mm, µm, nm, mi, nmi, yd, ft, in, ly, parsec, AU | ~25 |
| **Weight/Mass** | kilogram | g, mg, t, lb, oz, carat, stone, slug, amu | ~20 |
| **Volume** | cubic meter | L, mL, gal (US/UK), qt, pt, cup, fl oz, tbsp, tsp, bbl | ~25 |
| **Temperature** | — (formulas) | °C, °F, K, °R | 4 |
| **Area** | square meter | km², ha, acre, ft², in², mi², yd² | ~15 |
| **Currency** | USD (reference) | All world currencies including crypto (BTC) | 150+ |
| **Time** | second | min, h, day, week, month, year, decade, century | ~10 |
| **Speed** | m/s | km/h, mph, ft/s, knot, Mach | ~8 |

---

## 4. UI & UX Specification

### 4.1 Layout (Mobile-First Responsive)

```
┌──────────────────────────────────────┐
│  Header: Logo + Tagline              │
├──────────────────────────────────────┤
│  [Quick] [Length] [Weight] [Vol] …   │ ← horizontal scrollable tabs
├──────────────────────────────────────┤
│  From: [▼ unit selector]             │
│  To:   [▼ unit selector]  [⇄ swap]   │
│  ┌──────────────────────────────────┐│
│  │  Enter value...                  ││ ← input field
│  │  ═════════════════════════════   ││
│  │  Result: 42.5                    ││ ← instant result
│  └──────────────────────────────────┘│
├──────────────────────────────────────┤
│  Footer: Data source + links         │
└──────────────────────────────────────┘
```

### 4.2 Interaction Model

- **Typing:** Each keystroke in the input field recomputes instantly (`oninput` event, no submit button)
- **Switching units:** Changing From or To selector recomputes instantly
- **Swap button:** Exchanges From/To selections, recomputes
- **Initial state per tab:** From defaults to the first common unit, To to a common target (e.g., m → ft), input empty, result shows `—` or `0`
- **Currency:** Show loading skeleton while rates fetch; on load, populate dropdowns and enable interaction
- **Tab persistence:** Switching tabs preserves the current input value per tab

### 4.3 States

| State | Behavior |
|-------|----------|
| **Default** | Input empty or `0`, result shows `0` or placeholder `—`, unit selectors at defaults |
| **Active** | User typed a number, result shows with formatted output, no submit needed |
| **Invalid input** | Non-numeric / empty → result shows `—` (no error popup) |
| **Currency loading** | Spinner/skeleton in result area, dropdowns disabled until rates ready |
| **Currency error** | Show "تعذّر تحديث الأسعار" toast, use cached rates with "last updated" note |
| **Offline** | All converters work. Currency uses cached rates. Banner: "آخر تحديث: ..." |

### 4.4 Mobile Considerations

- `inputmode="decimal"` on all numeric inputs
- Native `<select>` elements for unit dropdowns
- Horizontal tab scrolling via touch
- Minimum touch target 44×44px for buttons and selects
- No horizontal overflow at any viewport width

### 4.5 Accessibility

- All inputs have associated `<label>` elements
- `aria-live="polite"` region for dynamic result updates
- Keyboard navigable: Tab between input → From → To → Swap
- Screen reader announces result on change
- Color contrast meets WCAG AA minimum

---

## 5. Data Architecture

### 5.1 Conversion Factor Schema

```json
{
  "length": {
    "base": "m",
    "units": {
      "m":       { "factor": 1,        "name": { "en": "Meter",           "ar": "متر" } },
      "km":      { "factor": 1000,     "name": { "en": "Kilometer",       "ar": "كيلومتر" } },
      "cm":      { "factor": 0.01,     "name": { "en": "Centimeter",      "ar": "سنتمتر" } },
      "mm":      { "factor": 0.001,    "name": { "en": "Millimeter",      "ar": "ميليمتر" } },
      "in":      { "factor": 0.0254,   "name": { "en": "Inch",            "ar": "بوصة" } },
      "ft":      { "factor": 0.3048,   "name": { "en": "Foot",            "ar": "قدم" } },
      "yd":      { "factor": 0.9144,   "name": { "en": "Yard",            "ar": "يارد" } },
      "mi":      { "factor": 1609.344, "name": { "en": "Mile",            "ar": "ميل" } }
    }
  }
}
```

### 5.2 Conversion Formula

```
result = value * (from.factor / to.factor)
```

Special handling for temperature (hardcoded formula map, not factor-based).

### 5.3 Currency Data Flow

1. On page load, fetch `https://open.er-api.com/v6/latest/USD`
2. Parse response into `Map<code, rate>` (rate to USD)
3. Convert: `result = (value / rates[from]) * rates[to]`
4. Cache in `localStorage` under key `currency_rates` + `currency_timestamp`
5. On subsequent loads: serve from cache immediately, refresh in background if > 30 min old
6. On fetch failure: use cached rates, show "last updated" timestamp

### 5.4 Temperature Formulas

| From | To | Formula |
|------|----|---------|
| °C | °F | `F = C × 9/5 + 32` |
| °F | °C | `C = (F - 32) × 5/9` |
| °C | K | `K = C + 273.15` |
| K | °C | `C = K - 273.15` |
| °F | K | `K = (F - 32) × 5/9 + 273.15` |
| K | °F | `F = K × 9/5 - 459.67` |
| °C | °R | `R = (C + 273.15) × 9/5` |
| °R | °C | `C = (R - 491.67) × 5/9` |

---

## 6. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| **First paint** | < 1.5s on simulated 3G |
| **Fully interactive** | < 3s on simulated 3G |
| **Total bundle** | < 100 KB (HTML + CSS + JS, no framework) |
| **Conversion latency** | < 5ms (client-side math, no network) |
| **Offline** | All non-currency conversions work fully offline |
| **Responsive** | 320px – 1920px, no horizontal scroll |
| **RTL** | Full Arabic support: `dir="rtl"`, mirrored layout, Arabic unit names |
| **Accessibility** | WCAG AA, keyboard navigable, screen-reader compatible |
| **Browser support** | Last 2 versions: Chrome, Firefox, Safari, Edge |
| **Currency freshness** | Background auto-refresh every 30 min, cached with timestamp |

---

## 7. Out of Scope (v1)

- User accounts, history, favorites
- Engineering converters (pressure, energy, power, heat, fluids, electricity)
- Printable conversion tables or PDF export
- API for third-party integration
- Data visualization / charts
- Dark/light theme toggle (potential stretch goal)
- PWA install prompt (basic Service Worker only)

---

## 8. Acceptance Criteria

The v1 app is complete when all of the following pass:

1. [ ] App loads and renders in < 3s on 3G
2. [ ] Quick Convert shows 16+ common pairs, each pair converts both directions instantly
3. [ ] All 8 category tabs render and show correct units
4. [ ] Selecting any From/To unit and typing a number shows correct converted result in < 5ms
5. [ ] Temperature converter handles all 6 inter-conversions correctly with known test values
6. [ ] Currency converter fetches live rates, converts correctly across 10+ test currencies, shows timestamp
7. [ ] Currency converter shows last cached rates when offline
8. [ ] Swap button correctly exchanges From/To for all categories
9. [ ] App works fully offline (except live currency rates) after first load
10. [ ] Arabic RTL layout is correct — text direction, alignment, tab order
11. [ ] Responsive — no horizontal scroll at 320px, 768px, 1024px, 1920px
12. [ ] Total uncompressed bundle < 100 KB
13. [ ] Deployable by copying files to any static host

---

## 9. Glossary

| Term | Definition |
|------|------------|
| SI | International System of Units — the global standard (meter, kilogram, second, etc.) |
| Base unit | The reference unit within a category (e.g., meter for length); all other units defined as factors of this |
| Conversion factor | Multiplier to convert from a given unit to the base unit |
| SPA | Single-Page Application — one HTML file, JavaScript handles all routing and rendering |
| Service Worker | Browser script that intercepts network requests to enable offline functionality |
| RTL | Right-to-Left — text direction for Arabic, Hebrew, and other scripts |

---

## 10. Future Considerations (Post-v1)

- Add remaining converter categories (pressure, energy, power, heat, fluids, electricity, magnetism)
- Dark/light theme with system preference detection
- Conversion history stored in localStorage
- PWA install prompt with manifest.json
- i18n: Add English-only mode toggle
- Share URLs with pre-filled conversion (e.g., `?from=m&to=ft&value=10`)
