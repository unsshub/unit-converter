import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card } from '@/components/ui/card'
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
    <Card className="p-5">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground min-w-10">
            From
          </span>
          <Select value={from} onValueChange={onFromChange}>
            <SelectTrigger disabled={isCurrency && loading} className="flex-1">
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
          <span className="text-sm font-medium text-muted-foreground min-w-10">
            To
          </span>
          <Select value={to} onValueChange={onToChange}>
            <SelectTrigger disabled={isCurrency && loading} className="flex-1">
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
          >
            <ArrowLeftRight className="h-4 w-4" />
          </Button>
        </div>

        <div>
          <Input
            type="text"
            inputMode="decimal"
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            placeholder="Enter value"
            className="h-11 text-base font-medium"
          />
          <div className="mt-3 py-3 text-center text-2xl font-bold text-primary bg-muted/50 rounded-lg min-h-[48px] flex items-center justify-center tabular-nums">
            {formatResult(result)}
          </div>
        </div>

        {isCurrency && currencyMsg && (
          <p className="text-xs text-muted-foreground text-center">
            {currencyMsg}
          </p>
        )}
      </div>
    </Card>
  )
}
