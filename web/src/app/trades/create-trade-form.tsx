"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { problemMessage, type ProblemDetails, type Trade } from "../../lib/trade";
import {
  tradeFields,
  validateTradeForm,
  type FieldErrors,
  type TradeField,
  type TradeFormValues,
} from "../../lib/trade-validation";
import { createTradeAction } from "./actions";

const emptyForm: TradeFormValues = { symbol: "", side: "Buy", quantity: "", price: "" };

type Outcome = { kind: "success"; trade: Trade } | { kind: "error"; message: string } | null;

export default function CreateTradeForm() {
  const [values, setValues] = useState(emptyForm);
  const [touched, setTouched] = useState<Partial<Record<TradeField, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [pending, startTransition] = useTransition();

  const clientErrors = validateTradeForm(values);
  // Client errors show once a field has been touched; the API's errors show until the field is edited.
  const errorFor = (field: TradeField) => (touched[field] ? clientErrors[field] : undefined) ?? serverErrors[field];

  function update(field: TradeField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => ({ ...current, [field]: undefined }));
  }

  function touch(field: TradeField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setTouched({ symbol: true, side: true, quantity: true, price: true });

    const firstInvalid = tradeFields.find((field) => clientErrors[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const formData = new FormData(form);
    setOutcome(null);
    startTransition(async () => {
      const result = await createTradeAction(formData);
      if (result.ok) {
        setValues(emptyForm);
        setTouched({});
        setServerErrors({});
        setOutcome({ kind: "success", trade: result.data });
        return;
      }
      setServerErrors(fieldErrorsFrom(result.problem));
      setOutcome({ kind: "error", message: problemMessage(result.problem) });
    });
  }

  const inputProps = (field: TradeField) => ({
    id: `trade-${field}`,
    name: field,
    value: values[field],
    onBlur: () => touch(field),
    "aria-invalid": errorFor(field) ? true : undefined,
    "aria-describedby": errorFor(field) ? `trade-${field}-error` : undefined,
  });

  return (
    <form className="create-form" onSubmit={submit} noValidate aria-label="New trade">
      <div className="row">
        <Field field="symbol" label="Symbol" error={errorFor("symbol")}>
          <input
            {...inputProps("symbol")}
            onChange={(e) => update("symbol", e.target.value)}
            autoCapitalize="characters"
            autoComplete="off"
            placeholder="e.g. EURUSD"
          />
        </Field>
        <Field field="side" label="Side" error={errorFor("side")}>
          <select {...inputProps("side")} onChange={(e) => update("side", e.target.value)}>
            <option value="Buy">Buy</option>
            <option value="Sell">Sell</option>
          </select>
        </Field>
        <Field field="quantity" label="Quantity" error={errorFor("quantity")}>
          <input
            {...inputProps("quantity")}
            onChange={(e) => update("quantity", e.target.value)}
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
          />
        </Field>
        <Field field="price" label="Price" error={errorFor("price")}>
          <input
            {...inputProps("price")}
            onChange={(e) => update("price", e.target.value)}
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
          />
        </Field>
        <button type="submit" disabled={pending}>
          {pending ? "Creating…" : "Create trade"}
        </button>
      </div>
      {outcome?.kind === "success" && (
        <p role="status" className="success">
          Created {outcome.trade.side} {outcome.trade.symbol}.{" "}
          <Link href={`/trades/${outcome.trade.id}`}>View trade</Link>
        </p>
      )}
      {outcome?.kind === "error" && (
        <p role="alert" className="error">
          {outcome.message}
        </p>
      )}
    </form>
  );
}

function Field({ field, label, error, children }: { field: TradeField; label: string; error?: string; children: ReactNode }) {
  return (
    // The error sits outside the <label> so it is not part of the input's accessible name;
    // it is announced as the input's description via aria-describedby instead.
    <div className="field">
      <label htmlFor={`trade-${field}`}>{label}</label>
      {children}
      {error && (
        <span id={`trade-${field}-error`} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}

/** First message per field from a 400 ValidationProblem (keys match the form's field names). */
function fieldErrorsFrom(problem: ProblemDetails): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of tradeFields) {
    const message = problem.errors?.[field]?.[0];
    if (message) errors[field] = message;
  }
  return errors;
}
