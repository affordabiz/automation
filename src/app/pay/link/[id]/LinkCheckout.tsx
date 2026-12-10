"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, CreditCard, LoaderCircle, Lock, Mail, ShieldCheck } from "lucide-react";
import { funnelBtn, funnelInput, panel } from "@/components/site/FunnelShell";
import { formatMoney } from "@/lib/payments/products";

export function LinkCheckout({
  linkId,
  name,
  summary,
  amountCents,
  email: presetEmail,
  custom = false,
  notice,
}: {
  linkId: string;
  name: string;
  summary: string;
  amountCents: number;
  email: string | null;
  custom?: boolean;
  notice?: string;
}) {
  const [email, setEmail] = useState(presetEmail ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ link: linkId, email }),
      });
      const body = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (res.ok && body.url) {
        window.location.assign(body.url);
        return;
      }
      setError(body.error ?? "We couldn't open the payment page. Please try again.");
    } catch {
      setError("Network error. Please check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[minmax(0,1fr)_320px] md:items-start">
      <div className="space-y-6">
        {notice && (
          <p className="flex items-start gap-3 rounded-2xl bg-amber-50 px-5 py-4 text-sm text-amber-900 shadow-sm ring-1 ring-amber-200">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {notice}
          </p>
        )}
        <section className={panel}>
          <p className="text-xs font-bold tracking-[0.2em] text-(--t1-orange) uppercase">Your order</p>
          <h2 className="mt-1 font-(family-name:--t1-font-serif) text-2xl font-bold tracking-tight text-(--t1-ink)">{name}</h2>
          {summary && <p className="mt-2 text-sm text-slate-600">{summary}</p>}
          <p className="mt-5 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-(--t1-ink)">{formatMoney(amountCents)}</span>
            <span className="text-sm font-medium text-slate-500">USD · one-time</span>
          </p>
        </section>

        <div className={panel}>
          <label htmlFor="link-email" className="flex items-center gap-2 text-sm font-semibold text-(--t1-ink)">
            <Mail className="size-4 text-(--t1-green)" aria-hidden />
            Your email
          </label>
          <input
            id="link-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            className={funnelInput}
          />
          <p className="mt-2 text-xs leading-relaxed text-slate-500">{custom ? "We'll send your invoice here." : "We'll send your invoice and form link here."}</p>
        </div>
      </div>

      <aside className={`${panel} md:sticky md:top-24`} aria-label="Payment">
        <h2 className="font-(family-name:--t1-font-serif) text-lg font-bold text-(--t1-ink)">Total</h2>
        <p className="mt-3 text-3xl font-bold text-(--t1-ink)">{formatMoney(amountCents)}</p>
        {error && (
          <p role="alert" className="mt-5 flex items-start gap-2 text-sm font-medium text-red-600">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${funnelBtn} mt-6 w-full`}>
          {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Lock className="size-4" aria-hidden />}
          {busy ? "Opening secure payment…" : "Continue to payment"}
          {!busy && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
        </button>
        <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs text-slate-500">
          <li className="flex items-start gap-2.5">
            <ShieldCheck className="size-4 shrink-0 text-(--t1-green)" aria-hidden />
            Payments are processed securely by Stripe. We never see your card details.
          </li>
          <li className="flex items-start gap-2.5">
            <CreditCard className="size-4 shrink-0 text-(--t1-green)" aria-hidden />
            One-time payment. Your invoice is emailed straight away.
          </li>
        </ul>
      </aside>
    </form>
  );
}
