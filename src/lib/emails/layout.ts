import { BRAND } from "./brand";
import { escapeHtml } from "./escape";

export interface EmailContent { subject: string; html: string; text: string }

const websiteLabel = BRAND.website.replace(/^https?:\/\//, "");

/** `bodyHtml` must already be escaped. */
export function emailLayout(title: string, bodyHtml: string): string {
  const name = escapeHtml(BRAND.name);
  const link = "color:#000000;text-decoration:underline";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif;color:#1f2933">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e3e8e6;border-radius:12px;overflow:hidden;text-align:left">
<tr><td style="background:#5DE5F0;padding:22px 28px;color:#000000">
<div style="font-size:13px;letter-spacing:0.4px;color:#000000">${name}</div>
<div style="margin-top:6px;font-size:20px;line-height:1.3;font-weight:bold">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.65">${bodyHtml}</td></tr>
<tr><td style="padding:20px 28px;background:#E8FBFD;font-size:12px;line-height:1.7;color:#52606d">
<div style="font-size:13px;font-weight:bold;color:#1f2933">${name}</div>
<div><a href="mailto:${BRAND.supportEmail}" style="${link}">${BRAND.supportEmail}</a> &nbsp;|&nbsp; <a href="${BRAND.website}" style="${link}">${websiteLabel}</a></div>
<div style="margin-top:8px">&copy; ${new Date().getFullYear()} ${name}. All rights reserved.</div>
</td></tr>
</table></td></tr></table></body></html>`;
}

/** Closing lines for emails written to a person. */
export const signOffHtml = `<p style="margin:24px 0 0">Best regards,<br>The ${escapeHtml(BRAND.name)} Team</p>`;
export const signOffText = `Best regards,\nThe ${BRAND.name} Team`;

/** Plain-text version of the email, with the same business footer as the HTML one. */
export function emailText(body: string): string {
  return `${body}\n\n--\n${BRAND.name}\n${BRAND.supportEmail} | ${websiteLabel}`;
}
