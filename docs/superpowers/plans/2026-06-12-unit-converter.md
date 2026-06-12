# Unit Converter Web App — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static SPA unit converter with 8 categories, instant conversion, offline support, and full Arabic RTL.

**Architecture:** Single HTML page + vanilla JS (conversions.js, app.js) + CSS. No framework, no build step. Service Worker for offline caching. Live currency rates via REST API with localStorage cache.

**Tech Stack:** Vanilla HTML/CSS/JS, Service Worker API, open.er-api.com (currency), localStorage (cache), CSS custom properties.

---

### Task 1: Project scaffold — index.html + style.css foundation

**Files:**
- Create: `index.html`
- Create: `style.css`
- Create: `conversions.js` (placeholder)
- Create: `app.js` (placeholder)

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>محوّل الوحدات — Unit Converter</title>
  <meta name="description" content="Instant unit converter — Length, Weight, Volume, Temperature, Area, Currency, Time, Speed">
  <link rel="stylesheet" href="style.css">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><text y=\".9em\" font-size=\"90\">📏</text></svg>">
</head>
<body>
  <header class="app-header">
    <h1 class="app-logo">محوّل الوحدات</h1>
    <p class="app-tagline">Unit Converter — Instant, offline-ready</p>
  </header>

  <nav class="tab-bar" role="tablist" aria-label="Converter categories">
    <button class="tab is-active" role="tab" aria-selected="true" data-tab="quick" id="tab-quick">السرعة</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="length" id="tab-length">طول</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="weight" id="tab-weight">وزن</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="volume" id="tab-volume">حجم</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="temperature" id="tab-temp">حرارة</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="area" id="tab-area">مساحة</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="currency" id="tab-currency">عملة</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="time" id="tab-time">وقت</button>
    <button class="tab" role="tab" aria-selected="false" data-tab="speed" id="tab-speed">سرعة</button>
  </nav>

  <main class="app-main" id="main-content" role="main">
    <div id="converter-panel" aria-live="polite"></div>
  </main>

  <footer class="app-footer">
    <p>Conversion rates from <a href="https://open.er-api.com" target="_blank" rel="noopener">open.er-api.com</a></p>
  </footer>

  <script src="conversions.js"></script>
  <script src="app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function(err) {
        console.log('SW registration failed:', err);
      });
    }
  </script>
</body>
</html>
```

- [ ] **Step 2: Create `style.css` — CSS custom properties + reset + layout**

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: oklch(98% 0.005 260);
  --surface: oklch(100% 0 0);
  --text: oklch(20% 0.01 260);
  --text-secondary: oklch(45% 0.015 260);
  --accent: oklch(50% 0.18 260);
  --accent-hover: oklch(45% 0.2 260);
  --border: oklch(88% 0.01 260);
  --shadow: 0 1px 3px oklch(0% 0 0 / 0.08);
  --radius: 8px;
  --font: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --body-width: 640px;
  --tab-height: 44px;
  --transition: 150ms ease;
}

html {
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  text-align: center;
  padding: 16px 16px 8px;
}

.app-logo {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.app-tagline {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-top: 2px;
}

.tab-bar {
  display: flex;
  gap: 4px;
  padding: 8px 12px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-bar::-webkit-scrollbar { display: none; }

.tab {
  flex-shrink: 0;
  padding: 8px 14px;
  font-size: 0.85rem;
  font-weight: 500;
  border: none;
  border-radius: 20px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
  min-height: var(--tab-height);
  min-width: 44px;
  white-space: nowrap;
  font-family: var(--font);
}

.tab:hover { background: oklch(90% 0.01 260); }
.tab.is-active {
  background: var(--accent);
  color: oklch(100% 0 0);
}

.app-main {
  flex: 1;
  max-width: var(--body-width);
  width: 100%;
  margin: 0 auto;
  padding: 16px;
}

.app-footer {
  text-align: center;
  padding: 16px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  border-top: 1px solid var(--border);
  margin-top: 24px;
}

.app-footer a { color: var(--accent); }
```

- [ ] **Step 3: Create placeholder `conversions.js`**

```js
console.log('conversions.js loaded');
```

