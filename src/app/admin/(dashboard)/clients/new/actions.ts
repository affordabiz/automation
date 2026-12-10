"use server";

import { revalidatePath } from "next/cache";
import { parseOnboarding, type FieldErrors } from "@/forms/onboarding.schema";
import { recordAudit } from "@/lib/admin/audit";
import { requirePermission } from "@/lib/admin/auth";
import { createPendingEntry, type Entry } from "@/lib/entries/store";
import { publishEntry } from "@/lib/entries/workflow";
import { siteUrl } from "@/lib/siteUrl";
import { slugify, TAKEN_MESSAGE } from "@/lib/slug";
import { checkSlug } from "@/lib/slugCheck";

export interface CreateClientState {
  error?: string;
  errors?: FieldErrors;
  /** Set once the client is saved, whether or not the webpage went live. */
  created?: { id: string; businessName: string; url: string; publishError?: string; emailStatus: string | null; savedAsDraft?: boolean };
}

/** A web address from the name when none was typed, made unique if it's taken. */
async function pickSlug(name: string): Promise<string> {
  const base = slugify(name);
  const stem = base.length >= 3 ? base.slice(0, 40) : "client";
  for (const candidate of [stem, ...Array.from({ length: 4 }, () => `${stem}-${crypto.randomUUID().slice(0, 6)}`)]) {
    if (candidate.length >= 3 && (await checkSlug(candidate)).available) return candidate;
  }
  return `client-${crypto.randomUUID().slice(0, 12)}`;
}

const FAILED = "Couldn't add this client. Nothing was saved. Please try again.";

/** An admin adds a client on their behalf: no payment or security check, and the webpage is published at once. */
export async function createClientAction(form: FormData): Promise<CreateClientState> {
  const actor = await requirePermission("entries.review");
  const parsed = parseOnboarding(form, { allOptional: true });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", errors: parsed.errors };
  const { data, logo, photo } = parsed;
  // Every field is optional. A client without a template and both images can't go live, so it is saved as a draft.
  const goLive = data.templateNumber > 0 && !!logo && !!photo;

  let entry: Entry;
  try {
    if (data.slug) {
      const slug = await checkSlug(data.slug);
      if (!slug.available) return { error: slug.message, errors: { slug: [slug.message] } };
    } else {
      data.slug = await pickSlug(data.businessName || data.fullName);
    }
    if (data.templateNumber === 0) data.templateNumber = 1;
    const created = await createPendingEntry(data, logo, photo, undefined, { status: goLive ? "pending" : "draft" });
    if (created.result === "conflict") return { error: TAKEN_MESSAGE, errors: { slug: [TAKEN_MESSAGE] } };
    entry = created.entry;
  } catch (e) {
    console.error("[clients] admin create failed", e);
    return { error: FAILED };
  }

  await recordAudit({
    actor,
    action: "entries.created",
    targetType: "entry",
    targetId: entry.id,
    details: { slug: entry.slug, business: entry.business_name },
  });
  const published = goLive ? await publishEntry(entry, actor, { notify: !!entry.email }) : null;
  revalidatePath("/admin", "layout");

  return {
    created: {
      id: entry.id,
      businessName: entry.business_name || entry.full_name || "This client",
      url: siteUrl(entry.slug),
      ...(!published
        ? { emailStatus: null, savedAsDraft: true }
        : published.ok ? { emailStatus: published.emailStatus } : { publishError: published.error, emailStatus: null }),
    },
  };
}
