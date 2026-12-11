"use client";

export default function TradesError({ reset }: { reset: () => void }) {
  return (
    <main>
      <h1>Trade Management</h1>
      <p role="alert" className="error">Unable to load trades. Check the API is running and try again.</p>
      <button type="button" onClick={reset}>Try again</button>
    </main>
  );
}
