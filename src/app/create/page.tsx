import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ArrowRight, CircleCheck, CreditCard, ExternalLink, LoaderCircle } from "lucide-react";
import { FunnelShell, funnelBtn, panel } from "@/components/site/FunnelShell";
import { ownPages, resolveAccess } from "@/lib/payments/access";
import { paymentName } from "@/lib/payments/products";
import { siteBase, siteUrl } from "@/lib/siteUrl";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = { title: "Create your webpage — Affordabiz", robots: { index: false } };

type Search = Promise<{ access?: string }>;

function Notice({ title, children, done = false }: { title: string; children: ReactNode; done?: boolean }) {
  const Icon = done ? CircleCheck : CreditCard;
  return (
    <div className={`${panel} mx-auto max-w-2xl text-center sm:p-12`}>
      <span
        className={`mx-auto grid size-14 place-items-center rounded-2xl ${done ? "bg-(--t1-green) text-white" : "bg-(--t1-pale) text-(--t1-green)"}`}
      >
        <Icon className="size-7" aria-hidden />
      </span>
      <h2 className="mt-6 font-(family-name:--t1-font-serif) text-2xl font-bold tracking-tight text-(--t1-ink) sm:text-3xl">
        {title}
      </h2>
      <div className="mt-3 flex flex-col items-center gap-5 leading-relaxed text-slate-600">{children}</div>
    </div>
  );
}

const payButton = (href = "/pay", label = "Choose and pay") => (
  <Link href={href} className={funnelBtn}>
    {label}
    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
  </Link>
);

async function Content({ searchParams }: { searchParams: Search }) {
  const { access: token } = await searchParams;
  const access = await resolveAccess(token);

  switch (access.state) {
    case "missing":
    case "invalid":
      return (
        <Notice title={access.state === "missing" ? "Pay first to create your webpage" : "This link isn't valid"}>
          <p>
            {access.state === "missing"
              ? "Choose a webpage option and pay securely. Straight after payment you'll come back here to fill in your details."
              : "Use the link from your payment email, or choose an option and pay to get a new one."}
          </p>
          {payButton()}
        </Notice>
      );
    case "unpaid":
      return (
        <Notice title="Your payment isn't complete">
          <p>We haven&apos;t received your payment yet, so this form is locked. You can try paying again below.</p>
          {payButton(retryPath(access.payment), "Try payment again")}
        </Notice>
      );
    case "revoked":
      return (
        <Notice title="This link no longer works">
          <p>This payment was refunded or disputed. If you think this is a mistake, please reply to your payment email.</p>
        </Notice>
      );
    case "used": {
      const live = access.entry?.status === "approved";
      return (
        <Notice title="You've already submitted your details" done>
          <p>This payment has already been used to create a webpage.</p>
          {live && access.entry ? (
            <a
              href={siteUrl(access.entry.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className={funnelBtn}
            >
              View your webpage <ExternalLink className="size-4" aria-hidden />
            </a>
          ) : (
            <p>We&apos;ll email you the link as soon as your webpage is ready.</p>
          )}
        </Notice>
      );
    }
    case "ok": {
      const { payment } = access;
      const pages = await ownPages(payment.email);
      return (
        <>
          <p className="mb-6 flex items-start gap-3 rounded-2xl bg-white px-5 py-4 text-sm text-slate-700 shadow-[0_24px_60px_-34px_rgba(1,83,81,0.45)] ring-1 ring-(--t1-green)/15">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-(--t1-green) text-white">
              <CircleCheck className="size-4" aria-hidden />
            </span>
            <span className="pt-0.5">
              Payment received for <strong>{paymentName(payment)}</strong>. Your invoice is on its way to{" "}
              {payment.email ?? "your email"}.
            </span>
          </p>
          <OnboardingForm
            siteHost={siteBase().replace(/^https?:\/\//, "")}
            access={payment.access_token}
            product={payment.product}
            paymentEmail={payment.email}
            pages={pages}
          />
        </>
      );
    }
  }
}

const retryPath = (p: { product: string; link_id: string | null }) =>
  p.link_id ? `/pay/link/${p.link_id}` : `/pay?product=${p.product}`;

export default function CreatePage({ searchParams }: { searchParams: Search }) {
  return (
    <FunnelShell
      eyebrow="Almost there"
      title="Create your webpage"
      intro="Fill in your details and submit. Your webpage goes live straight away, and we'll email you the link."
      step={2}
    >
      <Suspense
        fallback={
          <p className={`${panel} flex items-center justify-center gap-2 text-sm text-slate-500`}>
            <LoaderCircle className="size-4 animate-spin text-(--t1-green)" aria-hidden /> Loading…
          </p>
        }
      >
        <Content searchParams={searchParams} />
      </Suspense>
    </FunnelShell>
  );
}
