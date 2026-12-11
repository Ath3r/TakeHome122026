import { formatPrice, formatQuantity, formatTradeTime, type Trade } from "../../../lib/trade";
import CloseButton from "../close-button";

export default function TradeDetail({ trade }: { trade: Trade }) {
  return (
    <section className="panel">
      <h2>{trade.symbol}</h2>
      <dl className="details">
        <dt>Side</dt>
        <dd>{trade.side}</dd>
        <dt>Quantity</dt>
        <dd>{formatQuantity(trade.quantity)}</dd>
        <dt>Price</dt>
        <dd>{formatPrice(trade.price)}</dd>
        <dt>Status</dt>
        <dd><span className={trade.status === "Closed" ? "badge closed" : "badge"}>{trade.status}</span></dd>
        <dt>Created</dt>
        <dd><time dateTime={trade.createdAt}>{formatTradeTime(trade.createdAt)}</time></dd>
      </dl>
      <CloseButton trade={trade} />
    </section>
  );
}
