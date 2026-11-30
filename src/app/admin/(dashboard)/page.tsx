import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ChevronRight, CircleCheck } from "lucide-react";
import { requireMember } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { countEntries, countUnreadMessages } from "@/lib/entries/store";
import { formatMoney } from "@/lib/payments/products";
import { isResolvedFailure, listPayments, type Payment } from "@/lib/payments/store";

export const metadata: Metadata = { title: "Overview" };

const net = (p: Payment) => p.amount_cents - p.amount_refunded_cents;

function paymentStats(all: Payment[]) {
  const now = new Date();
  const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1)).toISOString();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  const paid = all.filter((p) => p.status === "paid" && p.livemode);
  const when = (p: Payment) => p.paid_at ?? p.created_at;
  const thisYear = paid.filter((p) => when(p) >= yearStart);
  return {
    year: now.getUTCFullYear(),
    yearTotal: thisYear.reduce((s, p) => s + net(p), 0),
    monthTotal: thisYear.filter((p) => when(p) >= monthStart).reduce((s, p) => s + net(p), 0),
    renewals: thisYear.filter((p) => p.product === "renew").length,
    newPages: thisYear.filter((p) => p.product === "new").length,
    openFailures: all.filter((p) => p.status === "failed" && !isResolvedFailure(p, all)).length,
    formWaiting: all.filter((p) => p.status === "paid" && !p.used_at).length,
  };
}

export default async function OverviewPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const { denied } = await searchParams;
  const member = await requireMember();
  const canSeeClients = hasPermission(member, "entries.view");
  const canSeePayments = hasPermission(member, "payments.view");

  const [active, pending, drafts, unread, payments] = await Promise.all([
    canSeeClients ? countEntries("approved") : null,
    canSeeClients ? countEntries("pending") : null,
    canSeeClients ? countEntries("draft") : null,
    canSeeClients ? countUnreadMessages().catch(() => null) : null,
    canSeePayments ? listPayments().then(paymentStats).catch(() => null) : null,
  ]);

  const todo: { label: string; count: number; href: string }[] = [];
  if (pending) todo.push({ label: pending === 1 ? "client waiting for review" : "clients waiting for review", count: pending, href: "/admin/clients?status=pending" });
  if (unread) todo.push({ label: unread === 1 ? "unread client message" : "unread client messages", count: unread, href: "/admin/notifications" });
  if (payments?.openFailures) todo.push({ label: payments.openFailures === 1 ? "failed payment" : "failed payments", count: payments.openFailures, href: "/admin/payments?status=failed" });
  if (payments?.formWaiting) todo.push({ label: payments.formWaiting === 1 ? "paid client hasn't filled in the form" : "paid clients haven't filled in the form", count: payments.formWaiting, href: "/admin/payments?status=paid" });
  const showTodo = canSeeClients || canSeePayments;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Welcome, {member.fullName.split(" ")[0]}</h1>
        <p className="mt-1 text-sm text-slate-600">Here&apos;s how things stand today.</p>
      </header>

      {denied ? (
        <p role="alert" className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          You don&apos;t have access to that page.
        </p>
      ) : null}

      {showTodo ? (
        <section aria-labelledby="todo-title">
          <h2 id="todo-title" className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Needs attention</h2>
          {todo.length === 0 ? (
            <p className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-600">
              <CircleCheck className="size-4 text-emerald-600" aria-hidden /> All caught up. Nothing needs your attention.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {todo.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="flex items-center gap-3 px-4 py-3.5 text-sm hover:bg-slate-50">
                    <AlertTriangle className="size-4 shrink-0 text-amber-600" aria-hidden />
                    <span className="flex-1">
                      <span className="font-semibold tabular-nums">{t.count}</span> {t.label}
                    </span>
                    <ChevronRight className="size-4 text-slate-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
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
          <h2 id="payments-title" className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Payments in {payments.year}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Collected this year" value={formatMoney(payments.yearTotal)} href="/admin/payments?status=paid" />
            <Stat label="Collected this month" value={formatMoney(payments.monthTotal)} href="/admin/payments?status=paid" />
            <Stat label="Renewals" value={String(payments.renewals)} href="/admin/payments?status=paid" />
            <Stat label="New webpages" value={String(payments.newPages)} href="/admin/payments?status=paid" />
          </div>
          <p className="mt-2 text-xs text-slate-500">Live payments only, after refunds. Months and years use UTC.</p>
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
