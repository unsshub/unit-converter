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

var CURRENCY_CACHE_KEY = 'uc_currency_rates';
var CURRENCY_TS_KEY = 'uc_currency_timestamp';
var CURRENCY_TTL = 30 * 60 * 1000;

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
