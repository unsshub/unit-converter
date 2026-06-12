import { Input } from '@/components/ui/input'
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
        const toName = catData?.units[toU]?.name ?? toU
        const key = 'v' + i
        const val = values[key] ?? ''
        const result = convert(val, fromU, toU, cat)
        return (
          <div key={key} className="glass-card rounded-xl p-3.5">
            <div className="text-[11px] font-semibold text-[#94A3B8] mb-2 tracking-wide uppercase">
              {fromName} → {toName}
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                inputMode="decimal"
                value={val}
                onChange={(e) => onValueChange(key, e.target.value)}
                placeholder="0"
                className="h-9 text-sm flex-1 bg-[#0B1220]/60 border-[#2A3445]/50 focus:bg-[#0B1220]/80"
              />
              <span className="text-sm font-semibold text-primary min-w-[48px] text-right tabular-nums">
                {formatResult(result)}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
