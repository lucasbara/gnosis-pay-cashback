import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Radio } from "lucide-react"

interface PriceDisplayProps {
  livePrice: number | null
  isLoading: boolean
  error: string | null
}

export function PriceDisplay({
  livePrice,
  isLoading,
  error,
}: PriceDisplayProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        {isLoading ? (
          <Skeleton className="h-8 w-28" />
        ) : (
          <>
            {livePrice !== null && (
              <div className="flex items-center gap-2">
                <a
                  href="https://coinmarketcap.com/currencies/gnosis/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-2xl font-semibold tabular-nums underline-offset-2 hover:underline"
                >
                  GNO ${livePrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </a>
                <Badge variant="default" className="gap-1">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  Live
                </Badge>
              </div>
            )}
            {error && !livePrice && (
              <span className="text-sm text-muted-foreground">{error}</span>
            )}
          </>
        )}
      </div>
    </div>
  )
}
