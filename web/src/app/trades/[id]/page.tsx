import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrade } from "../../../lib/trade-api";
import TradeDetail from "./trade-detail";

export default async function TradePage({ params }: PageProps<"/trades/[id]">) {
  const { id } = await params;
  const trade = await getTrade(id);
  if (!trade) notFound();

  return (
    <main>
      <p><Link href="/trades">Back to trades</Link></p>
      <h1>Trade details</h1>
      <TradeDetail trade={trade} />
    </main>
  );
}
