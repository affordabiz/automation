"use client";

import { useActionState, useState } from "react";
import { inputClass, labelClass, SubmitButton } from "@/app/admin/_components/forms";
import { formatMoney } from "@/lib/payments/products";
import { createLinkAction, type PaymentActionState } from "../actions";
import { CopyButton } from "./CopyButton";

export interface PackageOption {
  id: string;
  title: string;
  amountCents: number;
}

export function LinkForm({ packages }: { packages: PackageOption[] }) {
  const [state, action] = useActionState<PaymentActionState, FormData>(createLinkAction, {});
  const [source, setSource] = useState(packages[0]?.id ?? "custom");
  const custom = source === "custom";

  return (
    <form action={action} className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div>
        <h2 className="font-semibold">Create a payment link</h2>
        <p className="mt-1 text-sm text-slate-600">Send the link to a client. They pay, then fill in their webpage details.</p>
      </div>

      <fieldset>
        <legend className={labelClass}>What is it for?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <Choice key={p.id} value={p.id} selected={source === p.id} onSelect={setSource} title={p.title} detail={formatMoney(p.amountCents)} />
          ))}
          <Choice value="custom" selected={custom} onSelect={setSource} title="Custom payment" detail="Set your own amount" />
        </div>
      </fieldset>

      {custom ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="link-name" className={labelClass}>Description (shown to the client and on the invoice)</label>
            <input id="link-name" name="name" required maxLength={120} placeholder="e.g. Renewal with logo design" className={inputClass} />
          </div>
          <div>
            <label htmlFor="link-amount" className={labelClass}>Amount (USD)</label>
            <input id="link-amount" name="amount" required inputMode="decimal" placeholder="49.00" className={inputClass} />
          </div>
          <div>
            <label htmlFor="link-kind" className={labelClass}>After payment, the client…</label>
            <select id="link-kind" name="kind" defaultValue="new" className={inputClass}>
              <option value="renew">Renews a page (same template)</option>
              <option value="new">Creates a new page (any template)</option>
            </select>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="link-email" className={labelClass}>Client email (optional)</label>
          <input id="link-email" name="email" type="email" maxLength={254} placeholder="Pre-fills their email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="link-note" className={labelClass}>Note for your team (optional)</label>
          <input id="link-note" name="note" maxLength={200} placeholder="e.g. Jane, phone order" className={inputClass} />
        </div>
      </div>

      {state.error ? <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p> : null}
      {state.url ? (
        <div role="status" className="space-y-2 rounded-lg bg-teal-50 px-3 py-3 text-sm text-teal-900">
          <p className="font-medium">{state.message}</p>
          <p className="break-all rounded bg-white px-2 py-1.5 font-mono text-xs text-slate-700">{state.url}</p>
          <CopyButton text={state.url} />
        </div>
      ) : null}

      <SubmitButton pendingLabel="Creating…">Create link</SubmitButton>
    </form>
  );
}

function Choice({
  value,
  selected,
  onSelect,
  title,
  detail,
}: {
  value: string;
  selected: boolean;
  onSelect: (v: string) => void;
  title: string;
  detail: string;
}) {
  return (
    <label
      className={`flex cursor-pointer flex-col rounded-lg border px-3.5 py-3 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-700 ${selected ? "border-teal-700 bg-teal-50 ring-1 ring-teal-700" : "border-slate-300 bg-white hover:bg-slate-50"}`}
    >
      <input type="radio" name="source" value={value} checked={selected} onChange={() => onSelect(value)} className="sr-only" />
      <span className="font-semibold text-slate-900">{title}</span>
      <span className="text-slate-600">{detail}</span>
    </label>
  );
}
