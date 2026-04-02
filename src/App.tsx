import { useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { useGnoPrice } from "@/hooks/use-gno-price"
import { TIERS, calculateTierMetrics, getDaysUntilEnd } from "@/lib/cashback"
import { PriceDisplay } from "@/components/price-display"
import { GlobalInputs } from "@/components/global-inputs"
import { TierCard } from "@/components/tier-card"

export function App() {
  const { price: livePrice, isLoading, error } = useGnoPrice()

  const [monthlySpend, setMonthlySpend] = useState(2000)
  const [priceDrop, setPriceDrop] = useState(20)
  const [hasNft, setHasNft] = useState(false)
  const [sellGno, setSellGno] = useState(false)
  const [marketReturn, setMarketReturn] = useState(10)
  const [period, setPeriod] = useState<"1" | "end" | "12">("end")

  const activePrice = livePrice ?? 0
  const daysUntilEnd = getDaysUntilEnd()
  const periodMonths = period === "1" ? 1 : period === "end" ? daysUntilEnd / 30.44 : 12

  const allMetrics = useMemo(() => {
    if (activePrice <= 0) return []
    return TIERS.map((tier) =>
      calculateTierMetrics(
        tier,
        activePrice,
        monthlySpend,
        priceDrop,
        hasNft,
        sellGno,
        marketReturn,
        periodMonths
      )
    )
  }, [activePrice, monthlySpend, priceDrop, hasNft, sellGno, marketReturn, periodMonths])

  const bestIdx = useMemo(() => {
    if (allMetrics.length === 0) return -1
    let best = 0
    for (let i = 1; i < allMetrics.length; i++) {
      if (allMetrics[i].netProfit > allMetrics[best].netProfit) best = i
    }
    return best
  }, [allMetrics])

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Gnosis Pay Cashback Calculator
          </h1>
          <p className="mt-1 text-muted-foreground">
            Compare ROI across GNO tiers to find your best cashback strategy.
          </p>
        </div>
        <Card className="mb-8">
          <CardContent className="flex flex-col gap-6 pt-0">
            <PriceDisplay
              livePrice={livePrice}
              isLoading={isLoading}
              error={error}
            />
            <Separator />
            <GlobalInputs
              gnoPrice={activePrice}
              monthlySpend={monthlySpend}
              onMonthlySpendChange={setMonthlySpend}
              priceDrop={priceDrop}
              onPriceDropChange={setPriceDrop}
              hasNft={hasNft}
              onNftChange={setHasNft}
              sellGno={sellGno}
              onSellGnoChange={setSellGno}
              period={period}
              onPeriodChange={setPeriod}
              daysUntilEnd={daysUntilEnd}
            />
          </CardContent>
        </Card>
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} className="h-80 rounded-4xl" />
            ))}
          </div>
        ) : activePrice > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {allMetrics.map((m, i) => (
              <TierCard
                key={m.tier.gno}
                metrics={m}
                isBest={i === bestIdx}
                sellGno={sellGno}
                periodMonths={periodMonths}
              />
            ))}
          </div>
        ) : null}
        <div className="mt-8 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-normal">
              Intermediary Programme
            </Badge>
            <span className="text-sm text-muted-foreground">
              Valid until 30 Jun 2026 · Extended from original Mar 2026 deadline
            </span>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Cashback paid weekly in GNO to your Gnosis Pay Safe. Excluded: ATM,
            utilities, insurance, money transfers, gambling.{" "}
            <a
              href="https://help.gnosispay.com/hc/en-us/articles/40288567337876-Intermediary-Cashback-Programme"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              Source: Gnosis Pay Help Center
            </a>
          </p>
        </div>
      </main>
      <footer className="border-t bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <p className="text-center text-xs text-muted-foreground">
            Made by{" "}
            <a
              href="https://www.github.com/lucasbara"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              Lucas Bara
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