- [ ] **Step 4: Create placeholder `app.js`**

```js
console.log('app.js loaded');
```

- [ ] **Step 5: Verify scaffold renders**

Open `index.html` in browser. Confirm header, tab bar (scrollable), empty main area, footer render without errors. Console shows both JS files loaded.

---

### Task 2: conversions.js — all conversion data + logic

**Files:**
- Modify: `conversions.js`

- [ ] **Step 1: Replace `conversions.js` with full data + conversion engine**

```js
const CONVERSION_DATA = {
  length: {
    base: 'm',
    name: { en: 'Length', ar: 'الطول' },
    units: {
      km: { factor: 1000, name: { en: 'Kilometer', ar: 'كيلومتر' } },
      m:  { factor: 1, name: { en: 'Meter', ar: 'متر' } },
      cm: { factor: 0.01, name: { en: 'Centimeter', ar: 'سنتمتر' } },
      mm: { factor: 0.001, name: { en: 'Millimeter', ar: 'ميليمتر' } },
      um: { factor: 1e-6, name: { en: 'Micrometer', ar: 'ميكرومتر' } },
      nm: { factor: 1e-9, name: { en: 'Nanometer', ar: 'نانومتر' } },
      mi: { factor: 1609.344, name: { en: 'Mile', ar: 'ميل' } },
      nmi: { factor: 1852, name: { en: 'Nautical Mile', ar: 'ميل بحري' } },
      yd: { factor: 0.9144, name: { en: 'Yard', ar: 'يارد' } },
      ft: { factor: 0.3048, name: { en: 'Foot', ar: 'قدم' } },
      in: { factor: 0.0254, name: { en: 'Inch', ar: 'بوصة' } },
      ly: { factor: 9.461e15, name: { en: 'Light Year', ar: 'سنة ضوئية' } }
    }
  },
  weight: {
    base: 'kg',
    name: { en: 'Weight', ar: 'الوزن' },
    units: {
      t:     { factor: 1000, name: { en: 'Tonne', ar: 'طن' } },
      kg:    { factor: 1, name: { en: 'Kilogram', ar: 'كيلوغرام' } },
      g:     { factor: 0.001, name: { en: 'Gram', ar: 'غرام' } },
      mg:    { factor: 1e-6, name: { en: 'Milligram', ar: 'ميليغرام' } },
      ug:    { factor: 1e-9, name: { en: 'Microgram', ar: 'ميكروغرام' } },
      lb:    { factor: 0.45359237, name: { en: 'Pound', ar: 'رطل' } },
      oz:    { factor: 0.0283495, name: { en: 'Ounce', ar: 'أونصة' } },
      carat: { factor: 0.0002, name: { en: 'Carat', ar: 'قيراط' } },
      stone: { factor: 6.35029, name: { en: 'Stone', ar: 'ستون' } },
      slug:  { factor: 14.5939, name: { en: 'Slug', ar: 'سبيكة' } }
    }
  },
  volume: {
    base: 'L',
    name: { en: 'Volume', ar: 'الحجم' },
    units: {
      m3:     { factor: 1000, name: { en: 'Cubic Meter', ar: 'متر مكعب' } },
      L:      { factor: 1, name: { en: 'Liter', ar: 'لتر' } },
      mL:     { factor: 0.001, name: { en: 'Milliliter', ar: 'ميليلتر' } },
      galUS:  { factor: 3.78541, name: { en: 'Gallon (US)', ar: 'غالون أمريكي' } },
      qtUS:   { factor: 0.946353, name: { en: 'Quart (US)', ar: 'كوارت أمريكي' } },
      ptUS:   { factor: 0.473176, name: { en: 'Pint (US)', ar: 'باينت أمريكي' } },
      cupUS:  { factor: 0.236588, name: { en: 'Cup (US)', ar: 'كوب أمريكي' } },
      flOzUS: { factor: 0.0295735, name: { en: 'Fluid Ounce (US)', ar: 'أونصة سائلة أمريكية' } },
      tbspUS: { factor: 0.0147868, name: { en: 'Tablespoon (US)', ar: 'ملعقة طعام أمريكية' } },
      tspUS:  { factor: 0.00492892, name: { en: 'Teaspoon (US)', ar: 'ملعقة شاي أمريكية' } },
      galUK:  { factor: 4.54609, name: { en: 'Gallon (UK)', ar: 'غالون بريطاني' } },
      qtUK:   { factor: 1.13652, name: { en: 'Quart (UK)', ar: 'كوارت بريطاني' } },
      ptUK:   { factor: 0.568261, name: { en: 'Pint (UK)', ar: 'باينت بريطاني' } },
      flOzUK: { factor: 0.0284131, name: { en: 'Fluid Ounce (UK)', ar: 'أونصة سائلة بريطانية' } },
      bbl:    { factor: 158.987, name: { en: 'Barrel (oil)', ar: 'برميل نفط' } }
    }
  },
  temperature: {
    base: null,
    name: { en: 'Temperature', ar: 'الحرارة' },
    units: {
      C: { factor: null, name: { en: 'Celsius', ar: 'درجة مئوية' } },
      F: { factor: null, name: { en: 'Fahrenheit', ar: 'فهرنهايت' } },
      K: { factor: null, name: { en: 'Kelvin', ar: 'كلفن' } },
      R: { factor: null, name: { en: 'Rankine', ar: 'رانكين' } }
    }
  },
  area: {
    base: 'm2',
    name: { en: 'Area', ar: 'المساحة' },
    units: {
      km2: { factor: 1e6, name: { en: 'Square Kilometer', ar: 'كيلومتر مربع' } },
      ha:  { factor: 10000, name: { en: 'Hectare', ar: 'هكتار' } },
      acre:{ factor: 4046.86, name: { en: 'Acre', ar: 'فدان' } },
      m2:  { factor: 1, name: { en: 'Square Meter', ar: 'متر مربع' } },
      cm2: { factor: 0.0001, name: { en: 'Square Centimeter', ar: 'سنتمتر مربع' } },
      mm2: { factor: 1e-6, name: { en: 'Square Millimeter', ar: 'ميليمتر مربع' } },
      ft2: { factor: 0.092903, name: { en: 'Square Foot', ar: 'قدم مربع' } },
      in2: { factor: 0.00064516, name: { en: 'Square Inch', ar: 'بوصة مربعة' } },
      mi2: { factor: 2.59e6, name: { en: 'Square Mile', ar: 'ميل مربع' } },
      yd2: { factor: 0.836127, name: { en: 'Square Yard', ar: 'يارد مربع' } }
    }
  },
  currency: {
    base: 'USD',
    name: { en: 'Currency', ar: 'العملة' },
    units: {
      USD: { factor: null, name: { en: 'US Dollar', ar: 'دولار أمريكي' } },
      EUR: { factor: null, name: { en: 'Euro', ar: 'يورو' } },
      GBP: { factor: null, name: { en: 'British Pound', ar: 'جنيه إسترليني' } },
      JPY: { factor: null, name: { en: 'Japanese Yen', ar: 'ين ياباني' } },
      CNY: { factor: null, name: { en: 'Chinese Yuan', ar: 'يوان صيني' } },
      INR: { factor: null, name: { en: 'Indian Rupee', ar: 'روبية هندية' } },
      AUD: { factor: null, name: { en: 'Australian Dollar', ar: 'دولار أسترالي' } },
      CAD: { factor: null, name: { en: 'Canadian Dollar', ar: 'دولار كندي' } },
      CHF: { factor: null, name: { en: 'Swiss Franc', ar: 'فرنك سويسري' } },
      SAR: { factor: null, name: { en: 'Saudi Riyal', ar: 'ريال سعودي' } },
      AED: { factor: null, name: { en: 'UAE Dirham', ar: 'درهم إماراتي' } },
      EGP: { factor: null, name: { en: 'Egyptian Pound', ar: 'جنيه مصري' } },
      TRY: { factor: null, name: { en: 'Turkish Lira', ar: 'ليرة تركية' } },
      BTC: { factor: null, name: { en: 'Bitcoin', ar: 'بيتكوين' } }
    }
  },
  time: {
    base: 's',
    name: { en: 'Time', ar: 'الوقت' },
    units: {
      s:       { factor: 1, name: { en: 'Second', ar: 'ثانية' } },
      min:     { factor: 60, name: { en: 'Minute', ar: 'دقيقة' } },
      h:       { factor: 3600, name: { en: 'Hour', ar: 'ساعة' } },
      day:     { factor: 86400, name: { en: 'Day', ar: 'يوم' } },
      week:    { factor: 604800, name: { en: 'Week', ar: 'أسبوع' } },
      month:   { factor: 2629800, name: { en: 'Month (30 days)', ar: 'شهر' } },
      year:    { factor: 31557600, name: { en: 'Year (365.25 days)', ar: 'سنة' } },
      decade:  { factor: 315576000, name: { en: 'Decade', ar: 'عقد' } },
      century: { factor: 3155760000, name: { en: 'Century', ar: 'قرن' } }
    }
  },
  speed: {
    base: 'm/s',
    name: { en: 'Speed', ar: 'السرعة' },
    units: {
      'm/s':  { factor: 1, name: { en: 'Meter/second', ar: 'متر/ثانية' } },
      'km/h': { factor: 0.277778, name: { en: 'Kilometer/hour', ar: 'كيلومتر/ساعة' } },
      mph:    { factor: 0.44704, name: { en: 'Mile/hour', ar: 'ميل/ساعة' } },
      'ft/s': { factor: 0.3048, name: { en: 'Foot/second', ar: 'قدم/ثانية' } },
      knot:   { factor: 0.514444, name: { en: 'Knot', ar: 'عقدة' } },
      mach:   { factor: 343, name: { en: 'Mach (sea level)', ar: 'ماخ' } }
    }
  }
};

const TEMP_FORMULAS = {
  'C>F': function(v) { return v * 9/5 + 32; },
  'F>C': function(v) { return (v - 32) * 5/9; },
  'C>K': function(v) { return v + 273.15; },
  'K>C': function(v) { return v - 273.15; },
  'F>K': function(v) { return (v - 32) * 5/9 + 273.15; },
  'K>F': function(v) { return v * 9/5 - 459.67; },
  'C>R': function(v) { return (v + 273.15) * 9/5; },
  'R>C': function(v) { return (v - 491.67) * 5/9; },
  'F>R': function(v) { return v + 459.67; },
  'R>F': function(v) { return v - 459.67; },
  'K>R': function(v) { return v * 9/5; },
  'R>K': function(v) { return v * 5/9; }
};

const QUICK_PAIRS = [
  ['cm', 'in', 'length'], ['in', 'cm', 'length'],
  ['kg', 'lb', 'weight'], ['lb', 'kg', 'weight'],
  ['C', 'F', 'temperature'], ['F', 'C', 'temperature'],
  ['mm', 'in', 'length'], ['in', 'mm', 'length'],
  ['m', 'ft', 'length'], ['ft', 'm', 'length'],
  ['km', 'mi', 'length'], ['mi', 'km', 'length'],
  ['cm', 'ft', 'length'], ['ft', 'cm', 'length'],
  ['g', 'oz', 'weight'], ['oz', 'g', 'weight'],
  ['L', 'galUS', 'volume'], ['galUS', 'L', 'volume'],
  ['km/h', 'mph', 'speed'], ['mph', 'km/h', 'speed']
];

function getUnitKeys(category) {
  return Object.keys(CONVERSION_DATA[category].units);
}

function getUnitName(category, unitKey, lang) {
  return CONVERSION_DATA[category].units[unitKey].name[lang];
}

function getCategoryName(category, lang) {
  return CONVERSION_DATA[category].name[lang];
}

function convert(value, fromUnit, toUnit, category) {
  if (value === '' || value === null || isNaN(Number(value))) return null;
  const num = Number(value);
  if (category === 'temperature') {
    const key = fromUnit + '>' + toUnit;
    if (TEMP_FORMULAS[key]) return TEMP_FORMULAS[key](num);
    return num;
  }
  if (category === 'currency') {
    const data = CONVERSION_DATA.currency;
    if (!data.rates) return null;
    const fromRate = data.rates[fromUnit];
    const toRate = data.rates[toUnit];
    if (!fromRate || !toRate) return null;
    return (num / fromRate) * toRate;
  }
  const cat = CONVERSION_DATA[category];
  const fromF = cat.units[fromUnit].factor;
  const toF = cat.units[toUnit].factor;
  return num * fromF / toF;
}

function formatResult(value) {
  if (value === null || value === undefined) return '\u2014';
  if (typeof value === 'string') return value;
  if (Math.abs(value) >= 1e9 || (Math.abs(value) < 1e-6 && value !== 0)) {
    return value.toExponential(4);
  }
  if (Number.isInteger(value)) return value.toString();
  const fixed = value.toFixed(6);
  const trimmed = parseFloat(fixed).toString();
  return trimmed;
}
```

