import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { ArrowLeftRight } from 'lucide-react'
import {
  conversionData,
  getUnitKeys,
  convert,
  formatResult,
  fetchCurrencyRates,
  getCachedRates,
} from '@/data/conversions'

interface CategoryConverterProps {
  category: string
  from: string
  to: string
  value: string
  onFromChange: (v: string) => void
  onToChange: (v: string) => void
  onValueChange: (v: string) => void
}

export default function CategoryConverter({
  category,
  from,
  to,
  value,
  onFromChange,
  onToChange,
  onValueChange,
}: CategoryConverterProps) {
  const units = getUnitKeys(category)
  const catData = conversionData[category]
  const isCurrency = category === 'currency'
  const [loading, setLoading] = useState(false)
  const [currencyMsg, setCurrencyMsg] = useState('')

  useEffect(() => {
    if (!isCurrency) return
    let cancelled = false

    if (!(catData as unknown as Record<string, unknown>).rates) {
      getCachedRates()
    }

    async function load() {
      setLoading(true)
      setCurrencyMsg('Loading exchange rates...')
      try {
        await fetchCurrencyRates()
        if (!cancelled) {
          setLoading(false)
          setCurrencyMsg('')
        }
      } catch {
        if (!cancelled) {
          setLoading(false)
          const hasRates = !!(catData as unknown as Record<string, unknown>).rates
          setCurrencyMsg(
            hasRates
              ? 'Could not update rates — using last available'
              : 'Could not load rates. Check your connection.'
          )
        }
      }
    }

    load()
    return () => { cancelled = true }
  }, [isCurrency, catData])

  const result = convert(value, from, to, category)

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#94A3B8] min-w-12 tracking-wide uppercase">
            From
          </span>
          <Select value={from} onValueChange={onFromChange}>
            <SelectTrigger disabled={isCurrency && loading} className="flex-1 bg-[#0B1220]/60 border-[#2A3445]/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {units.map((u) => (
                <SelectItem key={u} value={u}>
                  {catData?.units[u]?.name ?? u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#94A3B8] min-w-12 tracking-wide uppercase">
            To
          </span>
          <Select value={to} onValueChange={onToChange}>
            <SelectTrigger disabled={isCurrency && loading} className="flex-1 bg-[#0B1220]/60 border-[#2A3445]/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {units.map((u) => (
                <SelectItem key={u} value={u}>
                  {catData?.units[u]?.name ?? u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              onFromChange(to)
              onToChange(from)
            }}
            aria-label="Swap units"
            className="shrink-0 border-[#2A3445]/50 bg-[#0B1220]/40 hover:bg-[#1F2937] hover:text-foreground"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-3">
          <Input
            type="text"
            inputMode="decimal"
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            placeholder="Enter value"
            className="h-12 text-base font-medium bg-[#0B1220]/60 border-[#2A3445]/50 focus:bg-[#0B1220]/80"
          />
          <div className="py-4 px-4 text-center text-2xl font-semibold text-primary bg-primary/5 border border-primary/10 rounded-lg min-h-[56px] flex items-center justify-center tabular-nums tracking-tight">
            {formatResult(result)}
          </div>
        </div>

        {isCurrency && currencyMsg && (
          <p className="text-xs text-[#94A3B8] text-center leading-relaxed">
            {currencyMsg}
          </p>
        )}
      </div>
    </div>
  )
}
