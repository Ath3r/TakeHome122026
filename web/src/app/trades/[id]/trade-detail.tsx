"use client";

import { useEffect, useState } from "react";
import { formatTradeTime, type Trade } from "../../../lib/trade";

export default function TradeDetail({ id }: { id: string }) {
  const [trade, setTrade] = useState<Trade | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`http://localhost:5050/api/trades/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) throw new Error("Trade not found.");
        if (!response.ok) throw new Error("Unable to load trade.");
        return response.json() as Promise<Trade>;
      })
      .then(setTrade)
      .catch((reason: Error) => {
        if (!controller.signal.aborted) setError(reason.message);
      });

    return () => controller.abort();
  }, [id]);

  if (error) return <p role="alert" className="error">{error}</p>;
  if (!trade) return <p role="status">Loading trade…</p>;

  return (
    <section className="panel">
      <h2>{trade.symbol}</h2>
      <dl>
        <dt>Side</dt>
        <dd>{trade.side}</dd>
        <dt>Quantity</dt>
        <dd>{trade.quantity}</dd>
        <dt>Price</dt>
        <dd>{trade.price}</dd>
        <dt>Status</dt>
        <dd>{trade.status}</dd>
        <dt>Created</dt>
        <dd><time dateTime={trade.createdAt}>{formatTradeTime(trade.createdAt)}</time></dd>
      </dl>
    </section>
  );
}
