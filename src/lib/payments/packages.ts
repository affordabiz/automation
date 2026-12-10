import "server-only";
import { serviceClient } from "@/lib/supabase/service";
import { PRODUCTS, type ProductKey, type WebpageProduct } from "./products";

/** A thing a client can buy. `kind` decides how the form after payment behaves (renew vs new). */
export interface Package {
  id: string;
  kind: WebpageProduct;
  /** Short name shown on the pay page card. */
  title: string;
  /** Full name on the invoice, Stripe and emails. */
  name: string;
  summary: string;
  amountCents: number;
  active: boolean;
  sortOrder: number;
}

export interface PaymentLink {
  id: string;
  packageId: string | null;
  kind: ProductKey;
  name: string;
  amountCents: number;
  note: string | null;
  email: string | null;
  active: boolean;
  createdAt: string;
}

/** What a checkout charges for, whether it came from a package or a custom link. */
export interface Sellable {
  kind: ProductKey;
  name: string;
  summary: string;
  amountCents: number;
  packageId: string | null;
  linkId: string | null;
}

interface PackageRow {
  id: string;
  kind: WebpageProduct;
  title: string;
  name: string;
  summary: string;
  amount_cents: number;
  active: boolean;
  sort_order: number;
}
interface LinkRow {
  id: string;
  package_id: string | null;
  kind: ProductKey;
  name: string;
  amount_cents: number;
  note: string | null;
  email: string | null;
  active: boolean;
  created_at: string;
}

const PACKAGE_COLUMNS = "id,kind,title,name,summary,amount_cents,active,sort_order";
const LINK_COLUMNS = "id,package_id,kind,name,amount_cents,note,email,active,created_at";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isId = (v: unknown): v is string => typeof v === "string" && UUID.test(v);

const toPackage = (r: PackageRow): Package => ({
  id: r.id,
  kind: r.kind,
  title: r.title,
  name: r.name,
  summary: r.summary,
  amountCents: r.amount_cents,
  active: r.active,
  sortOrder: r.sort_order,
});
const toLink = (r: LinkRow): PaymentLink => ({
  id: r.id,
  packageId: r.package_id,
  kind: r.kind,
  name: r.name,
  amountCents: r.amount_cents,
  note: r.note,
  email: r.email,
  active: r.active,
  createdAt: r.created_at,
});

/** Used until the packages table exists, so the pay page keeps working. */
const DEFAULT_TITLES: Record<WebpageProduct, string> = { renew: "Renew my webpage", new: "New webpage" };
const DEFAULTS: Package[] = (["renew", "new"] as const).map((kind, i) => ({
  id: `default-${kind}`,
  kind,
  title: DEFAULT_TITLES[kind],
  name: PRODUCTS[kind].name,
  summary: PRODUCTS[kind].summary,
  amountCents: PRODUCTS[kind].amountCents,
  active: true,
  sortOrder: i + 1,
}));

export async function listPackages(opts: { activeOnly?: boolean } = {}): Promise<Package[]> {
  let query = serviceClient().from("payment_packages").select(PACKAGE_COLUMNS);
  if (opts.activeOnly) query = query.eq("active", true);
  const { data, error } = await query.order("sort_order").order("created_at");
  if (error) {
    console.error("[payments] packages unavailable, using defaults", error.message);
    return DEFAULTS;
  }
  return (data as PackageRow[]).map(toPackage);
}

export async function getPackage(id: string): Promise<Package | null> {
  if (id.startsWith("default-")) return DEFAULTS.find((p) => p.id === id) ?? null;
  if (!isId(id)) return null;
  const { data, error } = await serviceClient().from("payment_packages").select(PACKAGE_COLUMNS).eq("id", id).maybeSingle<PackageRow>();
  if (error) throw new Error(`Could not load package: ${error.message}`);
  return data ? toPackage(data) : null;
}

/** The package that old links (`/pay?product=renew`) point to: the first active one of that kind. */
export async function firstPackageOfKind(kind: WebpageProduct): Promise<Package | null> {
  return (await listPackages({ activeOnly: true })).find((p) => p.kind === kind) ?? null;
}

