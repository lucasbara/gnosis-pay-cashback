export interface Tier {
  gno: number
  baseRate: number
  weeklySpendCap: number
}

export const TIERS: Tier[] = [
  { gno: 0.1, baseRate: 0.01, weeklySpendCap: 250 },
  { gno: 1, baseRate: 0.02, weeklySpendCap: 375 },
  { gno: 10, baseRate: 0.03, weeklySpendCap: 500 },
  { gno: 100, baseRate: 0.04, weeklySpendCap: 1250 },
]

export interface TierMetrics {
  tier: Tier
  costToEnter: number
  effectiveRate: number
  monthlyCashback: number
  periodCashback: number
  capitalLoss: number
  breakevenMonths: number | null
  opportunityCost: number
  netProfit: number
  netRoi: number
}

export function getDaysUntilEnd(): number {
  const now = new Date()
  const end = new Date(2026, 5, 30) // June 30 2026
  const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  return Math.max(0, diff)
}

export function calculateTierMetrics(
  tier: Tier,
  gnoPrice: number,
  monthlySpend: number,
  priceDrop: number,
  hasNft: boolean,
  sellGno: boolean,
  marketReturn: number,
  periodMonths: number
): TierMetrics {
  const costToEnter = tier.gno * gnoPrice
  const effectiveRate = tier.baseRate + (hasNft ? 0.01 : 0)

  // Cap monthly spend to weekly cap × 4.33
  const cappedMonthlySpend = Math.min(monthlySpend, tier.weeklySpendCap * 4.33)
  const monthlyCashback = cappedMonthlySpend * effectiveRate
  const periodCashback = monthlyCashback * periodMonths

  const capitalLoss = costToEnter * (priceDrop / 100)

  const breakevenMonths =
    costToEnter > 0 && monthlyCashback > 0
      ? costToEnter / monthlyCashback
      : null

  const opportunityCost = sellGno
    ? costToEnter * (marketReturn / 100) * (periodMonths / 12)
    : 0

  const netProfit = periodCashback - capitalLoss - opportunityCost

  const netRoi = costToEnter > 0 ? netProfit / costToEnter : 0

  return {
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
  }
}
