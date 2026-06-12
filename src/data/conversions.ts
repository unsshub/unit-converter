export interface UnitDef {
  factor: number | null
  name: string
}

export interface CategoryDef {
  base: string | null
  name: string
  units: Record<string, UnitDef>
}

export type QuickPair = [fromUnit: string, toUnit: string, category: string]

export const conversionData: Record<string, CategoryDef> = {
  length: {
    base: 'm',
    name: 'Length',
    units: {
      km: { factor: 1000, name: 'Kilometer' },
      m: { factor: 1, name: 'Meter' },
      cm: { factor: 0.01, name: 'Centimeter' },
      mm: { factor: 0.001, name: 'Millimeter' },
      um: { factor: 1e-6, name: 'Micrometer' },
      nm: { factor: 1e-9, name: 'Nanometer' },
      mi: { factor: 1609.344, name: 'Mile' },
      nmi: { factor: 1852, name: 'Nautical Mile' },
      yd: { factor: 0.9144, name: 'Yard' },
      ft: { factor: 0.3048, name: 'Foot' },
      in: { factor: 0.0254, name: 'Inch' },
      ly: { factor: 9.461e15, name: 'Light Year' },
    },
  },
  weight: {
    base: 'kg',
    name: 'Weight',
    units: {
      t: { factor: 1000, name: 'Tonne' },
      kg: { factor: 1, name: 'Kilogram' },
      g: { factor: 0.001, name: 'Gram' },
      mg: { factor: 1e-6, name: 'Milligram' },
      ug: { factor: 1e-9, name: 'Microgram' },
      lb: { factor: 0.45359237, name: 'Pound' },
      oz: { factor: 0.0283495, name: 'Ounce' },
      carat: { factor: 0.0002, name: 'Carat' },
      stone: { factor: 6.35029, name: 'Stone' },
      slug: { factor: 14.5939, name: 'Slug' },
    },
  },
  volume: {
    base: 'L',
    name: 'Volume',
    units: {
      m3: { factor: 1000, name: 'Cubic Meter' },
      L: { factor: 1, name: 'Liter' },
      mL: { factor: 0.001, name: 'Milliliter' },
      galUS: { factor: 3.78541, name: 'Gallon (US)' },
      qtUS: { factor: 0.946353, name: 'Quart (US)' },
      ptUS: { factor: 0.473176, name: 'Pint (US)' },
      cupUS: { factor: 0.236588, name: 'Cup (US)' },
      flOzUS: { factor: 0.0295735, name: 'Fluid Ounce (US)' },
      tbspUS: { factor: 0.0147868, name: 'Tablespoon (US)' },
      tspUS: { factor: 0.00492892, name: 'Teaspoon (US)' },
      galUK: { factor: 4.54609, name: 'Gallon (UK)' },
      qtUK: { factor: 1.13652, name: 'Quart (UK)' },
      ptUK: { factor: 0.568261, name: 'Pint (UK)' },
      flOzUK: { factor: 0.0284131, name: 'Fluid Ounce (UK)' },
      bbl: { factor: 158.987, name: 'Barrel (oil)' },
    },
  },
  temperature: {
    base: null,
    name: 'Temperature',
    units: {
      C: { factor: null, name: 'Celsius' },
      F: { factor: null, name: 'Fahrenheit' },
      K: { factor: null, name: 'Kelvin' },
      R: { factor: null, name: 'Rankine' },
    },
  },
  area: {
    base: 'm2',
    name: 'Area',
    units: {
      km2: { factor: 1e6, name: 'Square Kilometer' },
      ha: { factor: 10000, name: 'Hectare' },
      acre: { factor: 4046.86, name: 'Acre' },
      m2: { factor: 1, name: 'Square Meter' },
      cm2: { factor: 0.0001, name: 'Square Centimeter' },
      mm2: { factor: 1e-6, name: 'Square Millimeter' },
      ft2: { factor: 0.092903, name: 'Square Foot' },
      in2: { factor: 0.00064516, name: 'Square Inch' },
      mi2: { factor: 2.59e6, name: 'Square Mile' },
      yd2: { factor: 0.836127, name: 'Square Yard' },
    },
  },
  currency: {
    base: 'USD',
    name: 'Currency',
    units: {
      USD: { factor: null, name: 'US Dollar' },
      EUR: { factor: null, name: 'Euro' },
      GBP: { factor: null, name: 'British Pound' },
      JPY: { factor: null, name: 'Japanese Yen' },
      CNY: { factor: null, name: 'Chinese Yuan' },
      INR: { factor: null, name: 'Indian Rupee' },
      AUD: { factor: null, name: 'Australian Dollar' },
      CAD: { factor: null, name: 'Canadian Dollar' },
      CHF: { factor: null, name: 'Swiss Franc' },
      SAR: { factor: null, name: 'Saudi Riyal' },
      AED: { factor: null, name: 'UAE Dirham' },
      EGP: { factor: null, name: 'Egyptian Pound' },
      TRY: { factor: null, name: 'Turkish Lira' },
      BTC: { factor: null, name: 'Bitcoin' },
    },
  },
  time: {
    base: 's',
    name: 'Time',
    units: {
      s: { factor: 1, name: 'Second' },
      min: { factor: 60, name: 'Minute' },
      h: { factor: 3600, name: 'Hour' },
      day: { factor: 86400, name: 'Day' },
      week: { factor: 604800, name: 'Week' },
      month: { factor: 2629800, name: 'Month (30 days)' },
      year: { factor: 31557600, name: 'Year (365.25 days)' },
      decade: { factor: 315576000, name: 'Decade' },
      century: { factor: 3155760000, name: 'Century' },
    },
  },
  speed: {
    base: 'm/s',
    name: 'Speed',
    units: {
      'm/s': { factor: 1, name: 'Meter/second' },
      'km/h': { factor: 0.277778, name: 'Kilometer/hour' },
      mph: { factor: 0.44704, name: 'Mile/hour' },
      'ft/s': { factor: 0.3048, name: 'Foot/second' },
      knot: { factor: 0.514444, name: 'Knot' },
      mach: { factor: 343, name: 'Mach (sea level)' },
    },
  },
}

