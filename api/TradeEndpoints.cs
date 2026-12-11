namespace TradeApi;

public static class TradeEndpoints
{
    public static IEndpointRouteBuilder MapTradeEndpoints(this IEndpointRouteBuilder app)
    {
        var trades = app.MapGroup("/api/trades");

        trades.MapGet("/", (TradeStore store) => Results.Ok(store.GetAll()));

        return app;
    }
}
