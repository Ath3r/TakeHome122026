using System.Text.Json.Serialization;
using TradeApi;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<BadRequestExceptionHandler>();
// Surface body-binding failures to BadRequestExceptionHandler in every environment
// (by default only Development throws; Production writes a bare 400).
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = true);
builder.Services.AddSingleton(new TradeStore(SeedData.Create()));
var app = builder.Build();

// Every error response, including unhandled exceptions and bodiless status codes
// such as an unmatched route, is returned as application/problem+json.
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapTradeEndpoints();

app.Run();
