namespace TradeApi;

public static class TradeValidation
{
    /// <summary>
    /// Validates a create request. On success returns the normalised trade (symbol trimmed and
    /// upper-cased) and an empty error map; otherwise returns errors keyed by camelCase field name,
    /// matching the JSON property names so clients can show each message next to its field.
    /// </summary>
    public static (NewTrade? Trade, Dictionary<string, string[]> Errors) Validate(CreateTradeRequest request)
    {
        var errors = new Dictionary<string, string[]>();

        var symbol = request.Symbol?.Trim();
        if (string.IsNullOrEmpty(symbol))
            errors["symbol"] = ["Symbol is required."];

        // Compare against the enum names exactly: Enum.TryParse would also accept "buy" or "0".
        TradeSide? side = request.Side switch
        {
            nameof(TradeSide.Buy) => TradeSide.Buy,
            nameof(TradeSide.Sell) => TradeSide.Sell,
            _ => null,
        };
        if (side is null)
            errors["side"] = ["Side must be Buy or Sell."];

        ValidatePositive(request.Quantity, "quantity", "Quantity", errors);
        ValidatePositive(request.Price, "price", "Price", errors);

        if (errors.Count > 0)
            return (null, errors);

        return (new NewTrade(symbol!.ToUpperInvariant(), side!.Value, request.Quantity!.Value, request.Price!.Value), errors);
    }

    private static void ValidatePositive(decimal? value, string key, string label, Dictionary<string, string[]> errors)
    {
        if (value is null)
            errors[key] = [$"{label} is required."];
        else if (value <= 0)
            errors[key] = [$"{label} must be greater than 0."];
    }
}
