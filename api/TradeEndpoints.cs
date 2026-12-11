namespace TradeApi;

public static class TradeEndpoints
{
    public static IEndpointRouteBuilder MapTradeEndpoints(this IEndpointRouteBuilder app)
    {
        var trades = app.MapGroup("/api/trades");

        trades.MapGet("/", (TradeStore store) => Results.Ok(store.GetAll()));

        trades.MapGet("/{id:guid}", (Guid id, TradeStore store) =>
            store.Find(id) is { } trade ? Results.Ok(trade) : TradeNotFound(id));

        trades.MapPost("/", (CreateTradeRequest request, TradeStore store) =>
        {
            var (newTrade, errors) = TradeValidation.Validate(request);
            if (newTrade is null)
                return Results.ValidationProblem(errors, title: "The trade is invalid.");

            var trade = store.Add(newTrade);
            return Results.Created($"/api/trades/{trade.Id}", trade);
        });

        trades.MapPatch("/{id:guid}/close", (Guid id, TradeStore store) =>
        {
            var result = store.Close(id);
            return result.Outcome switch
            {
                CloseOutcome.Closed => Results.Ok(result.Trade),
                CloseOutcome.AlreadyClosed => Results.Problem(statusCode: StatusCodes.Status409Conflict,
                    title: "Trade already closed", detail: $"Trade {id} is already closed."),
                _ => TradeNotFound(id),
            };
        });

        return app;
    }

    private static IResult TradeNotFound(Guid id) =>
        Results.Problem(statusCode: StatusCodes.Status404NotFound, title: "Trade not found",
            detail: $"No trade exists with id {id}.");
}
