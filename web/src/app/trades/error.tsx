"use client";

import { useEffect } from "react";

export default function TradesError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <h1>Trade Management</h1>
      <p role="alert" className="error">The trade service could not be reached. Check the API is running and try again.</p>
      {/* retry() re-fetches the segment's server data; reset() would only re-render the stale error. */}
      <button type="button" onClick={() => retry()}>Try again</button>
    </main>
  );
}
