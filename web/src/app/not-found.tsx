import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>There is nothing at this address.</p>
      <p><Link href="/trades">Go to trades</Link></p>
    </main>
  );
}
