import { formatTradeTime, type Trade } from "../../../lib/trade";
import CloseButton from "../close-button";

export default function TradeDetail({ trade }: { trade: Trade }) {
  return (
    <section className="panel">
      <h2>{trade.symbol}</h2>
      <dl>
        <dt>Side</dt>
        <dd>{trade.side}</dd>
        <dt>Quantity</dt>
        <dd>{trade.quantity}</dd>
        <dt>Price</dt>
        <dd>{trade.price}</dd>
        <dt>Status</dt>
        <dd>{trade.status}</dd>
        <dt>Created</dt>
        <dd><time dateTime={trade.createdAt}>{formatTradeTime(trade.createdAt)}</time></dd>
      </dl>
      <CloseButton trade={trade} />
    </section>
  );
}
