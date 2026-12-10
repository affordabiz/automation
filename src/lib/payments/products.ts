/** The two things a client can pay for. Prices are in cents (USD). */
export type WebpageProduct = "renew" | "new";
/** "custom" is a payment link for anything else: it collects money and never leads to a webpage form. */
export type ProductKey = WebpageProduct | "custom";

export interface Product {
  key: WebpageProduct;
  name: string;
  summary: string;
  amountCents: number;
  currency: "usd";
}

export const PRODUCTS: Record<WebpageProduct, Product> = {
  renew: {
    key: "renew",
    name: "Renew Personalized Webpage (same template as last year)",
    summary: "Keep the same template and update your details.",
    amountCents: 3299,
    currency: "usd",
  },
  new: {
    key: "new",
    name: "New Personalized Webpage (or new template)",
    summary: "Start a new webpage, or switch to a new template.",
    amountCents: 4699,
    currency: "usd",
  },
};

export const PRODUCT_LIST: readonly Product[] = [PRODUCTS.renew, PRODUCTS.new];

/** The two webpage products only; a custom payment cannot be picked from the public pay page. */
export function isProductKey(value: unknown): value is WebpageProduct {
  return value === "renew" || value === "new";
}

export function formatMoney(cents: number, currency = "usd"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

export type PaymentStatus = "pending" | "paid" | "failed" | "expired" | "refunded" | "disputed";

export const PAYMENT_STATUSES: readonly PaymentStatus[] = ["paid", "failed", "pending", "expired", "refunded", "disputed"];

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "Awaiting payment",
  paid: "Paid",
  failed: "Failed",
  expired: "Abandoned",
  refunded: "Refunded",
  disputed: "Disputed",
};

/** What to call a payment in emails and screens; older payments have no stored name. */
export const paymentName = (p: { product: ProductKey; product_name: string | null }) => p.product_name ?? (p.product === "custom" ? "Payment" : PRODUCTS[p.product].name);
