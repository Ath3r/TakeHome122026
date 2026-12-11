"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CloseButton({ id }: { id: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function closeTrade() {
    setPending(true);
    setMessage("");

    try {
      const response = await fetch(`/api/trades/${id}/close`, { method: "PATCH" });
      if (!response.ok) throw new Error("Unable to close trade.");
      setMessage("Trade closed.");
      router.refresh();
    } catch {
      setMessage("Unable to close trade.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button type="button" onClick={closeTrade} disabled={pending}>
        {pending ? "Closing…" : "Close"}
      </button>
      {message && <p role="status">{message}</p>}
    </>
  );
}
