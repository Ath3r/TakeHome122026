# Trade Management Dashboard

## Submission notes

The work is split into two pull requests. Each one lists the bugs it found, the decisions and trade-offs it made, how it was verified, and what I'd do next. Each commit is one focused change, so the history reads in order.

- **[#1 API](https://github.com/Ath3r/TakeHome122026/pull/1):** fixes the list order (it sorted the text `dd/MM/yyyy`, not the time), adds `GET /{id}`, `POST` and `PATCH /{id}/close`, and returns RFC 9457 ProblemDetails for every error, including malformed bodies (previously a 500). A lock-guarded store makes close atomic: 50 parallel closes of one trade give one `200` and 49 `409`s.
- **[#2 Web](https://github.com/Ath3r/TakeHome122026/pull/2):** makes the browse, detail, create and close flows work end to end. Fixes duplicate row keys, the stale cached list, the route handler that rewrote statuses (409 became 200, 404 became 500), the detail page's direct browser call to the API (blocked by CORS), and an error boundary that couldn't retry. Adds a create form with inline validation that matches the API, and shows the API's real 400, 404 and 409 messages.

Highlights of the design:

- **Server actions for create and close.** The list and detail pages update in the same round trip, with no manual refresh.
- **The API's real status and body reach the browser,** both through server actions and through the `PATCH /api/trades/{id}/close` route handler.
- **The API stays the source of truth.** The client-side checks only mirror its rules and messages.

Running locally is unchanged (see [Run locally](#run-locally)); the API now requires the .NET 8 SDK via `api/global.json`.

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
