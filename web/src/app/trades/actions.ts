"use server";

import { revalidatePath } from "next/cache";
import type { ApiResult, Trade } from "../../lib/trade";
import { closeTrade } from "../../lib/trade-api";

export async function closeTradeAction(id: string): Promise<ApiResult<Trade>> {
  const result = await closeTrade(id);

  // Re-render when the trade's state is now known to be Closed: on success, and on 409 where it
  // was closed elsewhere since this page rendered. Not on 404 (the row would vanish together with
  // its error message) or when the API is down (re-rendering would fail and replace the page).
  if (result.ok || result.status === 409) {
    revalidatePath("/trades");
    revalidatePath(`/trades/${id}`);
  }

  return result;
}
