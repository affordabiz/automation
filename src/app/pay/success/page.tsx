import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Clock, LoaderCircle } from "lucide-react";
import { syncCheckoutSession } from "@/lib/payments/service";
import { stripe } from "@/lib/payments/stripe";
import { FunnelShell, panel } from "@/components/site/FunnelShell";

export const metadata: Metadata = { title: "Payment — AffordaTax", robots: { index: false } };

type Search = Promise<{ session_id?: string }>;

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={`${panel} mx-auto max-w-2xl text-center sm:p-12`}>
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-(--t1-pale) text-(--t1-green)">
        <Clock className="size-7" aria-hidden />
      </span>
      <h2 className="mt-6 font-(family-name:--t1-font-serif) text-2xl font-bold tracking-tight text-(--t1-ink) sm:text-3xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-600">{children}</div>
    </div>
  );
}

async function Result({ searchParams }: { searchParams: Search }) {
  const { session_id: sessionId } = await searchParams;
  let destination: string | null = null;
  let failed = false;
  let custom = false;

  if (sessionId?.startsWith("cs_")) {
    try {
      const session = await stripe().checkout.sessions.retrieve(sessionId);
      const payment = await syncCheckoutSession(session);
      // /create shows the form, or the finished webpage if this payment was already used.
      if (payment?.status === "paid" && payment.product === "custom") custom = true;
      else if (payment?.status === "paid") destination = `/create?access=${payment.access_token}`;
    } catch (e) {
      console.error("[pay] success lookup failed", sessionId, e);
      failed = true;
    }
  }
  if (destination) redirect(destination);

  if (custom) {
    return (
      <Card title="Payment received">
        <p>Thank you. Your payment went through, and we&apos;re emailing you the invoice now.</p>
      </Card>
    );
  }

  return (
    <Card title={failed ? "We're confirming your payment" : "Your payment is processing"}>
      <p>
        As soon as your payment is confirmed, we&apos;ll email you your invoice and the link to fill in your webpage
        details. This usually takes a few minutes.
      </p>
      <p className="text-sm">
        Didn&apos;t pay yet?{" "}
        <Link href="/pay" className="font-semibold text-(--t1-green) underline underline-offset-2 hover:text-(--t1-orange-deep)">
          Go back to payment
        </Link>
      </p>
    </Card>
  );
}

export default function PaySuccessPage({ searchParams }: { searchParams: Search }) {
  return (
    <FunnelShell eyebrow="Thank you" title="Confirming your payment" step={1}>
      <Suspense
        fallback={
          <p className={`${panel} mx-auto flex max-w-2xl items-center justify-center gap-2 text-sm text-slate-500`}>
            <LoaderCircle className="size-4 animate-spin text-(--t1-green)" aria-hidden /> Confirming your payment…
          </p>
        }
      >
        <Result searchParams={searchParams} />
      </Suspense>
    </FunnelShell>
  );
}
