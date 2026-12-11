import Link from "next/link";
import TradeDetail from "./trade-detail";

export default async function TradePage({ params }: PageProps<"/trades/[id]">) {
  const { id } = await params;

  return (
    <main>
      <p><Link href="/trades">Back to trades</Link></p>
      <h1>Trade details</h1>
      <TradeDetail key={id} id={id} />
    </main>
  );
}
