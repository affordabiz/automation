"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { recordAudit } from "@/lib/admin/audit";
import { requirePermission } from "@/lib/admin/auth";
import {
  createLink,
  createPackage,
  getPackage,
  setLinkActive,
  updatePackage,
} from "@/lib/payments/packages";
import { formatMoney } from "@/lib/payments/products";
import { siteBase } from "@/lib/siteUrl";

export interface PaymentActionState {
  error?: string;
  message?: string;
  /** A finished payment link, shown with a copy button. */
  url?: string;
}

const MIN_CENTS = 50;
const MAX_CENTS = 99_999_999;

/** "32.99", "$1,200" → cents; null when it isn't a sensible amount. */
function toCents(value: FormDataEntryValue | null): number | null {
  const n = Number(String(value ?? "").replace(/[$,\s]/g, ""));
  if (!Number.isFinite(n)) return null;
  const cents = Math.round(n * 100);
  return cents >= MIN_CENTS && cents <= MAX_CENTS ? cents : null;
}

const AMOUNT_ERROR = `Enter a price between ${formatMoney(MIN_CENTS)} and ${formatMoney(MAX_CENTS)}.`;
const kindSchema = z.enum(["renew", "new"], "Choose renewal or new webpage.");
const text = (label: string, max: number) => z.string().trim().min(1, `Enter ${label}.`).max(max, `${label[0].toUpperCase()}${label.slice(1)} is too long.`);

const linkSchema = z.object({
  source: z.string().min(1, "Choose what the link is for."),
  note: z.string().trim().max(200, "Note is too long.").optional(),
  email: z.union([z.literal(""), z.email("Enter a valid email address.")]).optional(),
});

export async function createLinkAction(_: PaymentActionState, form: FormData): Promise<PaymentActionState> {
  const actor = await requirePermission("payments.manage");
  const parsed = linkSchema.safeParse({
    source: form.get("source"),
    note: String(form.get("note") ?? ""),
    email: String(form.get("email") ?? "").trim().toLowerCase(),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the form." };
  const { source, note, email } = parsed.data;

  let input: { packageId: string | null; kind: "renew" | "new"; name: string; amountCents: number };
  if (source === "custom") {
    const kind = kindSchema.safeParse(form.get("kind"));
    if (!kind.success) return { error: kind.error.issues[0].message };
    const name = text("a description", 120).safeParse(form.get("name"));
    if (!name.success) return { error: name.error.issues[0].message };
    const amountCents = toCents(form.get("amount"));
    if (amountCents === null) return { error: AMOUNT_ERROR };
    input = { packageId: null, kind: kind.data, name: name.data, amountCents };
  } else {
    const pkg = await getPackage(source).catch(() => null);
    if (!pkg || !pkg.active) return { error: "That package isn't available." };
    if (pkg.id.startsWith("default-")) return { error: "Run the 0011 database migration first, then try again." };
    input = { packageId: pkg.id, kind: pkg.kind, name: pkg.name, amountCents: pkg.amountCents };
  }

  try {
    const link = await createLink({ ...input, note: note || null, email: email || null, createdBy: actor.id });
    await recordAudit({
      actor: { id: actor.id, email: actor.email },
      action: "payments.link_created",
      targetType: "payment_link",
      targetId: link.id,
      details: { name: link.name, amount: formatMoney(link.amountCents), custom: !link.packageId },
    });
    revalidatePath("/admin/payments/links");
    return { message: "Payment link created.", url: `${siteBase()}/pay/link/${link.id}` };
  } catch (e) {
    console.error("[payments] create link failed", e);
    return { error: "Couldn't create the link. Has the 0011 database migration been run?" };
  }
}

export async function setLinkActiveAction(form: FormData): Promise<void> {
  const actor = await requirePermission("payments.manage");
  const id = z.uuid().safeParse(form.get("id"));
  if (!id.success) return;
  const active = form.get("active") === "true";
  if (await setLinkActive(id.data, active)) {
    await recordAudit({
      actor: { id: actor.id, email: actor.email },
      action: active ? "payments.link_enabled" : "payments.link_disabled",
      targetType: "payment_link",
      targetId: id.data,
    });
  }
  revalidatePath("/admin/payments/links");
}

const packageFields = z.object({
  title: text("a short name", 60),
  name: text("an invoice name", 120),
  summary: z.string().trim().max(200, "Description is too long."),
});

export async function createPackageAction(_: PaymentActionState, form: FormData): Promise<PaymentActionState> {
  const actor = await requirePermission("payments.manage");
  const kind = kindSchema.safeParse(form.get("kind"));
  if (!kind.success) return { error: kind.error.issues[0].message };
  const fields = packageFields.safeParse({ title: form.get("title"), name: form.get("name"), summary: form.get("summary") ?? "" });
  if (!fields.success) return { error: fields.error.issues[0]?.message ?? "Check the form." };
  const amountCents = toCents(form.get("amount"));
  if (amountCents === null) return { error: AMOUNT_ERROR };
  try {
    const pkg = await createPackage({ kind: kind.data, ...fields.data, amountCents });
    await recordAudit({
      actor: { id: actor.id, email: actor.email },
      action: "payments.package_created",
      targetType: "payment_package",
      targetId: pkg.id,
      details: { title: pkg.title, amount: formatMoney(pkg.amountCents) },
    });
    revalidatePath("/admin/payments/packages");
    revalidatePath("/pay");
    return { message: `“${pkg.title}” was added and is now on the pay page.` };
  } catch (e) {
    console.error("[payments] create package failed", e);
    return { error: "Couldn't add the package. Has the 0011 database migration been run?" };
  }
}

export async function updatePackageAction(_: PaymentActionState, form: FormData): Promise<PaymentActionState> {
  const actor = await requirePermission("payments.manage");
  const id = z.uuid().safeParse(form.get("id"));
  if (!id.success) return { error: "That package no longer exists." };
  const fields = packageFields.safeParse({ title: form.get("title"), name: form.get("name"), summary: form.get("summary") ?? "" });
  if (!fields.success) return { error: fields.error.issues[0]?.message ?? "Check the form." };
  const amountCents = toCents(form.get("amount"));
  if (amountCents === null) return { error: AMOUNT_ERROR };
  const active = form.get("active") === "on";
  try {
    const before = await getPackage(id.data);
    const pkg = await updatePackage(id.data, { ...fields.data, amountCents, active });
    if (!pkg) return { error: "That package no longer exists." };
    await recordAudit({
      actor: { id: actor.id, email: actor.email },
      action: "payments.package_updated",
      targetType: "payment_package",
      targetId: pkg.id,
      details: { title: pkg.title, from: before ? formatMoney(before.amountCents) : null, to: formatMoney(pkg.amountCents), active },
    });
    revalidatePath("/admin/payments/packages");
    revalidatePath("/pay");
    return { message: "Saved." };
  } catch (e) {
    console.error("[payments] update package failed", e);
    return { error: "Couldn't save the package. Please try again." };
  }
}