- [ ] **Step 2: Verify conversions logic**

Open browser console and test:
```js
convert(1, 'm', 'ft', 'length') // → 3.28084
convert(0, 'C', 'F', 'temperature') // → 32
convert(100, 'C', 'F', 'temperature') // → 212
```

---

### Task 3: app.js — state management + rendering engine

**Files:**
- Modify: `app.js`

- [ ] **Step 1: Replace `app.js` with core state + DOM cache + tab switching**

```js
(function() {
  'use strict';

  const state = {
    activeTab: 'quick',
    tabData: {}
  };

  const defaults = {
    length:      { from: 'm', to: 'ft' },
    weight:      { from: 'kg', to: 'lb' },
    volume:      { from: 'L', to: 'galUS' },
    temperature: { from: 'C', to: 'F' },
    area:        { from: 'm2', to: 'ft2' },
    currency:    { from: 'USD', to: 'EUR' },
    time:        { from: 's', to: 'min' },
    speed:       { from: 'km/h', to: 'mph' }
  };

  Object.keys(defaults).forEach(function(key) {
    state.tabData[key] = { from: defaults[key].from, to: defaults[key].to, value: '' };
  });
  state.tabData.quick = { value: '' };

  const $ = function(id) { return document.getElementById(id); };
  const panel = $('converter-panel');
  const tabs = document.querySelectorAll('.tab');

  function render() {
    if (state.activeTab === 'quick') {
      renderQuickConvert();
    } else {
      renderConverter(state.activeTab);
    }
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    tabs.forEach(function(t) {
      var isActive = t.getAttribute('data-tab') === tabId;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', isActive);
    });
    render();
  }

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      switchTab(tab.getAttribute('data-tab'));
    });
  });

  window.__appState = state;
  window.__appRender = render;
  window.__appSwitchTab = switchTab;

  switchTab('quick');
})();
```

