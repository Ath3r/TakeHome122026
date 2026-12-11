import Link from "next/link";

export default function TradeNotFound() {
  return (
    <main>
      <p><Link href="/trades">Back to trades</Link></p>
      <h1>Trade not found</h1>
      <p>This trade doesn&apos;t exist. It may have been mistyped, or the API was restarted and its in-memory data reset.</p>
    </main>
  );
}