export async function createPackage(input: Omit<Package, "id" | "sortOrder" | "active">): Promise<Package> {
  const { data: last } = await serviceClient().from("payment_packages").select("sort_order").order("sort_order", { ascending: false }).limit(1).maybeSingle<{ sort_order: number }>();
  const { data, error } = await serviceClient()
    .from("payment_packages")
    .insert({
      kind: input.kind,
      title: input.title,
      name: input.name,
      summary: input.summary,
      amount_cents: input.amountCents,
      sort_order: (last?.sort_order ?? 0) + 1,
    })
    .select(PACKAGE_COLUMNS)
    .single<PackageRow>();
  if (error) throw new Error(`Could not create package: ${error.message}`);
  return toPackage(data);
}

export async function updatePackage(
  id: string,
  patch: Partial<Pick<Package, "title" | "name" | "summary" | "amountCents" | "active">>,
): Promise<Package | null> {
  const row: Record<string, unknown> = {};
  if (patch.title !== undefined) row.title = patch.title;
  if (patch.name !== undefined) row.name = patch.name;
  if (patch.summary !== undefined) row.summary = patch.summary;
  if (patch.amountCents !== undefined) row.amount_cents = patch.amountCents;
  if (patch.active !== undefined) row.active = patch.active;
  const { data, error } = await serviceClient().from("payment_packages").update(row).eq("id", id).select(PACKAGE_COLUMNS).maybeSingle<PackageRow>();
  if (error) throw new Error(`Could not update package: ${error.message}`);
  return data ? toPackage(data) : null;
}

export async function listLinks(limit = 200): Promise<PaymentLink[]> {
  const { data, error } = await serviceClient().from("payment_links").select(LINK_COLUMNS).order("created_at", { ascending: false }).limit(limit);
  if (error) {
    console.error("[payments] links unavailable", error.message);
    return [];
  }
  return (data as LinkRow[]).map(toLink);
}

export async function getLink(id: string): Promise<PaymentLink | null> {
  if (!isId(id)) return null;
  const { data, error } = await serviceClient().from("payment_links").select(LINK_COLUMNS).eq("id", id).maybeSingle<LinkRow>();
  if (error) throw new Error(`Could not load link: ${error.message}`);
  return data ? toLink(data) : null;
}

export async function createLink(input: {
  packageId: string | null;
  kind: ProductKey;
  name: string;
  amountCents: number;
  note: string | null;
  email: string | null;
  createdBy: string;
}): Promise<PaymentLink> {
  const { data, error } = await serviceClient()
    .from("payment_links")
    .insert({
      package_id: input.packageId,
      kind: input.kind,
      name: input.name,
      amount_cents: input.amountCents,
      note: input.note,
      email: input.email,
      created_by: input.createdBy,
    })
    .select(LINK_COLUMNS)
    .single<LinkRow>();
  if (error) throw new Error(`Could not create link: ${error.message}`);
  return toLink(data);
}

export async function setLinkActive(id: string, active: boolean): Promise<boolean> {
  const { data, error } = await serviceClient().from("payment_links").update({ active }).eq("id", id).select("id").maybeSingle();
  if (error) throw new Error(`Could not update link: ${error.message}`);
  return Boolean(data);
}

/** What a link currently sells. A package link follows its package's price; null when unusable. */
export async function sellableForLink(link: PaymentLink): Promise<Sellable | null> {
  if (!link.active) return null;
  if (link.packageId) {
    const pkg = await getPackage(link.packageId);
    if (!pkg || !pkg.active) return null;
    return { kind: pkg.kind, name: pkg.name, summary: pkg.summary, amountCents: pkg.amountCents, packageId: pkg.id, linkId: link.id };
  }
  return { kind: link.kind, name: link.name, summary: "", amountCents: link.amountCents, packageId: null, linkId: link.id };
}

export const sellableForPackage = (pkg: Package): Sellable => ({
  kind: pkg.kind,
  name: pkg.name,
  summary: pkg.summary,
  amountCents: pkg.amountCents,
  packageId: pkg.id,
  linkId: null,
});
