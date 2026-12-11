namespace TradeApi;

public static class TradeEndpoints
{
    public static IEndpointRouteBuilder MapTradeEndpoints(this IEndpointRouteBuilder app)
    {
        var trades = app.MapGroup("/api/trades");

        trades.MapGet("/", (TradeStore store) => Results.Ok(store.GetAll()));

        trades.MapGet("/{id:guid}", (Guid id, TradeStore store) =>
            store.Find(id) is { } trade ? Results.Ok(trade) : TradeNotFound(id));

        return app;
    }

    private static IResult TradeNotFound(Guid id) =>
        Results.Problem(statusCode: StatusCodes.Status404NotFound, title: "Trade not found",
            detail: $"No trade exists with id {id}.");
}
