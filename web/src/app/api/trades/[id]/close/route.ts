import { tradeApiOrigin } from "../../../../../lib/trade-api";

export async function PATCH(_request: Request, { params }: RouteContext<"/api/trades/[id]/close">) {
  const { id } = await params;
  const url = new URL(`/api/trades/${encodeURIComponent(id)}/close`, tradeApiOrigin);

  let upstream: Response;
  try {
    upstream = await fetch(url, { method: "PATCH", cache: "no-store" });
  } catch {
    return Response.json(
      { title: "Trade API unavailable", status: 502, detail: "The trade service could not be reached. Try again shortly." },
      { status: 502, headers: { "content-type": "application/problem+json" } },
    );
  }

  // Relay the API's response as-is: the browser must see the real status (200/404/409) and the
  // ProblemDetails body, not a rewritten 200. The body is streamed through untouched, so empty
  // or non-JSON responses cannot crash the handler.
  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: { "content-type": upstream.headers.get("content-type") ?? "application/json" },
  });
}
