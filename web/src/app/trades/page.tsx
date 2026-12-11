import Link from "next/link";
import { connection } from "next/server";
import { formatPrice, formatQuantity, formatTradeTime } from "../../lib/trade";
import { getTrades } from "../../lib/trade-api";
import CloseButton from "./close-button";
import CreateTradeForm from "./create-trade-form";

export default async function TradesPage() {
  await connection();
  const trades = await getTrades();

  return (
    <main>
      <h1>Trade Management</h1>
      <p>View and manage trades.</p>
      <section className="panel">
        <h2>New trade</h2>
        <CreateTradeForm />
      </section>
      <section className="panel">
        <h2>Trades</h2>
        {trades.length === 0 ? (
          <p>No trades yet. Use the form above to create the first one.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Symbol</th>
                  <th scope="col">Side</th>
                  <th scope="col" className="num">Quantity</th>
                  <th scope="col" className="num">Price</th>
                  <th scope="col">Status</th>
                  <th scope="col">Created</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {trades.map((trade) => (
                  <tr key={trade.id}>
                    <td><Link href={`/trades/${trade.id}`}>{trade.symbol}</Link></td>
                    <td>{trade.side}</td>
                    <td className="num">{formatQuantity(trade.quantity)}</td>
                    <td className="num">{formatPrice(trade.price)}</td>
                    <td><span className={trade.status === "Closed" ? "badge closed" : "badge"}>{trade.status}</span></td>
                    <td><time dateTime={trade.createdAt}>{formatTradeTime(trade.createdAt)}</time></td>
                    <td><CloseButton trade={trade} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
