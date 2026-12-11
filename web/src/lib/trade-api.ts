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

/** The trade with this id, or null when the API reports 404. Other failures throw to the error boundary. */
export async function getTrade(id: string): Promise<Trade | null> {
  const response = await fetch(new URL(`/api/trades/${encodeURIComponent(id)}`, tradeApiOrigin), {
    cache: "no-store",
  });

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Unable to load trade (${response.status})`);
  return response.json();
}
