namespace TradeApi;

public static class SeedData
{
    public static List<Trade> Create()
    {
        var symbols = new[] { "EURUSD", "GBPUSD", "USDJPY", "XAUUSD", "BTCUSD" };
        var firstTrade = new DateTimeOffset(2025, 1, 2, 10, 0, 0, TimeSpan.Zero);
        var hoursBeforeFirst = new[] { 0, 2, 12, 14, 34, 40, 48, 64, 88, 112 };
        return hoursBeforeFirst.Select((hours, i) => new Trade(
            Guid.Parse($"00000000-0000-4000-8000-{i + 1:D12}"),
            symbols[i % symbols.Length], i % 2 == 0 ? TradeSide.Buy : TradeSide.Sell,
            1000m * (i + 1), 1.05m + i * 0.025m, i % 3 == 0 ? TradeStatus.Closed : TradeStatus.Open,
            firstTrade.AddHours(-hours))).ToList();
    }
}
