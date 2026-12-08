"use server";

import { revalidatePath } from "next/cache";
import { parseOnboarding, type FieldErrors } from "@/forms/onboarding.schema";
import { recordAudit } from "@/lib/admin/audit";
import { requirePermission } from "@/lib/admin/auth";
import { createPendingEntry, type Entry } from "@/lib/entries/store";
import { publishEntry } from "@/lib/entries/workflow";
import { siteUrl } from "@/lib/siteUrl";
import { TAKEN_MESSAGE } from "@/lib/slug";
import { checkSlug } from "@/lib/slugCheck";

export interface CreateClientState {
  error?: string;
  errors?: FieldErrors;
  /** Set once the client is saved, whether or not the webpage went live. */
  created?: { id: string; businessName: string; url: string; publishError?: string; emailStatus: string | null };
}

const FAILED = "Couldn't add this client. Nothing was saved. Please try again.";

/** An admin adds a client on their behalf: no payment or security check, and the webpage is published at once. */
export async function createClientAction(form: FormData): Promise<CreateClientState> {
  const actor = await requirePermission("entries.review");
  const parsed = parseOnboarding(form);
  if (!parsed.success) return { error: "Please fix the highlighted fields.", errors: parsed.errors };
  const { data, logo, photo } = parsed;

  let entry: Entry;
  try {
    const slug = await checkSlug(data.slug);
    if (!slug.available) return { error: slug.message, errors: { slug: [slug.message] } };
    const created = await createPendingEntry(data, logo!, photo!);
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
  const published = await publishEntry(entry, actor);
  revalidatePath("/admin", "layout");

  return {
    created: {
      id: entry.id,
      businessName: entry.business_name,
      url: siteUrl(entry.slug),
      ...(published.ok ? { emailStatus: published.emailStatus } : { publishError: published.error, emailStatus: null }),
    },
  };
}
