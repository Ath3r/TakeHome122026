import { tradeApiOrigin } from "../../../../../lib/trade-api";

export async function PATCH(_request: Request, { params }: RouteContext<"/api/trades/[id]/close">) {
  const { id } = await params;
  const url = new URL(`/api/trades/${encodeURIComponent(id)}/close`, tradeApiOrigin);
  const response = await fetch(url, { method: "PATCH" });
  return Response.json(await response.json());
}
