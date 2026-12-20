import { getBrand } from "@/config/brands";
import { mythosCategory, mythosDish } from "@/data/mythos-menu";
import { brandItems } from "@/lib/brand/facts";
import { menuRepository } from "@/lib/menu-repository";

/** The public Mythos assortment, shared by the web menu and the read-only mobile catalogue. */
export function mythosPublicMenu() {
  const ids = new Set(brandItems(getBrand("mythos")).map((item) => item.id));
  const items = menuRepository
    .getItems(null)
    .filter((item) => item.isAvailable && ids.has(item.id))
    .map(mythosDish);
  const categories = menuRepository.getCategories(null).flatMap((category) => {
    const firstDish = items.find((item) => item.categoryId === category.id);
    return firstDish ? [mythosCategory(category, firstDish)] : [];
  });
  return { items, categories };
}
