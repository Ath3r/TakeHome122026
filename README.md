# Trade Management Dashboard

## Architecture

`web/` is a Next.js App Router frontend. It renders the trade list on the server and uses client components for interactive actions. `api/` is a separate .NET 8 minimal API that owns trade data. Trades are stored in memory and reset when the API restarts. There is no database, authentication or external service.

## Exercise

Complete the trade management flows and fix behaviour that doesn't match the requirements below. Keep the Next.js App Router and the .NET API, and prioritise working end-to-end flows over a rewrite.

The API already lists trades. Fix the list behaviour and implement the missing detail, create and close endpoints. Display the returned data in the dashboard and connect the forms and controls so users can create and close trades.

| .NET API endpoint | Expected behaviour |
| --- | --- |
| `GET /api/trades` | Return all trades, newest first by creation time. Symbols are not unique. |
| `GET /api/trades/{id}` | Return the matching trade, or `404` when it does not exist. |
| `POST /api/trades` | Accept a JSON body with `symbol`, `side`, `quantity` and `price`. Require a non-blank symbol, `Buy` or `Sell`, and strictly positive quantity and price. Return `201` with the created trade and a `Location` header, or `400` for invalid input. |
| `PATCH /api/trades/{id}/close` | Return the closed trade with `200`, `404` if it does not exist, or `409` if it is already closed. Two simultaneous attempts to close the same open trade must not both succeed. |

Users should be able to browse the list, open a detail page (including by direct URL), create a trade and close an open trade. The list should reflect successful changes without a manual refresh. Show useful loading, empty and error states, including when a trade does not exist or a change fails. Make sure the browser gets a truthful result from the API, with or without a Next.js route handler in between.

## Run locally

You'll need the .NET 8 SDK and Node.js 22 or 24 LTS.

Terminal 1, from the repository root:

```sh
cd api
dotnet run --launch-profile TradeApi
```

Terminal 2, from the repository root:

```sh
cd web
npm ci
npm run dev
```

Open <http://localhost:3000>. The .NET API runs at <http://localhost:5050>; use <http://localhost:5050/api/health> to check that it's up. The Next.js server can use a different backend via `TRADE_API_ORIGIN` in `web/.env.local`.

## Build

From `web/`, run `npm run build`. Use `npm start` instead of `npm run dev` to run the production build. From `api/`, run `dotnet build`. The web build does not require a running API.