- [ ] **Step 2: Add `renderQuickConvert()` to app.js**

Add this before the closing `})()`:

```js
  function renderQuickConvert() {
    var html = '<div class="quick-grid">';
    QUICK_PAIRS.forEach(function(pair, i) {
      var fromU = pair[0], toU = pair[1], cat = pair[2];
      var fromName = getUnitName(cat, fromU, 'ar');
      var toName = getUnitName(cat, toU, 'ar');
      var val = state.tabData.quick['v' + i] || '';
      var result = convert(val, fromU, toU, cat);
      var formatted = formatResult(result);
      html += '<div class="quick-row">';
      html += '  <div class="quick-label">' + fromName + ' → ' + toName + '</div>';
      html += '  <div class="quick-fields">';
      html += '    <input type="text" inputmode="decimal" class="quick-input" data-idx="' + i + '" value="' + val + '" placeholder="0">';
      html += '    <span class="quick-result">' + formatted + '</span>';
      html += '  </div>';
      html += '</div>';
    });
    html += '</div>';
    panel.innerHTML = html;

    panel.querySelectorAll('.quick-input').forEach(function(input) {
      input.addEventListener('input', function() {
        var idx = parseInt(this.getAttribute('data-idx'), 10);
        state.tabData.quick['v' + idx] = this.value;
        var pair = QUICK_PAIRS[idx];
        var result = convert(this.value, pair[0], pair[1], pair[2]);
        var next = this.parentElement.querySelector('.quick-result');
        if (next) next.textContent = formatResult(result);
      });
    });
  }
```

