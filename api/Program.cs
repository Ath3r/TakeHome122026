
using System.Text.Json.Serialization;
using TradeApi;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
var app = builder.Build();
var trades = SeedData.Create();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapGet("/api/trades", () => Results.Ok(trades.OrderBy(t => t.CreatedAt.ToString("dd/MM/yyyy")).ToArray()));

// TODO: GET /api/trades/{id}
// TODO: POST /api/trades
// TODO: PATCH /api/trades/{id}/close

app.Run();
