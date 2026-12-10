import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { requireMember } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { countEntries } from "@/lib/entries/store";
import { formatMoney } from "@/lib/payments/products";
import { listPayments, type Payment } from "@/lib/payments/store";

export const metadata: Metadata = { title: "Overview" };

const net = (p: Payment) => p.amount_cents - p.amount_refunded_cents;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

/** Last 12 months (UTC), newest first, as YYYY-MM keys. */
function recentMonths(): { key: string; label: string }[] {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    return { key: `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`, label: `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` };
  });
}

function paymentStats(all: Payment[], month: string) {
  const paid = all.filter((p) => p.status === "paid" && p.livemode);
  const when = (p: Payment) => p.paid_at ?? p.created_at;
  const inRange = month === "all" ? paid : paid.filter((p) => when(p).startsWith(month));
  return {
    total: inRange.reduce((s, p) => s + net(p), 0),
    count: inRange.length,
    renewals: inRange.filter((p) => p.product === "renew").length,
    newPages: inRange.filter((p) => p.product === "new").length,
  };
}

export default async function OverviewPage({ searchParams }: { searchParams: Promise<{ denied?: string; month?: string }> }) {
  await connection();
  const { denied, month: requested } = await searchParams;
  const months = recentMonths();
  const month = requested === "all" || months.some((m) => m.key === requested) ? (requested as string) : months[0].key;
  const member = await requireMember();
  const canSeeClients = hasPermission(member, "entries.view");
  const canSeePayments = hasPermission(member, "payments.view");

  const [active, pending, drafts, payments] = await Promise.all([
    canSeeClients ? countEntries("approved") : null,
    canSeeClients ? countEntries("pending") : null,
    canSeeClients ? countEntries("draft") : null,
    canSeePayments ? listPayments(5000).then((all) => paymentStats(all, month)).catch(() => null) : null,
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {denied ? (
        <p role="alert" className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          You don&apos;t have access to that page.
        </p>
      ) : null}

      {canSeeClients ? (
        <section aria-labelledby="clients-title">
          <h2 id="clients-title" className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Clients</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Stat label="Live webpages" value={String(active ?? 0)} href="/admin/clients?status=approved" />
            <Stat label="Pending review" value={String(pending ?? 0)} href="/admin/clients?status=pending" />
            <Stat label="Drafts" value={String(drafts ?? 0)} href="/admin/clients?status=draft" />
          </div>
        </section>
      ) : null}

      {payments ? (
        <section aria-labelledby="payments-title">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 id="payments-title" className="text-sm font-semibold uppercase tracking-wide text-slate-500">Payments</h2>
            <form method="get" className="flex items-center gap-2">
              <label htmlFor="month" className="sr-only">Month</label>
              <select id="month" name="month" defaultValue={month} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm">
                <option value="all">All time</option>
                {months.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}
              </select>
              <button type="submit" className="rounded-lg bg-teal-900 px-3 py-1.5 text-sm font-medium text-slate-900 hover:bg-[#38c9d6]">Apply</button>
            </form>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Collected" value={formatMoney(payments.total)} href="/admin/payments?status=paid" />
            <Stat label="Payments" value={String(payments.count)} href="/admin/payments?status=paid" />
            <Stat label="Renewals" value={String(payments.renewals)} href="/admin/payments?status=paid" />
            <Stat label="New webpages" value={String(payments.newPages)} href="/admin/payments?status=paid" />
          </div>
          <p className="mt-2 text-xs text-slate-500">Live payments only, after refunds. Months use UTC.</p>
        </section>
      ) : null}
    </div>
  );
}

function Stat({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <Link href={href} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-700">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{value}</p>
    </Link>
  );
}
