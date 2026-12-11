import "server-only";
import type { Trade } from "./trade";

export const tradeApiOrigin = process.env.TRADE_API_ORIGIN ?? "http://localhost:5050";

export async function getTrades(): Promise<Trade[]> {
  const response = await fetch(new URL("/api/trades", tradeApiOrigin), {
    next: { revalidate: 300 },
  });

  if (!response.ok) throw new Error(`Unable to load trades (${response.status})`);
  return response.json();
}
