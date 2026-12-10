"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, CircleAlert, CreditCard, LoaderCircle, Lock, Mail, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { funnelBtn, funnelInput, panel } from "@/components/site/FunnelShell";
import { formatMoney, type WebpageProduct } from "@/lib/payments/products";

/** The parts of a package the public pay page needs. */
export interface PackageCard {
  id: string;
  kind: WebpageProduct;
  title: string;
  summary: string;
  amountCents: number;
}

const ICONS: Record<WebpageProduct, typeof RefreshCw> = { renew: RefreshCw, new: Sparkles };
const TAGS: Record<WebpageProduct, string> = { renew: "Returning clients", new: "New or new look" };
const POINTS: Record<WebpageProduct, string[]> = {
  renew: ["Same template as last year", "Update your details, logo and photo", "Keep your web address"],
  new: ["Choose any template", "A brand-new webpage, or a new look for yours", "Pick a new web address if you like"],
};

export function PayOptions({
  packages,
  initialPackageId,
  notice,
}: {
  packages: PackageCard[];
  initialPackageId: string | null;
  notice?: string;
}) {
  const [product, setProduct] = useState<string | null>(initialPackageId);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chosen = packages.find((p) => p.id === product) ?? null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!product || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ package: product, email }),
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
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="space-y-6">
        {notice && (
          <p className="flex items-start gap-3 rounded-2xl bg-amber-50 px-5 py-4 text-sm text-amber-900 shadow-sm ring-1 ring-amber-200">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {notice}
          </p>
        )}

        <fieldset className={panel}>
          <legend className="sr-only">Choose your webpage</legend>
          <p className="text-xs font-bold tracking-[0.2em] text-(--t1-orange) uppercase">Step 1</p>
          <h2 className="mt-1 font-(family-name:--t1-font-serif) text-2xl font-bold tracking-tight text-(--t1-ink)">
            Choose your webpage
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {packages.map((p) => {
              const Icon = ICONS[p.kind];
              const selected = product === p.id;
              return (
                <label
                  key={p.id}
                  className={`relative flex cursor-pointer flex-col rounded-2xl p-5 transition duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--t1-green) sm:p-6 ${
                    selected
                      ? "bg-(--t1-pale)/60 ring-2 ring-(--t1-green)"
                      : "bg-white ring-1 ring-slate-200 hover:-translate-y-0.5 hover:ring-(--t1-green)/40 hover:shadow-md"
                  }`}
                >
                  <input
                    type="radio"
                    name="product"
                    value={p.id}
                    checked={selected}
                    onChange={() => setProduct(p.id)}
                    className="sr-only"
                  />
                  <span className="flex items-start justify-between gap-4">
                    <span
                      className={`grid size-11 place-items-center rounded-xl transition ${selected ? "bg-(--t1-green) text-white" : "bg-(--t1-pale) text-(--t1-green)"}`}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span
                      className={`grid size-6 place-items-center rounded-full transition ${selected ? "bg-(--t1-orange) text-white" : "ring-1 ring-slate-300"}`}
                      aria-hidden
                    >
                      {selected && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                  </span>
                  <span className="mt-5 text-xs font-bold tracking-widest text-(--t1-green) uppercase">{TAGS[p.kind]}</span>
                  <span className="mt-1 font-(family-name:--t1-font-serif) text-lg font-bold text-(--t1-ink)">
                    {p.title}
                  </span>
                  {p.summary && <span className="mt-1 text-sm text-slate-600">{p.summary}</span>}
                  <span className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-(--t1-ink)">
                      {formatMoney(p.amountCents)}
                    </span>
                    <span className="text-sm font-medium text-slate-500">USD · one-time</span>
                  </span>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5 text-sm text-slate-600">
                    {POINTS[p.kind].map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-(--t1-green)/10 text-(--t1-green)">
                          <Check className="size-3" strokeWidth={3} aria-hidden />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className={panel}>
          <label htmlFor="pay-email" className="flex items-center gap-2 text-sm font-semibold text-(--t1-ink)">
            <Mail className="size-4 text-(--t1-green)" aria-hidden />
            Your email
          </label>
          <input
            id="pay-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            className={funnelInput}
          />
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Renewing? Use the email from last year&apos;s webpage so we can find it. We&apos;ll send your invoice and form
            link here.
          </p>
        </div>
      </div>

      <aside className={`${panel} lg:sticky lg:top-24`} aria-label="Order summary">
        <h2 className="font-(family-name:--t1-font-serif) text-lg font-bold text-(--t1-ink)">Order summary</h2>
        {chosen ? (
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">{chosen.title}</dt>
              <dd className="font-semibold text-slate-900">{formatMoney(chosen.amountCents)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-slate-200 pt-3">
              <dt className="font-semibold text-(--t1-ink)">Total</dt>
              <dd className="text-2xl font-bold text-(--t1-ink)">
                {formatMoney(chosen.amountCents)}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-5 rounded-xl bg-(--t1-pale)/70 px-4 py-3 text-sm text-slate-600">
            Choose a webpage option to see your total.
          </p>
        )}

        {error && (
          <p role="alert" className="mt-5 flex items-start gap-2 text-sm font-medium text-red-600">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {error}
          </p>
        )}

        <button type="submit" disabled={!product || busy} className={`${funnelBtn} mt-6 w-full`}>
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
