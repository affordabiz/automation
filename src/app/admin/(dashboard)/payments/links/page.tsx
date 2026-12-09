import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { requirePermission } from "@/lib/admin/auth";
import { formatDate } from "@/lib/admin/data";
import { listLinks, listPackages } from "@/lib/payments/packages";
import { formatMoney } from "@/lib/payments/products";
import { listPayments } from "@/lib/payments/store";
import { siteBase } from "@/lib/siteUrl";
import { SubmitButton } from "@/app/admin/_components/forms";
import { setLinkActiveAction } from "../actions";
import { PaymentsTabs } from "../PaymentsTabs";
import { CopyButton } from "./CopyButton";
import { LinkForm } from "./LinkForm";

export const metadata: Metadata = { title: "Payment links" };

export default async function PaymentLinksPage() {
  await requirePermission("payments.manage");
  const [links, packages, payments] = await Promise.all([listLinks(), listPackages({ activeOnly: true }), listPayments(5000)]);
  const paidByLink = new Map<string, number>();
  for (const p of payments) if (p.link_id && p.status === "paid") paidByLink.set(p.link_id, (paidByLink.get(p.link_id) ?? 0) + 1);
  const base = siteBase();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
        <p className="mt-1 text-sm text-slate-600">Create a link for a client and send it to them yourself.</p>
      </header>
      <PaymentsTabs current="links" canManage />

      <LinkForm packages={packages.map((p) => ({ id: p.id, title: p.title, amountCents: p.amountCents }))} />

      <section aria-labelledby="links-title" className="space-y-3">
        <h2 id="links-title" className="text-sm font-semibold uppercase tracking-wide text-slate-500">Your links</h2>
        {links.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-600">No payment links yet.</p>
        ) : (
          <ul className="grid gap-3 lg:grid-cols-2">
            {links.map((l) => {
              const url = `${base}/pay/link/${l.id}`;
              const paid = paidByLink.get(l.id) ?? 0;
              return (
                <li key={l.id} className={`rounded-xl border bg-white p-4 ${l.active ? "border-slate-200" : "border-slate-200 opacity-70"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold" title={l.name}>{l.name}</p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {l.packageId ? "Package price" : "Custom"} · <span className="font-medium text-slate-900">{formatMoney(l.amountCents)}</span>
                        {l.packageId ? " (follows the package)" : ""}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${l.active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                      {l.active ? "Active" : "Off"}
                    </span>
                  </div>
                  {l.note || l.email ? (
                    <p className="mt-2 truncate text-sm text-slate-600">{[l.note, l.email].filter(Boolean).join(" · ")}</p>
                  ) : null}
                  <p className="mt-2 text-xs text-slate-500">Created {formatDate(l.createdAt)} · {paid} paid</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <CopyButton text={url} />
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                      <ExternalLink className="size-3.5" aria-hidden /> Open
                    </a>
                    <form action={setLinkActiveAction} className="ml-auto">
                      <input type="hidden" name="id" value={l.id} />
                      <input type="hidden" name="active" value={String(!l.active)} />
                      <SubmitButton variant="secondary" pendingLabel="…" className="px-3 py-1.5 text-xs">{l.active ? "Turn off" : "Turn on"}</SubmitButton>
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
