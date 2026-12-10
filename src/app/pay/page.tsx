import type { Metadata } from "next";
import { Suspense } from "react";
import { FunnelShell } from "@/components/site/FunnelShell";
import { isProductKey } from "@/lib/payments/products";
import { listPackages } from "@/lib/payments/packages";
import { PayOptions } from "./PayOptions";

export const metadata: Metadata = { title: "Get your webpage — AffordaTax" };

type Search = Promise<{ product?: string; package?: string; cancelled?: string }>;

async function Options({ searchParams }: { searchParams: Search }) {
  const { product, package: packageId, cancelled } = await searchParams;
  const packages = (await listPackages({ activeOnly: true })).map(({ id, kind, title, summary, amountCents }) => ({
    id,
    kind,
    title,
    summary,
    amountCents,
  }));
  // Older links use ?product=renew|new; they select the first package of that kind.
  const initial =
    packages.find((p) => p.id === packageId) ?? (isProductKey(product) ? packages.find((p) => p.kind === product) : undefined);
  return (
    <PayOptions
      packages={packages}
      initialPackageId={initial?.id ?? null}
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
      <Suspense fallback={null}>
        <Options searchParams={searchParams} />
      </Suspense>
    </FunnelShell>
  );
}
