import type { Metadata } from "next";
import { requirePermission } from "@/lib/admin/auth";
import { listPackages } from "@/lib/payments/packages";
import { formatMoney } from "@/lib/payments/products";
import { PaymentsTabs } from "../PaymentsTabs";
import { EditPackageForm, NewPackageForm } from "./PackageForms";

export const metadata: Metadata = { title: "Packages & prices" };

const KIND_LABEL = { renew: "Renewal · same template", new: "New webpage · any template" } as const;

export default async function PackagesPage() {
  await requirePermission("payments.manage");
  const packages = await listPackages();
  const unmigrated = packages.some((p) => p.id.startsWith("default-"));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
        <p className="mt-1 text-sm text-slate-600">
          Change a price or add a package. New prices apply to new checkouts; payments already made keep what the client paid.
        </p>
      </header>
      <PaymentsTabs current="packages" canManage />

      {unmigrated ? (
        <p role="alert" className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Packages can&apos;t be edited yet: run <code>supabase/migrations/0011_payment_packages_links.sql</code> in the Supabase SQL editor, then reload this page.
        </p>
      ) : (
        <>
          <ul className="grid gap-4 lg:grid-cols-2">
            {packages.map((p) => (
              <li key={p.id} className={`rounded-xl border bg-white p-5 ${p.active ? "border-slate-200" : "border-slate-200 bg-slate-50"}`}>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{KIND_LABEL[p.kind]}</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums">{formatMoney(p.amountCents)}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.active ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                    {p.active ? "On pay page" : "Hidden"}
                  </span>
                </div>
                <EditPackageForm
                  pkg={{ id: p.id, kind: p.kind, title: p.title, name: p.name, summary: p.summary, amount: (p.amountCents / 100).toFixed(2), active: p.active }}
                />
              </li>
            ))}
          </ul>
          <NewPackageForm />
        </>
      )}
    </div>
  );
}
