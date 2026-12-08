import { escapeHtml } from "./escape";
import { emailLayout, emailText, signOffHtml, signOffText, type EmailContent } from "./layout";

export function entryReceivedEmail(p: { fullName: string; businessName: string }): EmailContent {
  const html = emailLayout(
    "We received your request",
    `<p>Hi ${escapeHtml(p.fullName)},</p>
<p>Thank you for submitting the details for <strong>${escapeHtml(p.businessName)}</strong>. We have received them.</p>
<p>Our team will review your webpage. Once it's approved, we'll email you the link.</p>
<p>If you have any questions in the meantime, simply reply to this email.</p>
${signOffHtml}`,
  );
  const text = emailText(`Hi ${p.fullName},

Thank you for submitting the details for ${p.businessName}. We have received them.

Our team will review your webpage. Once it's approved, we'll email you the link.

If you have any questions in the meantime, simply reply to this email.

${signOffText}`);
  return { subject: `We received your request — ${p.businessName}`, html, text };
}

export function entryMessageEmail(p: { fullName: string; businessName: string; message: string }): EmailContent {
  const message = escapeHtml(p.message).replace(/\r?\n/g, "<br>");
  const html = emailLayout(
    "A message about your webpage",
    `<p>Hi ${escapeHtml(p.fullName)},</p>
<p style="background:#f4f6f5;border-radius:8px;padding:12px 16px">${message}</p>
<p>You can reply directly to this email.</p>
${signOffHtml}`,
  );
  const text = emailText(`Hi ${p.fullName},

${p.message}

You can reply directly to this email.

${signOffText}`);
  return { subject: `A message about your webpage — ${p.businessName}`, html, text };
}