- [ ] **Step 3: Add `renderConverter(category)` to app.js**

Add before `renderQuickConvert`:

```js
  function renderConverter(category) {
    var catData = CONVERSION_DATA[category];
    var tabState = state.tabData[category];
    var units = getUnitKeys(category);
    var fromVal = tabState.from || defaults[category].from;
    var toVal = tabState.to || defaults[category].to;
    var inputVal = tabState.value || '';

    function unitOptions(selected) {
      return units.map(function(u) {
        var name = getUnitName(category, u, 'ar');
        return '<option value="' + u + '"' + (u === selected ? ' selected' : '') + '>' + name + '</option>';
      }).join('');
    }

    var result = convert(inputVal, fromVal, toVal, category);
    var formatted = formatResult(result);

    var html = '<div class="converter-card">';
    html += '  <div class="converter-row">';
    html += '    <label class="converter-label" for="from-select">من</label>';
    html += '    <select id="from-select" class="unit-select">' + unitOptions(fromVal) + '</select>';
    html += '  </div>';
    html += '  <div class="converter-row">';
    html += '    <label class="converter-label" for="to-select">إلى</label>';
    html += '    <select id="to-select" class="unit-select">' + unitOptions(toVal) + '</select>';
    html += '    <button class="swap-btn" id="swap-btn" aria-label="Swap units">⇄</button>';
    html += '  </div>';
    html += '  <div class="converter-input-group">';
    html += '    <input type="text" inputmode="decimal" id="value-input" class="value-input" value="' + inputVal + '" placeholder="أدخل القيمة">';
    html += '    <div class="result-display" id="result-display">' + formatted + '</div>';
    html += '  </div>';
    html += '</div>';

    if (category === 'currency') {
      html += '<div id="currency-status" class="currency-status"></div>';
    }

    panel.innerHTML = html;

    function updateResult() {
      var v = $('value-input').value;
      var from = $('from-select').value;
      var to = $('to-select').value;
      tabState.value = v;
      tabState.from = from;
      tabState.to = to;
      var r = convert(v, from, to, category);
      $('result-display').textContent = formatResult(r);
    }

    $('value-input').addEventListener('input', updateResult);
    $('from-select').addEventListener('change', updateResult);
    $('to-select').addEventListener('change', updateResult);
    $('swap-btn').addEventListener('click', function() {
      var fromSel = $('from-select');
      var toSel = $('to-select');
      var tmp = fromSel.value;
      fromSel.value = toSel.value;
      toSel.value = tmp;
      updateResult();
    });

    if (category === 'currency') initCurrency();
  }
```

