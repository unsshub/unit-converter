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
      <header className="hero-gradient text-center pt-10 pb-8 px-4 relative">
        <div className="absolute inset-0 bg-[#0B1220]/20 pointer-events-none" />
        <div className="relative">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Unit Converter
          </h1>
          <p className="text-sm text-white/70 mt-2 font-medium">
            Instant, offline-ready conversions
          </p>
        </div>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="flex overflow-x-auto gap-1 px-4 py-3 bg-background/90 backdrop-blur-xl sticky top-0 z-10 h-auto rounded-none justify-start border-b border-border">
          {categories.map((id) => (
            <TabsTrigger
              key={id}
              value={id}
              className="shrink-0 rounded-lg px-4 py-1.5 text-sm font-medium data-[state=active]:bg-[#1F2937] data-[state=active]:text-foreground text-muted-foreground"
            >
              {tabLabel(id)}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="flex-1 max-w-xl w-full mx-auto p-4 pt-6">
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

      <footer className="text-center py-5 px-4 text-xs text-muted-foreground border-t border-border bg-background">
        Rates from{' '}
        <a
          href="https://open.er-api.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 transition-colors"
        >
          open.er-api.com
        </a>
      </footer>
    </div>
  )
}
