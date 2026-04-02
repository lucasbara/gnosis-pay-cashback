import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface GlobalInputsProps {
  gnoPrice: number
  monthlySpend: number
  onMonthlySpendChange: (v: number) => void
  priceDrop: number
  onPriceDropChange: (v: number) => void
  hasNft: boolean
  onNftChange: (v: boolean) => void
  sellGno: boolean
  onSellGnoChange: (v: boolean) => void
  period: "1" | "end" | "12"
  onPeriodChange: (v: "1" | "end" | "12") => void
  daysUntilEnd: number
}

export function GlobalInputs({
  gnoPrice,
  monthlySpend,
  onMonthlySpendChange,
  priceDrop,
  onPriceDropChange,
  hasNft,
  onNftChange,
  sellGno,
  onSellGnoChange,
  period,
  onPeriodChange,
  daysUntilEnd,
}: GlobalInputsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label>Monthly spend</Label>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">$</span>
            <Input
              type="number"
              value={monthlySpend}
              onChange={(e) => {
                const v = Number(e.target.value)
                if (v >= 500 && v <= 30000) onMonthlySpendChange(v)
              }}
              className="h-8 w-24 tabular-nums"
              min={500}
              max={30000}
            />
          </div>
        </div>
        <Slider
          value={[monthlySpend]}
          onValueChange={([v]) => onMonthlySpendChange(v)}
          min={500}
          max={30000}
          step={100}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>$500</span>
          <span>$30,000</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label>Bear market scenario</Label>
          <div className="flex items-center gap-1">
            <Input
              type="number"
              value={priceDrop}
              onChange={(e) => {
                const v = Number(e.target.value)
                if (v >= 0 && v <= 70) onPriceDropChange(v)
              }}
              className="h-8 w-16 tabular-nums"
              min={0}
              max={70}
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>
        <Slider
          value={[priceDrop]}
          onValueChange={([v]) => onPriceDropChange(v)}
          min={0}
          max={70}
          step={1}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span>70%</span>
        </div>
        <p className={`text-xs tabular-nums ${priceDrop > 0 && gnoPrice > 0 ? "text-destructive" : "invisible"}`}>
          GNO → ${(gnoPrice * (1 - priceDrop / 100)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
      <div className="flex flex-col justify-center gap-4">
        <div className="flex items-center justify-between">
          <Label>Time period</Label>
          <Select value={period} onValueChange={(v) => onPeriodChange(v as "1" | "end" | "12")}>
            <SelectTrigger className="h-8 w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 month</SelectItem>
              <SelectItem value="end">Until 30 Jun ({daysUntilEnd} days)</SelectItem>
              <SelectItem value="12">1 year</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="nft-toggle">OG NFT bonus (+1%)</Label>
          <Switch id="nft-toggle" checked={hasNft} onCheckedChange={onNftChange} />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="sell-toggle">Sell GNO instead</Label>
          <Switch id="sell-toggle" checked={sellGno} onCheckedChange={onSellGnoChange} />
        </div>
      </div>
    </div>
  )
}
