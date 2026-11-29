import type { PageCopy, TemplateCopy } from "@/templates/types";

const isPlainObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Lays a client's own page wording over the template's text. Objects merge key by key; lists and
 * single values replace the template's; null removes an optional item; undefined keeps the template's.
 */
export function applyPageCopy(base: TemplateCopy, page: PageCopy | null | undefined): TemplateCopy {
  if (!page) return base;
  const merge = (a: unknown, b: unknown): unknown => {
    if (b === undefined) return a;
    if (isPlainObject(a) && isPlainObject(b)) {
      const out: Record<string, unknown> = { ...a };
      for (const [k, v] of Object.entries(b)) out[k] = merge(a[k], v);
      return out;
    }
    return b;
  };
  return merge(base, page) as TemplateCopy;
}
