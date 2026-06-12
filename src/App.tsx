import { useState, useEffect } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { conversionData, getCachedRates } from '@/data/conversions'
import QuickConvert from '@/components/QuickConvert'
import CategoryConverter from '@/components/CategoryConverter'

interface TabState {
  value: string
  from?: string
  to?: string
}

const categories = [
  'quick',
  'length',
  'weight',
  'volume',
  'temperature',
  'area',
  'currency',
  'time',
  'speed',
] as const

const defaults: Record<string, { from: string; to: string }> = {
  length: { from: 'm', to: 'ft' },
  weight: { from: 'kg', to: 'lb' },
  volume: { from: 'L', to: 'galUS' },
  temperature: { from: 'C', to: 'F' },
  area: { from: 'm2', to: 'ft2' },
  currency: { from: 'USD', to: 'EUR' },
  time: { from: 's', to: 'min' },
  speed: { from: 'km/h', to: 'mph' },
}

function buildInitialState(): Record<string, TabState> {
  const s: Record<string, TabState> = {}
  for (const [cat, d] of Object.entries(defaults)) {
    s[cat] = { value: '', from: d.from, to: d.to }
  }
  return s
}

export default function App() {
  const [tabStates, setTabStates] = useState<Record<string, TabState>>(buildInitialState)
  const [quickValues, setQuickValues] = useState<Record<string, string>>({})
  const [activeTab, setActiveTab] = useState('quick')

  useEffect(() => { getCachedRates() }, [])

  function updateTab(key: string, patch: Partial<TabState>) {
    setTabStates((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }))
  }

  const tabLabel = (id: string) => {
    if (id === 'quick') return 'Quick'
    return conversionData[id]?.name ?? id
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="text-center py-4 px-4">
        <h1 className="text-xl font-bold tracking-tight">Unit Converter</h1>
        <p className="text-sm text-muted-foreground">Instant, offline-ready</p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="flex overflow-x-auto gap-1 px-3 py-2 bg-background border-b sticky top-0 z-10 h-auto rounded-none justify-start">
          {categories.map((id) => (
            <TabsTrigger
              key={id}
              value={id}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-sm"
            >
              {tabLabel(id)}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="flex-1 max-w-xl w-full mx-auto p-4">
          <TabsContent value="quick" className="mt-0">
            <QuickConvert
              values={quickValues}
              onValueChange={(key, v) => {
                setQuickValues((prev) => ({ ...prev, [key]: v }))
              }}
            />
          </TabsContent>

          {categories.filter((c) => c !== 'quick').map((cat) => (
            <TabsContent key={cat} value={cat} className="mt-0">
              <CategoryConverter
                category={cat}
                from={tabStates[cat]?.from ?? defaults[cat].from}
                to={tabStates[cat]?.to ?? defaults[cat].to}
                value={tabStates[cat]?.value ?? ''}
                onFromChange={(v) => updateTab(cat, { from: v })}
                onToChange={(v) => updateTab(cat, { to: v })}
                onValueChange={(v) => updateTab(cat, { value: v })}
              />
            </TabsContent>
          ))}
        </div>
      </Tabs>

      <footer className="text-center py-4 px-4 text-xs text-muted-foreground border-t mt-auto">
        Conversion rates from{' '}
        <a
          href="https://open.er-api.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          open.er-api.com
        </a>
      </footer>
    </div>
  )
}