const tempFormulas: Record<string, (v: number) => number> = {
  'C>F': (v) => v * 9/5 + 32,
  'F>C': (v) => (v - 32) * 5/9,
  'C>K': (v) => v + 273.15,
  'K>C': (v) => v - 273.15,
  'F>K': (v) => (v - 32) * 5/9 + 273.15,
  'K>F': (v) => v * 9/5 - 459.67,
  'C>R': (v) => (v + 273.15) * 9/5,
  'R>C': (v) => (v - 491.67) * 5/9,
  'F>R': (v) => v + 459.67,
  'R>F': (v) => v - 459.67,
  'K>R': (v) => v * 9/5,
  'R>K': (v) => v * 5/9,
}

export const quickPairs: QuickPair[] = [
  ['cm', 'in', 'length'], ['in', 'cm', 'length'],
  ['kg', 'lb', 'weight'], ['lb', 'kg', 'weight'],
  ['C', 'F', 'temperature'], ['F', 'C', 'temperature'],
  ['mm', 'in', 'length'], ['in', 'mm', 'length'],
  ['m', 'ft', 'length'], ['ft', 'm', 'length'],
  ['km', 'mi', 'length'], ['mi', 'km', 'length'],
  ['cm', 'ft', 'length'], ['ft', 'cm', 'length'],
  ['g', 'oz', 'weight'], ['oz', 'g', 'weight'],
  ['L', 'galUS', 'volume'], ['galUS', 'L', 'volume'],
  ['km/h', 'mph', 'speed'], ['mph', 'km/h', 'speed'],
]

export function getUnitKeys(category: string): string[] {
  const cat = conversionData[category]
  if (!cat) return []
  return Object.keys(cat.units)
}

export function convert(
  value: string,
  fromUnit: string,
  toUnit: string,
  category: string
): number | null {
  if (value === '' || value === null || isNaN(Number(value))) return null
  const num = Number(value)

  if (category === 'temperature') {
    const key = fromUnit + '>' + toUnit
    if (tempFormulas[key]) return tempFormulas[key](num)
    return num
  }

  if (category === 'currency') {
    const data = conversionData.currency as CategoryDef & { rates?: Record<string, number> }
    if (!data.rates) return null
    const fromRate = data.rates[fromUnit]
    const toRate = data.rates[toUnit]
    if (!fromRate || !toRate) return null
    return (num / fromRate) * toRate
  }

  const cat = conversionData[category]
  if (!cat) return null
  const fromF = cat.units[fromUnit]?.factor
  const toF = cat.units[toUnit]?.factor
  if (fromF == null || toF == null) return null
  return num * fromF / toF
}

export function formatResult(value: number | null | undefined): string {
  if (value === null || value === undefined) return '\u2014'
  if (Math.abs(value) >= 1e9 || (Math.abs(value) < 1e-6 && value !== 0)) {
    return value.toExponential(4)
  }
  if (Number.isInteger(value)) return value.toString()
  const fixed = value.toFixed(6)
  return parseFloat(fixed).toString()
}

const CURRENCY_CACHE_KEY = 'uc_currency_rates'
const CURRENCY_TS_KEY = 'uc_currency_timestamp'

export function getCachedRates(): boolean {
  try {
    const raw = localStorage.getItem(CURRENCY_CACHE_KEY)
    const ts = localStorage.getItem(CURRENCY_TS_KEY)
    if (raw && ts) {
      const data = conversionData.currency as CategoryDef & { rates?: Record<string, number>; cachedAt?: number }
      data.rates = JSON.parse(raw)
      data.cachedAt = parseInt(ts, 10)
      return true
    }
  } catch {}
  return false
}

function setCachedRates(rates: Record<string, number>) {
  try {
    localStorage.setItem(CURRENCY_CACHE_KEY, JSON.stringify(rates))
    localStorage.setItem(CURRENCY_TS_KEY, String(Date.now()))
    const data = conversionData.currency as CategoryDef & { rates?: Record<string, number>; cachedAt?: number; lastUpdated?: string }
    data.rates = rates
    data.cachedAt = Date.now()
  } catch {}
}

export async function fetchCurrencyRates(): Promise<Record<string, number>> {
  const resp = await fetch('https://open.er-api.com/v6/latest/USD')
  const data = await resp.json()
  if (data.rates) {
    setCachedRates(data.rates)
    const currency = conversionData.currency as CategoryDef & { lastUpdated?: string }
    currency.lastUpdated = data.time_last_update_utc || new Date().toISOString()
    return data.rates
  }
  throw new Error('Invalid response')
}
