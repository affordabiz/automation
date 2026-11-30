import { describe, expect, it } from "vitest";
import { T2_DEFAULT_COPY } from "@/templates/t2/defaultCopy";
import { applyPageCopy } from "./pageCopy";

describe("applyPageCopy", () => {
  it("returns the template text when the page has no wording of its own", () => {
    expect(applyPageCopy(T2_DEFAULT_COPY, null)).toBe(T2_DEFAULT_COPY);
  });

  it("replaces only the parts the page sets, keeping the rest of the template", () => {
    const copy = applyPageCopy(T2_DEFAULT_COPY, { hero: { title: "Mo Bandz Tax Service" }, loans: { heading: "$250-$6,000 Cash Advance" } });
    expect(copy.hero.title).toBe("Mo Bandz Tax Service");
    expect(copy.hero.subtitle).toBe(T2_DEFAULT_COPY.hero.subtitle);
    expect(copy.loans.heading).toBe("$250-$6,000 Cash Advance");
    expect(copy.loans.disclaimers).toBe(T2_DEFAULT_COPY.loans.disclaimers);
  });

  it("replaces lists as a whole and removes optional items set to null", () => {
    const copy = applyPageCopy(T2_DEFAULT_COPY, { highlights: ["Peace of Mind"], forms: { portalLink: null } });
    expect(copy.highlights).toEqual(["Peace of Mind"]);
    expect(copy.forms.portalLink).toBeNull();
    expect(copy.forms.groups).toBe(T2_DEFAULT_COPY.forms.groups);
  });
});
