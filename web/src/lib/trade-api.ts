import "server-only";
import type { Trade } from "./trade";

export const tradeApiOrigin = process.env.TRADE_API_ORIGIN ?? "http://localhost:5050";

export async function getTrades(): Promise<Trade[]> {
  // Trades change on every create/close, so never serve this from the Data Cache:
  // router.refresh() and revalidation would otherwise still show a stale list.
  const response = await fetch(new URL("/api/trades", tradeApiOrigin), { cache: "no-store" });

  if (!response.ok) throw new Error(`Unable to load trades (${response.status})`);
  return response.json();
}
