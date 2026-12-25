import { describe, expect, it } from "vitest";

import { highlightParts, normalize, searchMenu } from "../search";

const marked = (label: string, term: string) =>
  highlightParts(label, [term])
    .filter((p) => p.match)
    .map((p) => p.text);

describe("menu search", () => {
  it("spells ligatures out, so « Bœuf » and « boeuf » are the same word", () => {
    expect(normalize("Tacos Bœuf")).toBe("tacos boeuf");
    const names = searchMenu("boeuf", { locationId: null, lang: "fr" }).items.map((i) => i.nameFr);
    expect(names).toContain("Tacos Bœuf (viande hachée)");
  });

  it("highlights the matched letters of the original label", () => {
    expect(marked("Tacos Bœuf", "boeuf")).toEqual(["Bœuf"]);
    expect(marked("Poulet - Frites", "frites")).toEqual(["Frites"]);
    expect(marked("Crème brûlée", "brulee")).toEqual(["brûlée"]);
  });
});
