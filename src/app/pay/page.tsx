import type { Metadata } from "next";
import { Suspense } from "react";
import { FunnelShell } from "@/components/site/FunnelShell";
import { isProductKey } from "@/lib/payments/products";
import { PayOptions } from "./PayOptions";

export const metadata: Metadata = { title: "Get your webpage — Affordabiz" };

type Search = Promise<{ product?: string; cancelled?: string }>;

async function Options({ searchParams }: { searchParams: Search }) {
  const { product, cancelled } = await searchParams;
  return (
    <PayOptions
      initialProduct={isProductKey(product) ? product : null}
      notice={
        cancelled
          ? "Your payment wasn't completed, and you haven't been charged. You can try again below."
          : undefined
      }
    />
  );
}

export default function PayPage({ searchParams }: { searchParams: Search }) {
  return (
    <FunnelShell
      eyebrow="Your PTIN-certified tax business, online"
      title="Get your personalized webpage"
      intro="Choose an option and pay securely. Straight after payment you'll fill in your details, and your webpage goes live as soon as you submit them."
      step={1}
    >
      <Suspense fallback={<PayOptions initialProduct={null} />}>
        <Options searchParams={searchParams} />
      </Suspense>
    </FunnelShell>
  );
}
