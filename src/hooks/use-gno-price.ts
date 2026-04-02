import { useQuery } from "@tanstack/react-query"
import axios from "axios"

const REFETCH_INTERVAL = 30 * 1000
const STALE_TIME = 15 * 1000
const RETRIES = 2

async function fetchFromBinance(): Promise<number> {
  const { data } = await axios.get<{ price: string }>(
    "https://api.binance.com/api/v3/ticker/price?symbol=GNOUSDT"
  )
  const price = parseFloat(data.price)
  if (isNaN(price)) throw new Error("Invalid Binance response")
  return price
}

async function fetchFromCoinGecko(): Promise<number> {
  const { data } = await axios.get<{ gnosis: { usd: number } }>(
    "https://api.coingecko.com/api/v3/simple/price?ids=gnosis&vs_currencies=usd"
  )
  const price = data?.gnosis?.usd
  if (typeof price !== "number") throw new Error("Invalid CoinGecko response")
  return price
}

async function fetchGnoPrice(): Promise<number> {
  try {
    return await fetchFromBinance()
  } catch {
    return await fetchFromCoinGecko()
  }
}

export function useGnoPrice() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["gno-price"],
    queryFn: fetchGnoPrice,
    refetchInterval: REFETCH_INTERVAL,
    staleTime: STALE_TIME,
    retry: RETRIES,
  })

  return {
    price: data ?? null,
    isLoading,
    error: error ? "Could not fetch live price" : null,
  }
}