- [ ] **Step 4: Verify tab switching and basic conversion**

Open in browser. Click between tabs. Quick Convert shows 20 pairs. Category tabs show selector, input, result. Typing a number shows instant conversion result.

---

### Task 4: style.css — converter card + quick grid + responsive

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add converter card, unit select, input, result, quick grid styles**

Append to `style.css`:

```css
.quick-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

@media (min-width: 480px) {
  .quick-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.quick-row {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 12px;
  box-shadow: var(--shadow);
}

.quick-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-bottom: 4px;
  direction: ltr;
  text-align: left;
}

.quick-fields {
  display: flex;
  gap: 8px;
  align-items: center;
}

.quick-input {
  flex: 1;
  min-width: 0;
  padding: 6px 10px;
  font-size: 0.95rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  min-height: 44px;
}

.quick-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.quick-result {
  min-width: 50px;
  text-align: right;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.converter-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow);
}

.converter-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.converter-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  min-width: 32px;
}

.unit-select {
  flex: 1;
  padding: 8px 10px;
  font-size: 0.95rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  min-height: 44px;
  cursor: pointer;
}

.unit-select:focus {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.swap-btn {
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition);
  flex-shrink: 0;
}

.swap-btn:hover { background: oklch(90% 0.01 260); }

.converter-input-group {
  margin-top: 8px;
}

.value-input {
  width: 100%;
  padding: 12px 14px;
  font-size: 1.1rem;
  font-weight: 500;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  min-height: 44px;
}

.value-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.result-display {
  margin-top: 12px;
  padding: 14px;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  background: oklch(95% 0.02 260 / 0.3);
  border-radius: var(--radius);
  color: var(--accent);
  font-variant-numeric: tabular-nums;
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.currency-status {
  margin-top: 12px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  text-align: center;
}
```

