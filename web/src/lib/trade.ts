export type Trade = {
  id: string;
  symbol: string;
  side: "Buy" | "Sell";
  quantity: number;
  price: number;
  status: "Open" | "Closed";
  createdAt: string;
};

const tradeTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export function formatTradeTime(createdAt: string) {
  return `${tradeTime.format(new Date(createdAt))} UTC`;
}
