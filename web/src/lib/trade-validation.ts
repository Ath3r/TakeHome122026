export type TradeFormValues = { symbol: string; side: string; quantity: string; price: string };
export type TradeField = keyof TradeFormValues;
export type FieldErrors = Partial<Record<TradeField, string>>;

export const tradeFields: TradeField[] = ["symbol", "side", "quantity", "price"];

/**
 * Mirrors the API's create rules (api/TradeValidation.cs) and messages, so users see the same
 * feedback before submitting that the API would return. The API remains the source of truth.
 */
export function validateTradeForm(values: TradeFormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.symbol.trim()) errors.symbol = "Symbol is required.";
  if (values.side !== "Buy" && values.side !== "Sell") errors.side = "Side must be Buy or Sell.";

  const quantity = positiveNumberError(values.quantity, "Quantity");
  if (quantity) errors.quantity = quantity;
  const price = positiveNumberError(values.price, "Price");
  if (price) errors.price = price;

  return errors;
}

function positiveNumberError(raw: string, label: string) {
  if (raw.trim() === "") return `${label} is required.`;
  const value = Number(raw);
  if (!Number.isFinite(value)) return `${label} must be a number.`;
  if (value <= 0) return `${label} must be greater than 0.`;
  return undefined;
}
