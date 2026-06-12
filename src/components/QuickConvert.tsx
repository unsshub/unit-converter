import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { quickPairs, convert, formatResult, conversionData } from '@/data/conversions'

interface QuickConvertProps {
  values: Record<string, string>
  onValueChange: (key: string, value: string) => void
}

export default function QuickConvert({ values, onValueChange }: QuickConvertProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {quickPairs.map((pair, i) => {
        const [fromU, toU, cat] = pair
        const catData = conversionData[cat]
        const fromName = catData?.units[fromU]?.name ?? fromU
        const key = 'v' + i
        const val = values[key] ?? ''
        const result = convert(val, fromU, toU, cat)
        return (
          <Card key={key} className="p-3">
            <div className="text-xs text-muted-foreground mb-1">
              {fromName} → {catData?.units[toU]?.name ?? toU}
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                inputMode="decimal"
                value={val}
                onChange={(e) => onValueChange(key, e.target.value)}
                placeholder="0"
                className="h-9 text-sm flex-1"
              />
              <span className="text-sm font-semibold text-primary min-w-[40px] text-right tabular-nums">
                {formatResult(result)}
              </span>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
