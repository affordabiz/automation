import { NextResponse } from "next/server";
import { z } from "zod";
import { isProductKey } from "@/lib/payments/products";
import { firstPackageOfKind, getLink, getPackage, sellableForLink, sellableForPackage, type Sellable } from "@/lib/payments/packages";
import { startCheckout } from "@/lib/payments/service";
import { isStripeConfigured } from "@/lib/payments/stripe";
import { clientIp, rateLimit } from "@/lib/rateLimit";

const emailSchema = z.email();

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req.headers)}`, 15, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Payments aren't available right now. Please try again later." }, { status: 503 });
  }

  const body = (await req.json().catch(() => null)) as { package?: unknown; link?: unknown; product?: unknown; email?: unknown } | null;
  const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const email = rawEmail && emailSchema.safeParse(rawEmail).success ? rawEmail : null;

  try {
    // The price always comes from the server, never from the request.
    let item: Sellable | null = null;
    if (typeof body?.link === "string") {
      const link = await getLink(body.link);
      item = link ? await sellableForLink(link) : null;
      if (!item) return NextResponse.json({ error: "This payment link is no longer active." }, { status: 410 });
    } else if (typeof body?.package === "string") {
      const pkg = await getPackage(body.package);
      item = pkg?.active ? sellableForPackage(pkg) : null;
    } else if (isProductKey(body?.product)) {
      const pkg = await firstPackageOfKind(body.product);
      item = pkg ? sellableForPackage(pkg) : null;
    }
    if (!item) return NextResponse.json({ error: "Choose a webpage option." }, { status: 400 });
    const url = await startCheckout(item, email);
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[payments] checkout failed", e);
    return NextResponse.json({ error: "We couldn't open the payment page. Please try again." }, { status: 500 });
  }
}
