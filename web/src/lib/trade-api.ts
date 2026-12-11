import "server-only";
import type { ApiResult, ProblemDetails, Trade } from "./trade";

export const tradeApiOrigin = process.env.TRADE_API_ORIGIN ?? "http://localhost:5050";

/**
 * Sends a mutation to the API and returns its real status with either the parsed body or the
 * ProblemDetails it sent. Never throws: an unreachable API becomes a 502 problem, so callers
 * can always show the user what happened.
 */
async function mutate<T>(path: string, init: RequestInit): Promise<ApiResult<T>> {
  let response: Response;
  try {
    response = await fetch(new URL(path, tradeApiOrigin), { ...init, cache: "no-store" });
  } catch {
    return {
      ok: false,
      status: 502,
      problem: { status: 502, title: "Trade API unavailable", detail: "The trade service could not be reached." },
    };
  }

  if (response.ok) return { ok: true, status: response.status, data: await response.json() };
  return { ok: false, status: response.status, problem: await readProblem(response) };
}

async function readProblem(response: Response): Promise<ProblemDetails> {
  try {
    return await response.json();
  } catch {
    return { status: response.status, title: response.statusText || `Request failed (${response.status})` };
  }
}

export type CreateTradeInput = { symbol: string; side: string; quantity: number | null; price: number | null };

export function createTrade(input: CreateTradeInput) {
  return mutate<Trade>("/api/trades", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function closeTrade(id: string) {
  return mutate<Trade>(`/api/trades/${encodeURIComponent(id)}/close`, { method: "PATCH" });
}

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
