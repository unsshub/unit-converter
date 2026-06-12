# Unit Converter — Styling Design Specification

**Date:** 2026-06-12
**Status:** Implemented
**Source:** `uiDesign.txt` design tokens

---

## 1. Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#0B1220` | Page floor, dark navy canvas |
| `--surface` | `#111827` | Elevated surfaces |
| `--surface-elevated` | `#1F2937` | Active tab, hover states |
| `--primary` | `#4F7CFF` | CTAs, result values, interactive accents |
| `--accent` | `#00C2FF` | Secondary accent (rare use) |
| `--border` | `#2A3445` | Dividers, input borders |
| `--text-primary` | `#F8FAFC` | Display and body emphasis |
| `--text-secondary` | `#94A3B8` | Default body text, muted labels |

### Hero Gradient
```
background: linear-gradient(135deg, #4F7CFF 0%, #00C2FF 50%, #38BDF8 100%);
```
Applied as the app header background.

### Glassmorphism
Cards use `rgba(17, 24, 39, 0.65)` background with `backdrop-filter: blur(20px)` and `1px solid rgba(255, 255, 255, 0.08)` border. Hover state deepens opacity.

### Typography
- **Family:** Inter (Google Fonts)
- **Weights:** 400 (body), 500/600 (UI elements), 700 (emphasis)

---

## 2. Component Mapping

### Header
- Full-width hero gradient background
- White icon badge with `bg-white/10 backdrop-blur-sm`
- Title in white semibold, tagline in `white/70`

### Navigation Tabs
- Sticky below header with `bg-background/90 backdrop-blur-xl`
- Tabs rendered on dark surface, active state uses `#1F2937` background
- Rounded (8px) active indicator, no rounded pills

### Quick Convert Cards
- Glassmorphism panels (`glass` class)
- 2-column grid at desktop, single column on mobile
- Inputs use `#0B1220/60` background with border matching `#2A3445`
- Results display in `text-primary` (`#4F7CFF`)

### Category Converter
- Glassmorphism container
- From/To labels in `text-muted-foreground` uppercase
- Select inputs and value input use `#0B1220/60` background
- Swap button uses outline style with transparent background
- Result area uses `text-primary` with `bg-primary/5` and `border-primary/10`

### Footer
- `bg-background` with `border-t border-border`
- Link styled in `text-primary`

---

## 3. Files Changed

| File | Change |
|------|--------|
| `index.html` | Added Inter font, removed body background classes |
| `src/index.css` | Complete color token replacement, added `.glass` and `.hero-gradient` utilities, removed Geist font |
| `src/App.tsx` | Hero gradient header with icon badge, updated tab bar styling, footer styling |
| `src/components/QuickConvert.tsx` | Replaced Card with glass divs, updated input/result styling |
| `src/components/CategoryConverter.tsx` | Replaced Card with glass div, updated all inner styling to match design system |
| `package.json` | Removed unused `@fontsource-variable/geist` |
