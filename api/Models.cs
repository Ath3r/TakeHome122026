namespace TradeApi;

public enum TradeSide { Buy, Sell }
public enum TradeStatus { Open, Closed }
public record Trade(Guid Id, string Symbol, TradeSide Side, decimal Quantity, decimal Price, TradeStatus Status, DateTimeOffset CreatedAt);
public record CreateTradeRequest(string? Symbol, string? Side, decimal Quantity, decimal Price);
