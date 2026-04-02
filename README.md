# Gnosis Pay Cashback Calculator

Compare ROI across GNO tiers to find the best cashback strategy for the [Gnosis Pay Intermediary Cashback Programme](https://help.gnosispay.com/hc/en-us/articles/40288567337876-Intermediary-Cashback-Programme).

## Features

- **Live GNO price** — fetched from Binance (CoinGecko fallback), auto-refreshes every 30s
- **4 tier comparison** — 0.1, 1, 10, and 100 GNO with official rates and weekly spend caps
- **Bear market scenario** — simulate GNO price drops from 0% to 70%
- **OG NFT bonus** — toggle the +1% cashback bonus
- **Sell GNO instead** — model opportunity cost of holding GNO vs investing elsewhere
- **Flexible time periods** — calculate for 1 month, until programme end (30 Jun 2026), or 1 year
- **Best value highlight** — automatically identifies the tier with highest net profit
- **Dark mode** — respects system preference with manual toggle

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui (Radix UI)
- TanStack React Query
- Axios

## Getting Started

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Data Source

All cashback rates, tiers, and weekly spend caps are based on the official [Gnosis Pay Help Center article](https://help.gnosispay.com/hc/en-us/articles/40288567337876-Intermediary-Cashback-Programme).

| Min GNO | Base Rate | With OG NFT | Weekly Spend Cap |
| ------- | --------- | ----------- | ---------------- |
| 0.1     | 1%        | 2%          | $250             |
| 1       | 2%        | 3%          | $375             |
| 10      | 3%        | 4%          | $500             |
| 100     | 4%        | 5%          | $1,250           |

## License

MIT
