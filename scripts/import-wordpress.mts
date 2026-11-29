/**
 * Copies client webpages from the old WordPress site into Supabase.
 *
 * Usage: pnpm admin:import-wordpress <records.json> [--dry-run] [--only=slug1,slug2]
 *
 * Each record holds the details shown on one WordPress page (see the migration notes).
 * Logos and photos are read from the site backup on disk (`logo_file` / `photo_file`) or downloaded
 * from `logo` / `photo` URLs, and uploaded to Sanity, so the pages keep working after WordPress moves.
 *
 * Safe to re-run. A client already imported from WordPress (matched by WordPress page id, then by web
 * address) is updated to the record's values, unless someone edited it in the dashboard since the
 * import, or the address belongs to a client who signed up through the form. WordPress is only read.
 */
import { readFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import { createClient as createSanity } from "next-sanity";
import { createClient } from "@supabase/supabase-js";

interface WordpressRecord {
  wp_id: number;
  slug: string;
  status_new: "approved" | "draft";
  modified: string;
  template: number;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  address: string;
  serving_area: string;
  open_hours?: string;
  logo: string | null;
  photo: string | null;
  logo_file?: string | null;
  photo_file?: string | null;
  text_logo?: boolean;
}

interface ExistingRow {
  id: string;
  slug: string;
  source: string;
  wordpress_id: number | null;
  reviewed_at: string | null;
  updated_at: string;
}

const [file, ...flags] = process.argv.slice(2);
const dryRun = flags.includes("--dry-run");
const only = new Set(
  flags
    .find((f) => f.startsWith("--only="))
    ?.slice(7)
    .split(",")
    .filter(Boolean) ?? [],
);
if (!file) throw new Error("Pass the path to the records JSON file.");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!projectId || !token || !url || !key) throw new Error("Sanity and Supabase environment variables are required.");

const sanity = createSanity({ projectId, dataset, token, apiVersion: "2025-10-01", useCdn: false, perspective: "raw" });
const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const records = (JSON.parse(await readFile(file, "utf8")) as WordpressRecord[]).filter((r) => only.size === 0 || only.has(r.slug));
const { data: form, error: formError } = await supabase.from("forms").select("id").eq("key", "onboarding").single();
if (formError) throw new Error(`Could not find the onboarding form: ${formError.message}`);

const { data: existingRows, error: existingError } = await supabase
  .from("entries")
  .select("id,slug,source,wordpress_id,reviewed_at,updated_at")
  .limit(5000)
  .returns<ExistingRow[]>();
if (existingError) throw new Error(`Could not load existing clients: ${existingError.message}`);
const byWordpressId = new Map(existingRows.filter((r) => r.wordpress_id).map((r) => [r.wordpress_id, r]));
const bySlug = new Map(existingRows.map((r) => [r.slug, r]));

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A simple wordmark for clients who never sent a logo. */
function textLogo(name: string): Buffer {
  const text = escapeXml(name.trim() || "Tax Services");
  const width = Math.max(240, Math.round(text.length * 19 + 40));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="80" viewBox="0 0 ${width} 80"><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Montserrat, Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#1f2937">${text}</text></svg>`;
  return Buffer.from(svg, "utf8");
}

const TYPES: Record<string, string> = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml",
};

async function upload(buffer: Buffer, filename: string, contentType: string) {
  const asset = await sanity.assets.upload("image", buffer, { filename, contentType });
  return { path: asset._id, url: asset.url };
}

async function copyImage(localFile: string | null | undefined, src: string | null) {
  if (localFile) {
    const contentType = TYPES[extname(localFile).toLowerCase()];
    if (!contentType) throw new Error(`${localFile} is not a supported image type`);
    return upload(await readFile(localFile), basename(localFile), contentType);
  }
  if (!src) return null;
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Could not download ${src}: ${res.status}`);
  const contentType = res.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
  if (!contentType.startsWith("image/")) throw new Error(`${src} is not an image (${contentType})`);
  const filename = decodeURIComponent(new URL(src).pathname.split("/").pop() ?? "image");
  return upload(Buffer.from(await res.arrayBuffer()), filename, contentType);
}

/** Edited in the dashboard after the import: leave it alone. */
const editedSinceImport = (row: ExistingRow) =>
  row.reviewed_at !== null && new Date(row.updated_at).getTime() - new Date(row.reviewed_at).getTime() > 60_000;

const counts = { inserted: 0, updated: 0, skipped: 0 };
const skippedNotes: string[] = [];
const failed: string[] = [];
for (const r of records) {
  const existing = byWordpressId.get(r.wp_id) ?? bySlug.get(r.slug);
  if (existing && existing.source !== "wordpress") {
    skippedNotes.push(`/${r.slug}: address belongs to a client from the ${existing.source} (not WordPress)`);
    counts.skipped++;
    continue;
  }
  if (existing && editedSinceImport(existing)) {
    skippedNotes.push(`/${r.slug}: edited in the dashboard since the earlier import`);
    counts.skipped++;
    continue;
  }
  const action = existing ? "update" : "insert";
  if (dryRun) {
    console.log(`would ${action.padEnd(6)} /${r.slug} T${r.template} ${r.status_new} logo:${r.logo ? "yes" : r.text_logo ? "text" : "no"} photo:${r.photo ? "yes" : "no"}`);
    counts[existing ? "updated" : "inserted"]++;
    continue;
  }
  try {
    const logo = r.logo
      ? await copyImage(r.logo_file, r.logo)
      : r.text_logo
        ? await upload(textLogo(r.business_name || r.full_name), `${r.slug}-logo.svg`, "image/svg+xml")
        : null;
    const photo = r.photo ? await copyImage(r.photo_file, r.photo) : null;
    const live = r.status_new === "approved";
    const when = new Date(r.modified).toISOString();
    const now = new Date().toISOString();
    const fields = {
      status: r.status_new,
      slug: r.slug,
      template_number: r.template,
      full_name: r.full_name,
      business_name: r.business_name,
      email: r.email.toLowerCase(),
      phone: r.phone,
      address: r.address,
      serving_area: r.serving_area,
      open_hours: r.open_hours ?? "",
      logo_path: logo?.path ?? null,
      logo_url: logo?.url ?? null,
      photo_path: photo?.path ?? null,
      photo_url: photo?.url ?? null,
      published_at: live ? when : null,
      reviewed_at: now,
      source: "wordpress",
      wordpress_id: r.wp_id,
    };
    const { error } = existing
      ? await supabase.from("entries").update(fields).eq("id", existing.id)
      : await supabase.from("entries").insert({ ...fields, form_id: form.id, created_at: when });
    if (error) throw new Error(error.message);
    console.log(`${action === "insert" ? "added " : "updated"} /${r.slug} T${r.template} ${r.status_new}`);
    counts[existing ? "updated" : "inserted"]++;
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error(`FAILED /${r.slug}: ${message}`);
    failed.push(`${r.slug}: ${message}`);
  }
}
for (const note of skippedNotes) console.log(`skip   ${note}`);
console.log(
  `\nRecords: ${records.length}. ${dryRun ? "Would add" : "Added"}: ${counts.inserted}. ${dryRun ? "Would update" : "Updated"}: ${counts.updated}. Skipped: ${counts.skipped}. Failed: ${failed.length}.`,
);
if (failed.length) process.exitCode = 1;
