"use client";

import { useActionState } from "react";
import { inputClass, labelClass, SubmitButton } from "@/app/admin/_components/forms";
import { createPackageAction, updatePackageAction, type PaymentActionState } from "../actions";

export interface PackageValues {
  id: string;
  kind: "renew" | "new";
  title: string;
  name: string;
  summary: string;
  amount: string;
  active: boolean;
}

function Result({ state }: { state: PaymentActionState }) {
  if (state.error) return <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>;
  if (state.message) return <p role="status" className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-900">{state.message}</p>;
  return null;
}

function Fields({ v, prefix }: { v?: PackageValues; prefix: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${prefix}-title`} className={labelClass}>Short name (pay page)</label>
        <input id={`${prefix}-title`} name="title" required maxLength={60} defaultValue={v?.title} className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${prefix}-amount`} className={labelClass}>Price (USD)</label>
        <input id={`${prefix}-amount`} name="amount" required inputMode="decimal" defaultValue={v?.amount} placeholder="32.99" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${prefix}-name`} className={labelClass}>Invoice name (Stripe, invoice and emails)</label>
        <input id={`${prefix}-name`} name="name" required maxLength={120} defaultValue={v?.name} className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${prefix}-summary`} className={labelClass}>Description (optional)</label>
        <input id={`${prefix}-summary`} name="summary" maxLength={200} defaultValue={v?.summary} className={inputClass} />
      </div>
    </div>
  );
}

export function EditPackageForm({ pkg }: { pkg: PackageValues }) {
  const [state, action] = useActionState<PaymentActionState, FormData>(updatePackageAction, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={pkg.id} />
      <Fields v={pkg} prefix={pkg.id} />
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" name="active" defaultChecked={pkg.active} className="size-4 rounded border-slate-300 accent-teal-800" />
        Show on the pay page
      </label>
      <Result state={state} />
      <SubmitButton>Save changes</SubmitButton>
    </form>
  );
}

export function NewPackageForm() {
  const [state, action] = useActionState<PaymentActionState, FormData>(createPackageAction, {});
  return (
    <form action={action} key={state.message ?? "new"} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div>
        <h2 className="font-semibold">Add a package</h2>
        <p className="mt-1 text-sm text-slate-600">It appears on the pay page straight away.</p>
      </div>
      <Fields prefix="new" />
      <div>
        <label htmlFor="new-kind" className={labelClass}>After payment, the client…</label>
        <select id="new-kind" name="kind" defaultValue="new" className={inputClass}>
          <option value="renew">Renews a page (same template)</option>
          <option value="new">Creates a new page (any template)</option>
        </select>
      </div>
      <Result state={state} />
      <SubmitButton pendingLabel="Adding…">Add package</SubmitButton>
    </form>
  );
}
