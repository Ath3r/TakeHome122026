using System.Text.Json;
using Microsoft.AspNetCore.Diagnostics;

namespace TradeApi;

/// <summary>
/// Minimal APIs throw <see cref="BadHttpRequestException"/> when a request body cannot be bound
/// (malformed JSON, wrong value types, missing body). Without this handler the generic exception
/// handler reports those client errors as 500s.
/// </summary>
public sealed class BadRequestExceptionHandler(IProblemDetailsService problemDetails) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken cancellationToken)
    {
        if (exception is not BadHttpRequestException badRequest)
            return false;

        var detail = badRequest.InnerException is JsonException { Path: { } path } && path != "$"
            ? $"The value at '{path}' is not valid."
            : "The request body must be a JSON object with symbol, side, quantity and price.";

        context.Response.StatusCode = badRequest.StatusCode;
        return await problemDetails.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = context,
            Exception = exception,
            ProblemDetails = { Status = badRequest.StatusCode, Title = "The request body is malformed.", Detail = detail },
        });
    }
}
