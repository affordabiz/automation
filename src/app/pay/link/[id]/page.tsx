import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FunnelShell, funnelBtn, panel } from "@/components/site/FunnelShell";
import { getLink, sellableForLink } from "@/lib/payments/packages";
import { LinkCheckout } from "./LinkCheckout";

export const metadata: Metadata = { title: "Payment — Affordabiz", robots: { index: false } };

type Params = Promise<{ id: string }>;
type Search = Promise<{ cancelled?: string }>;

async function LinkContent({ params, searchParams }: { params: Params; searchParams: Search }) {
  const [{ id }, { cancelled }] = await Promise.all([params, searchParams]);
  const link = await getLink(id).catch(() => null);
  const item = link ? await sellableForLink(link) : null;

  return link && item ? (
    <LinkCheckout
      linkId={link.id}
      name={item.name}
      summary={item.summary}
      amountCents={item.amountCents}
      email={link.email}
      notice={cancelled ? "Your payment wasn't completed, and you haven't been charged. You can try again below." : undefined}
    />
  ) : (
    <section className={`${panel} mx-auto max-w-xl text-center`}>
      <h2 className="font-(family-name:--t1-font-serif) text-2xl font-bold text-(--t1-ink)">This payment link isn&apos;t available</h2>
      <p className="mt-3 text-sm text-slate-600">It may have been turned off or replaced. Please contact us for a new link, or choose an option yourself.</p>
      <Link href="/pay" className={`${funnelBtn} mt-6 inline-flex`}>See webpage options</Link>
    </section>
  );
}

export default function PaymentLinkPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  return (
    <FunnelShell
      eyebrow="Your PTIN-certified tax business, online"
      title="Complete your payment"
      intro="Pay securely. Straight after payment you'll fill in your details, and your webpage goes live as soon as you submit them."
      step={1}
    >
      <Suspense fallback={null}>
        <LinkContent params={params} searchParams={searchParams} />
      </Suspense>
    </FunnelShell>
  );
}
