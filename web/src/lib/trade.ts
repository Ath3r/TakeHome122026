export type Trade = {
  id: string;
  symbol: string;
  side: "Buy" | "Sell";
  quantity: number;
  price: number;
  status: "Open" | "Closed";
  createdAt: string;
};

/** RFC 9457 error body returned by the trade API (and relayed by Next.js). */
export type ProblemDetails = {
  title?: string;
  detail?: string;
  status?: number;
  /** Validation errors keyed by request field (symbol, side, quantity, price). */
  errors?: Record<string, string[]>;
};

/** Outcome of a mutation, carrying the API's real status and body either way. */
export type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; problem: ProblemDetails };

export function problemMessage(problem: ProblemDetails) {
  return problem.title ?? problem.detail ?? "Something went wrong. Try again.";
}

const tradeTime =new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export function formatTradeTime(createdAt: string) {
  return `${tradeTime.format(new Date(createdAt))} UTC`;
}
