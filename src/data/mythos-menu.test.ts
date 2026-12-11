import { describe, expect, it } from "vitest";
import { categories, catalogItems, menuItems } from "@/data/menu";
import { groupRule, modifierLabel, selectionSummary } from "@/lib/modifiers";
import { searchMenu, localizedName } from "@/lib/search";

describe("Mythos public menu", () => {
  it("uses complete trilingual dish, category and option labels for the whole storefront", () => {
    for (const entry of [...categories, ...menuItems]) {
      for (const field of [
        "nameEn",
        "nameFr",
        "nameEs",
        "descriptionEn",
        "descriptionFr",
        "descriptionEs",
      ] as const) {
        expect(entry[field]?.trim(), entry.id + " " + field).toBeTruthy();
      }
    }
    for (const item of menuItems) {
      for (const lang of ["fr", "en", "es"] as const) {
        const names = (item.modifierGroups ?? []).map((group) => modifierLabel(group, lang));
        expect(new Set(names).size, item.id + " " + lang).toBe(names.length);
      }
      for (const group of item.modifierGroups ?? []) {
        for (const label of [group, ...group.choices]) {
          expect(label.labelEs?.trim(), item.id + " " + label.id).toBeTruthy();
          expect(modifierLabel(label, "es")).toBe(label.labelEs);
          expect(modifierLabel(label, "fr")).toBe(label.labelFr);
          expect(modifierLabel(label, "en")).toBe(label.labelEn);
        }
        expect(groupRule(group, "es")).toMatch(/^(Elige|Opcional)/);
      }
    }
  });
  it("keeps prices and option IDs, constraints and order identical to the shared Clover catalog", () => {
    const rules = (item: (typeof menuItems)[number]) =>
      item.modifierGroups?.map(({ id, min, max, required, choices }) => ({
        id,
        min,
        max,
        required,
        choices: choices.map(({ id, priceDelta }) => ({ id, priceDelta })),
      }));
    for (const item of menuItems) {
      const original = catalogItems.find((dish) => dish.id === item.id)!;
      expect(item.price).toBe(original.price);
      expect(rules(item)).toEqual(rules(original));
    }
  });
  it("illustrates every category with a dish that belongs to that section", () => {
    for (const category of categories) {
      expect(
        menuItems.some((item) => item.categoryId === category.id && item.image === category.image),
      ).toBe(true);
    }
  });
  it("finds the same Greek salad and localizes its size in the cart", () => {
    for (const [lang, label, summary] of [
      ["es", "Ensalada griega", "Tamaño de la ensalada: Pequeña"],
      ["en", "Greek salad", "Salad size: Small"],
      ["fr", "Salade grecque", "Format de la salade: Petite"],
    ] as const) {
      const salad = searchMenu(label, { lang }).items[0]!;
      expect(salad.id).toBe("salade-grecque");
      expect(localizedName(salad, lang)).toBe(label);
      const size = salad.modifierGroups!.find((g) =>
        g.choices.some((choice) => choice.id === "petite"),
      )!;
      expect(selectionSummary([size], { [size.id]: "petite" }, lang)).toEqual([summary]);
    }
  });
});
