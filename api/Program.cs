using System.Text.Json.Serialization;
using TradeApi;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddProblemDetails();
builder.Services.AddSingleton(new TradeStore(SeedData.Create()));
var app = builder.Build();

// Every error response, including unhandled exceptions and bodiless status codes
// such as an unmatched route, is returned as application/problem+json.
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapTradeEndpoints();

app.Run();
