"use client";

import { useState, useTransition } from "react";
import { problemMessage, type Trade } from "../../lib/trade";
import { closeTradeAction } from "./actions";

type Feedback = { kind: "success" | "error"; text: string } | null;

/**
 * Close control for one trade. It stays mounted when the trade becomes closed so that its
 * feedback survives the refresh, e.g. a 409 "already closed" message after the row flips to Closed.
 */
export default function CloseButton({ trade }: { trade: Pick<Trade, "id" | "status"> }) {
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<Feedback>(null);
  // After a 404 there is nothing left to close, so retrying is pointless.
  const [gone, setGone] = useState(false);

  function close() {
    setFeedback(null);
    startTransition(async () => {
      const result = await closeTradeAction(trade.id);
      setGone(!result.ok && result.status === 404);
      setFeedback(
        result.ok
          ? { kind: "success", text: "Trade closed." }
          : { kind: "error", text: problemMessage(result.problem) },
      );
    });
  }

  return (
    <div className="close-control">
      {trade.status === "Open" && !gone && (
        <button type="button" onClick={close} disabled={pending}>
          {pending ? "Closing…" : "Close"}
        </button>
      )}
      {feedback && (
        <p role={feedback.kind === "error" ? "alert" : "status"} className={feedback.kind}>
          {feedback.text}
        </p>
      )}
    </div>
  );
}