---

### Task 5: Currency — live rates via API + localStorage cache

**Files:**
- Modify: `conversions.js` (add currency helpers)
- Modify: `app.js` (add `initCurrency` function)

- [ ] **Step 1: Add currency helpers to `conversions.js`**

Append to `conversions.js`:

```js
const CURRENCY_CACHE_KEY = 'uc_currency_rates';
const CURRENCY_TS_KEY = 'uc_currency_timestamp';
const CURRENCY_TTL = 30 * 60 * 1000;

function getCachedRates() {
  try {
    var raw = localStorage.getItem(CURRENCY_CACHE_KEY);
    var ts = localStorage.getItem(CURRENCY_TS_KEY);
    if (raw && ts) {
      CONVERSION_DATA.currency.rates = JSON.parse(raw);
      CONVERSION_DATA.currency.cachedAt = parseInt(ts, 10);
      return true;
    }
  } catch(e) {}
  return false;
}

function setCachedRates(rates) {
  try {
    localStorage.setItem(CURRENCY_CACHE_KEY, JSON.stringify(rates));
    var ts = Date.now();
    localStorage.setItem(CURRENCY_TS_KEY, String(ts));
    CONVERSION_DATA.currency.rates = rates;
    CONVERSION_DATA.currency.cachedAt = ts;
  } catch(e) {}
}

function needsRefresh() {
  var ts = CONVERSION_DATA.currency.cachedAt;
  if (!ts) return true;
  return (Date.now() - ts) > CURRENCY_TTL;
}

function fetchCurrencyRates() {
  return fetch('https://open.er-api.com/v6/latest/USD')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (data.rates) {
        setCachedRates(data.rates);
        CONVERSION_DATA.currency.lastUpdated = data.time_last_update_utc || new Date().toISOString();
        return data.rates;
      }
      throw new Error('Invalid response');
    })
    .catch(function(err) {
      if (getCachedRates()) {
        return CONVERSION_DATA.currency.rates;
      }
      throw err;
    });
}
```

- [ ] **Step 2: Add `initCurrency()` function to `app.js`**

Add before `renderConverter`:

```js
  function initCurrency() {
    var statusEl = $('currency-status');
    if (!statusEl) return;

    var fromSel = $('from-select');
    var toSel = $('to-select');

    if (!CONVERSION_DATA.currency.rates) {
      fromSel.disabled = true;
      toSel.disabled = true;
      statusEl.textContent = 'جاري تحميل أسعار العملات...';
    }

    fetchCurrencyRates().then(function() {
      fromSel.disabled = false;
      toSel.disabled = false;
      statusEl.textContent = '';
      if (CONVERSION_DATA.currency.lastUpdated) {
        statusEl.textContent = 'آخر تحديث: ' + CONVERSION_DATA.currency.lastUpdated;
      }
      var v = $('value-input').value;
      if (v) {
        var result = convert(v, fromSel.value, toSel.value, 'currency');
        $('result-display').textContent = formatResult(result);
      }
    }).catch(function() {
      if (CONVERSION_DATA.currency.rates) {
        fromSel.disabled = false;
        toSel.disabled = false;
        statusEl.textContent = 'تعذّر تحديث الأسعار — استخدام آخر سعر متاح';
      } else {
        statusEl.textContent = 'تعذّر تحميل الأسعار. تحقق من اتصالك.';
      }
    });
  }
```

- [ ] **Step 3: Wire up `initCurrency()` call in `renderConverter` for currency tab**

Already included in Task 3 Step 3 (`if (category === 'currency') initCurrency();`).

- [ ] **Step 4: Try loading cached rates on app init**

In `app.js`, right before `switchTab('quick')`:

```js
  getCachedRates();
```

- [ ] **Step 5: Verify currency works**

