namespace TradeApi;

public enum TradeSide { Buy, Sell }
public enum TradeStatus { Open, Closed }
public record Trade(Guid Id, string Symbol, TradeSide Side, decimal Quantity, decimal Price, TradeStatus Status, DateTimeOffset CreatedAt);

// Fields are nullable so a missing value can be reported as "required" instead of
// silently deserialising to null/0 and failing with a less helpful message.
public record CreateTradeRequest(string? Symbol, string? Side, decimal? Quantity, decimal? Price);

/// <summary>A create request that has passed validation and been normalised.</summary>
public record NewTrade(string Symbol, TradeSide Side, decimal Quantity, decimal Price);
