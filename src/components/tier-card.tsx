import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Info } from "lucide-react"
import type { TierMetrics } from "@/lib/cashback"

interface TierCardProps {
  metrics: TierMetrics
  isBest: boolean
  sellGno: boolean
  periodMonths: number
}

function formatUsd(n: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function BreakevenBar({ months }: { months: number | null }) {
  if (months === null) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-2 flex-1 rounded-full bg-muted" />
        <span className="text-xs text-muted-foreground">N/A</span>
      </div>
    )
  }

  const capped = Math.min(months, 12)
  const pct = (capped / 12) * 100

  let barColor = "bg-chart-1"
  if (months >= 8) barColor = "bg-destructive"
  else if (months >= 3) barColor = "bg-amber-500"

  return (
    <div className="flex items-center gap-2">
      <div className="h-2 flex-1 rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="min-w-[3.5rem] text-right text-xs tabular-nums font-medium">
        {months.toFixed(1)} mo
      </span>
    </div>
  )
}

function MetricRow({
  label,
  value,
  valueClass,
  tooltip,
}: {
  label: string
  value: string
  valueClass?: string
  tooltip?: string
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        {label}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground/60" />
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-56 text-xs">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        )}
      </span>
      <span className={`text-sm font-medium tabular-nums ${valueClass ?? ""}`}>
        {value}
      </span>
    </div>
  )
}

function periodLabel(months: number) {
  if (months === 1) return "1 mo"
  if (months === 12) return "12 mo"
  return `${months.toFixed(0)} mo`
}

export function TierCard({ metrics, isBest, sellGno, periodMonths }: TierCardProps) {
  const {
    tier,
    costToEnter,
    effectiveRate,
    monthlyCashback,
    periodCashback,
    capitalLoss,
    breakevenMonths,
    opportunityCost,
    netProfit,
    netRoi,
  } = metrics

  const pLabel = periodLabel(periodMonths)

  return (
    <Card
      className={`transition-all duration-500 ${
        isBest
          ? "ring-2 ring-primary shadow-lg shadow-primary/10"
          : "ring-1 ring-transparent"
      }`}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {tier.gno} GNO
          </CardTitle>
          <div className="flex gap-1.5">
            <div
              className={`grid transition-all duration-500 ${
                isBest
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <Badge variant="default">Best value</Badge>
              </div>
            </div>
            <Badge variant="secondary">
              {(effectiveRate * 100).toFixed(0)}% back
            </Badge>
          </div>
        </div>
        <CardDescription>
          Cost to enter: ${formatUsd(costToEnter)}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <MetricRow
          label="Monthly cashback"
          value={`+$${formatUsd(monthlyCashback)}`}
          valueClass="text-chart-1"
          tooltip={`Capped at $${(tier.weeklySpendCap * 4.33).toLocaleString("en-US", { maximumFractionDigits: 0 })}/mo (${tier.weeklySpendCap.toLocaleString("en-US")} weekly limit × 4.33)`}
        />
        <MetricRow
          label={`Period cashback (${pLabel})`}
          value={`+$${formatUsd(periodCashback)}`}
          valueClass="text-chart-1"
        />
        <Separator />
        <MetricRow
          label="Capital loss"
          value={capitalLoss > 0 ? `-$${formatUsd(capitalLoss)}` : "$0.00"}
          valueClass={capitalLoss > 0 ? "text-destructive" : ""}
          tooltip="Loss if GNO drops by the bear market % you set"
        />
        {sellGno && (
          <MetricRow
            label="Opportunity cost"
            value={`-$${formatUsd(opportunityCost)}`}
            valueClass="text-destructive"
            tooltip="What you'd earn investing this capital at the expected market return instead"
          />
        )}
        <Separator />
        <div className="flex flex-col gap-1.5">
          <span className="text-sm text-muted-foreground">Breakeven</span>
          <BreakevenBar months={breakevenMonths} />
        </div>
        <Separator />
        <MetricRow
          label={`Net profit (${pLabel})`}
          value={`${netProfit >= 0 ? "+" : "−"}$${formatUsd(Math.abs(netProfit))}`}
          valueClass={netProfit >= 0 ? "text-chart-1" : "text-destructive"}
        />
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Net ROI ({pLabel})</span>
          <span
            className={`font-heading text-xl font-semibold tabular-nums ${
              netRoi >= 0 ? "text-chart-1" : "text-destructive"
            }`}
          >
            {netRoi >= 0 ? "+" : ""}
            {(netRoi * 100).toFixed(1)}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
