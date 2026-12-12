import { formatMoney, PRODUCTS } from "@/lib/payments/products";
import { escapeHtml } from "./escape";
import { emailLayout, emailText, signOffHtml, signOffText, type EmailContent } from "./layout";

/** Yearly reminder asking a client to renew their webpage through the /pay page. */
export function renewalEmail(p: { fullName: string; businessName: string; pageUrl: string; payUrl: string; priceCents?: number }): EmailContent {
  const price = formatMoney(p.priceCents ?? PRODUCTS.renew.amountCents);
  const name = p.fullName.trim();
  const greeting = name ? `Hi ${name},` : "Hi,";
  const business = p.businessName.trim() || "your business";
  const payUrl = escapeHtml(p.payUrl);
  const pageUrl = escapeHtml(p.pageUrl);

  const html = emailLayout(
    "Time to renew your webpage",
    `<p>${escapeHtml(greeting)}</p>
<p>Thank you for being a valued client. Your personalized webpage for <strong>${escapeHtml(business)}</strong> is due for its yearly renewal.</p>
<p>Renewing keeps your page online at <a href="${pageUrl}" style="color:#000000;text-decoration:underline">${pageUrl}</a> and lets you update your details, logo and photo for the new season.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;width:100%;border:1px solid #BDF3F8;border-radius:10px">
<tr><td style="padding:16px 18px">
<p style="margin:0;font-size:13px;color:#52606d">Renewal (same template as last year)</p>
<p style="margin:4px 0 0;font-size:22px;font-weight:bold;color:#1f2933">${escapeHtml(price)} <span style="font-size:13px;font-weight:normal;color:#52606d">for one year</span></p>
</td></tr></table>
<p style="margin:28px 0"><a href="${payUrl}" style="background:#5DE5F0;color:#000000;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold;display:inline-block">Renew my webpage</a></p>
<p>Or copy this link: <a href="${payUrl}" style="color:#000000;text-decoration:underline">${payUrl}</a></p>
<p style="font-size:13px;color:#52606d">Want a new template instead? You can choose that option on the same page. Questions? Just reply to this email.</p>
${signOffHtml}`,
  );

  const text = emailText(`${greeting}

Thank you for being a valued client. Your personalized webpage for ${business} is due for its yearly renewal.

Renewing keeps your page online at ${p.pageUrl} and lets you update your details, logo and photo for the new season.

Renewal (same template as last year): ${price} for one year

Renew here: ${p.payUrl}

Want a new template instead? You can choose that option on the same page. Questions? Just reply to this email.

${signOffText}`);

  return { subject: `Time to renew your webpage — ${business}`, html, text };
}