Open app. Switch to Currency tab. Confirm dropdowns show "جاري تحميل..." then populate. Type a value, see conversion. Check localStorage for `uc_currency_rates` key.

---

### Task 6: Tab persistence — preserve input per tab

**Files:**
- Modify: `app.js` (already handled in render flow — verify)

Already handled by `state.tabData[category].value` being read on render and updated on input. No additional code needed — verify behavior.

- [ ] **Step 1: Verify tab persistence**

Open app. Go to Length, type "10". Switch to Weight, type "5". Switch back to Length. Confirm "10" is still shown and result recalculates.

---

### Task 7: RTL/Arabic layout

**Files:**
- Modify: `index.html`
- Modify: `style.css`

- [ ] **Step 1: Add `dir="rtl"` and Arabic lang to HTML**

In `index.html`, change `<html lang="en" dir="ltr">` to `<html lang="ar" dir="rtl">`.

- [ ] **Step 2: Add RTL overrides to `style.css`**

Append:

```css
[dir="rtl"] .quick-label {
  text-align: right;
  direction: rtl;
}

[dir="rtl"] .quick-result {
  text-align: left;
}
```

- [ ] **Step 3: Verify RTL layout**

Open app. Confirm header, labels, tab text are Arabic. Layout flows right-to-left. Quick Convert labels show correctly.

---

### Task 8: Service Worker for offline

**Files:**
- Create: `sw.js`

- [ ] **Step 1: Create `sw.js`**

```js
var CACHE_NAME = 'uc-v1';
var ASSETS = [
  './',
  './index.html',
  './style.css',
  './conversions.js',
  './app.js'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(
        names.filter(function(n) { return n !== CACHE_NAME; })
          .map(function(n) { return caches.delete(n); })
      );
    })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(cached) {
      return cached || fetch(event.request);
    })
  );
});
```

- [ ] **Step 2: Verify offline**

Load app once online. Open DevTools → Application → Service Workers, confirm registered. Go Offline in DevTools. Reload. App should render fully. Currency shows cached rates or "تعذّر التحميل".

---

### Task 9: Final polish — a11y, responsive, bundle size

**Files:**
- Modify: `style.css`
- Modify: `index.html`

- [ ] **Step 1: Add responsive breakpoint for larger screens**

Append to `style.css`:

```css
@media (min-width: 768px) {
  .app-main { padding: 24px; }
  .converter-card { padding: 28px; }
  .result-display { font-size: 1.75rem; }
}
```

- [ ] **Step 2: Add `aria-live` region for screen reader updates**

In `renderConverter`, the result display div already has `id="result-display"`. Verify the panel has `aria-live="polite"` in index.html (already present on `#converter-panel`).

- [ ] **Step 3: Check bundle size**

Run:
```bash
wc -c index.html style.css conversions.js app.js sw.js
```
Confirm total < 100 KB (this should easily pass with vanilla code).

- [ ] **Step 4: Final browser test**

- Load at 320px width — no horizontal scroll
- Load at 768px — quick grid shows 2 columns
- Load at 1024px — centered
- Tab through controls with keyboard
- Test all 20 quick convert pairs
- Test all 8 category tabs with sample values
- Temperature: 0°C = 32°F, 100°C = 212°F, 0°F = -17.78°C
- Swap button exchanges From/To and re-computes
- Currency loads and converts
- Disconnect network, reload — app still works

---

### Task 10: Temperature formulas verification

**Files:**
- No code changes — verification task

- [ ] **Step 1: Verify all 12 temperature conversions**

Test in browser console:

| Input | From | To | Expected |
|-------|------|----|----------|
| 0 | C | F | 32 |
| 100 | C | F | 212 |
| 32 | F | C | 0 |
| 212 | F | C | 100 |
| 0 | C | K | 273.15 |
| 273.15 | K | C | 0 |
| 32 | F | K | 273.15 |
| 273.15 | K | F | 32 |
| 0 | C | R | 491.67 |
| 491.67 | R | C | 0 |
| 32 | F | R | 491.67 |
| 491.67 | R | F | 32 |
| 0 | K | R | 0 |
| 0 | R | K | 0 |
| 100 | K | R | 180 |
| 180 | R | K | 100 |
