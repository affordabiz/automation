import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requirePermission: vi.fn(),
  createPendingEntry: vi.fn(),
  publishEntry: vi.fn(),
  checkSlug: vi.fn(),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/admin/auth", () => ({ requirePermission: mocks.requirePermission }));
vi.mock("@/lib/admin/audit", () => ({ recordAudit: vi.fn() }));
vi.mock("@/lib/entries/store", () => ({ createPendingEntry: mocks.createPendingEntry }));
vi.mock("@/lib/entries/workflow", () => ({ publishEntry: mocks.publishEntry }));
vi.mock("@/lib/slugCheck", () => ({ checkSlug: mocks.checkSlug }));
vi.mock("@/lib/siteUrl", () => ({ siteUrl: (slug: string) => `https://taxprep.me/${slug}` }));

import { createClientAction } from "./actions";

function form(overrides: Record<string, string> = {}) {
  const data = new FormData();
  const values = {
    fullName: "Jane Doe", businessName: "Jane Tax", email: "jane@example.com", phone: "404-555-0100",
    address: "1 Main St", servingArea: "Atlanta", slug: "jane-tax", templateNumber: "2", ...overrides,
  };
  for (const [k, v] of Object.entries(values)) data.set(k, v);
  data.set("logo", new File(["x"], "logo.png", { type: "image/png" }));
  data.set("photo", new File(["x"], "photo.jpg", { type: "image/jpeg" }));
  return data;
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.requirePermission.mockResolvedValue({ id: "a1", email: "admin@x.com" });
  mocks.checkSlug.mockResolvedValue({ available: true });
  mocks.createPendingEntry.mockResolvedValue({ result: "created", entry: { id: "e1", slug: "jane-tax", business_name: "Jane Tax" } });
  mocks.publishEntry.mockResolvedValue({ ok: true, emailStatus: "sent" });
});

describe("createClientAction", () => {
  it("saves the client and publishes the webpage", async () => {
    const result = await createClientAction(form());
    expect(mocks.requirePermission).toHaveBeenCalledWith("entries.review");
    expect(result.created).toEqual({ id: "e1", businessName: "Jane Tax", url: "https://taxprep.me/jane-tax", emailStatus: "sent" });
  });
  it("saves nothing when a field is invalid", async () => {
    const result = await createClientAction(form({ email: "nope" }));
    expect(result.errors?.email).toBeDefined();
    expect(mocks.createPendingEntry).not.toHaveBeenCalled();
  });
  it("saves nothing when the web address is taken", async () => {
    mocks.checkSlug.mockResolvedValue({ available: false, reason: "taken", message: "Taken" });
    expect((await createClientAction(form())).errors?.slug).toEqual(["Taken"]);
    expect(mocks.createPendingEntry).not.toHaveBeenCalled();
  });
  it("reports a publish failure but keeps the saved client", async () => {
    mocks.publishEntry.mockResolvedValue({ ok: false, error: "Couldn't publish this entry." });
    expect((await createClientAction(form())).created?.publishError).toBe("Couldn't publish this entry.");
  });
});
