import { escapeHtml } from "./escape";
import { emailLayout, emailText, signOffHtml, signOffText, type EmailContent } from "./layout";

export function siteReadyEmail(p: { fullName: string; businessName: string; url: string }): EmailContent {
  const url = escapeHtml(p.url);
  const html = emailLayout(
    "Your webpage is ready",
    `<p>Hi ${escapeHtml(p.fullName)},</p>
<p>We're pleased to let you know that the webpage for <strong>${escapeHtml(p.businessName)}</strong> is now live.</p>
<p style="margin:28px 0"><a href="${url}" style="background:#5DE5F0;color:#000000;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold;display:inline-block">View your webpage</a></p>
<p>Or copy this link: <a href="${url}" style="color:#000000;text-decoration:underline">${url}</a></p>
<p>Enquiries submitted through your webpage's contact form will be delivered to this email address.</p>
<p>If you would like any changes, simply reply to this email and we'll be glad to help.</p>
${signOffHtml}`,
  );
  const text = emailText(`Hi ${p.fullName},

We're pleased to let you know that the webpage for ${p.businessName} is now live:
${p.url}

Enquiries submitted through your webpage's contact form will be delivered to this email address.

If you would like any changes, simply reply to this email and we'll be glad to help.

${signOffText}`);
  return { subject: `Your webpage is ready — ${p.businessName}`, html, text };
}
