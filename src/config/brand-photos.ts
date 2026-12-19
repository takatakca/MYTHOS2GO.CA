/**
 * Photos used by the marketing pages. Only real Mythos & Go dish photos (the shared Clover catalog images of
 * our own dishes) — never another brand's imagery. No storefront or crew photo of Mythos & Go has been supplied
 * yet, so dish photos stand in; replace with real ones when Matt provides them.
 */
import { menuItems } from "@/data/menu";

const dish = (id: string): string => menuItems.find((i) => i.id === id)?.image ?? "";

export const photo_storefront = dish("assiette-gyros");
export const photo_crew = dish("pita-wrap-gyros");
export const photo_pizza = dish("pizza-gyros");
export const photo_chicken = dish("assiette-souvlaki-poulet");
export const photo_poutine = dish("poutine-gyros");
export const photo_pita = dish("pita-wrap-souvlaki-porc");
export const photo_dessert = dish("sous-marin-gyros");
export const photo_burger = dish("assiette-souvlaki-porc");
export const photo_combo = dish("trio-12-2-assiettes-deux-brochettes-poulet-ou-porc-2");
export const photo_rotisserie = dish("salade-grecque");
export const photo_hero = dish("pizza-gyros");
