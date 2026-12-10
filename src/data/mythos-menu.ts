// Storefront copy for the Mythos subset only. The shared catalog, Clover IDs,
// selection limits, option order, photos, availability and prices stay intact.
import type { MenuCategory, MenuItem } from "./menu";
import type { ModifierChoice, ModifierGroup } from "./catalog-types";

type Copy = Pick<MenuItem, "nameFr" | "nameEn" | "descriptionFr" | "descriptionEn"> & {
  nameEs: string;
  descriptionEs: string;
};

function copy(
  nameFr: string,
  nameEn: string,
  nameEs: string,
  descriptionFr: string,
  descriptionEn: string,
  descriptionEs: string,
): Copy {
  return { nameFr, nameEn, nameEs, descriptionFr, descriptionEn, descriptionEs };
}

const dishes: Record<string, Copy> = {
  "assiette-gyros": copy(
    "Assiette de gyros",
    "Gyros plate",
    "Plato de gyros",
    "Viande à gyros, riz et salade au choix.",
    "Gyros meat, rice and your choice of salad.",
    "Carne de gyros, arroz y ensalada a elegir.",
  ),
  "assiette-souvlaki-poulet": copy(
    "Assiette de souvlaki au poulet",
    "Chicken souvlaki plate",
    "Plato de souvlaki de pollo",
    "Brochette de poulet grillé, riz et salade au choix.",
    "Grilled chicken skewer, rice and your choice of salad.",
    "Brocheta de pollo a la parrilla, arroz y ensalada a elegir.",
  ),
  "assiette-souvlaki-porc": copy(
    "Assiette de souvlaki au porc",
    "Pork souvlaki plate",
    "Plato de souvlaki de cerdo",
    "Brochette de porc grillé, riz et salade au choix.",
    "Grilled pork skewer, rice and your choice of salad.",
    "Brocheta de cerdo a la parrilla, arroz y ensalada a elegir.",
  ),
  "pita-wrap-gyros": copy(
    "Pita ou wrap au gyros",
    "Gyros pita or wrap",
    "Pita o wrap de gyros",
    "Viande à gyros, garnitures et sauce au choix.",
    "Gyros meat with your choice of toppings and sauce.",
    "Carne de gyros con los ingredientes y la salsa que elijas.",
  ),
  "pita-wrap-souvlaki-poulet": copy(
    "Pita ou wrap au souvlaki de poulet",
    "Chicken souvlaki pita or wrap",
    "Pita o wrap de souvlaki de pollo",
    "Poulet grillé, garnitures et sauce au choix.",
    "Grilled chicken with your choice of toppings and sauce.",
    "Pollo a la parrilla con los ingredientes y la salsa que elijas.",
  ),
  "pita-wrap-souvlaki-porc": copy(
    "Pita ou wrap au souvlaki de porc",
    "Pork souvlaki pita or wrap",
    "Pita o wrap de souvlaki de cerdo",
    "Porc grillé, garnitures et sauce au choix.",
    "Grilled pork with your choice of toppings and sauce.",
    "Cerdo a la parrilla con los ingredientes y la salsa que elijas.",
  ),
  "trio-12-2-assiettes-deux-brochettes-poulet-ou-porc-2": copy(
    "Trio nº 12 pour deux",
    "Trio #12 for two",
    "Trío n.º 12 para dos",
    "Deux assiettes de deux brochettes de poulet ou de porc et deux breuvages.",
    "Two plates with two chicken or pork skewers each and two drinks.",
    "Dos platos con dos brochetas de pollo o cerdo cada uno y dos bebidas.",
  ),
  "salade-grecque": copy(
    "Salade grecque",
    "Greek salad",
    "Ensalada griega",
    "Laitue, tomates, concombre, olives et feta. Vinaigrette au choix.",
    "Lettuce, tomatoes, cucumber, olives and feta with your choice of dressing.",
    "Lechuga, tomate, pepino, aceitunas y queso feta con aderezo a elegir.",
  ),
  "sous-marin-gyros": copy(
    "Sous-marin au gyros",
    "Gyros sub",
    "Sándwich de gyros",
    "Viande à gyros et garnitures au choix dans un pain à sous-marin de 7 ou 14 po.",
    "Gyros meat with your choice of toppings on a 7- or 14-inch roll.",
    "Carne de gyros e ingredientes a elegir en un pan de 7 o 14 pulgadas.",
  ),
  "pizza-gyros": copy(
    "Pizza au gyros",
    "Gyros pizza",
    "Pizza de gyros",
    "Viande à gyros, oignons et fromage fondu. Formats de 8 à 14 po.",
    "Gyros meat, onions and melted cheese. Sizes from 8 to 14 inches.",
    "Carne de gyros, cebolla y queso fundido. Tamaños de 8 a 14 pulgadas.",
  ),
  "poutine-gyros": copy(
    "Poutine au gyros",
    "Gyros poutine",
    "Poutine de gyros",
    "Frites, fromage en grains, sauce et viande à gyros.",
    "Fries, cheese curds, gravy and gyros meat.",
    "Papas fritas, queso en grano, salsa y carne de gyros.",
  ),
  "2-fromage-feta": copy(
    "Feta (2 portions)",
    "Feta cheese (2 portions)",
    "Queso feta (2 porciones)",
    "Feta émiettée à ajouter à une salade ou à une assiette.",
    "Crumbled feta to add to a salad or plate.",
    "Queso feta desmenuzado para añadir a una ensalada o a un plato.",
  ),
};

// These categories contain only one Mythos dish each except the pitas and plates.
// Never advertise the other brands’ products, counts or images in Mythos search.
const sections: Record<string, Copy> = {
  "cat-pita-plates": copy(
    "Pitas, wraps et assiettes",
    "Pitas, wraps and plates",
    "Pitas, wraps y platos",
    "Gyros, souvlaki de poulet ou de porc.",
    "Gyros, chicken or pork souvlaki.",
    "Gyros o souvlaki de pollo o cerdo.",
  ),
  "cat-trios": copy(
    "Trio pour deux",
    "Trio for two",
    "Trío para dos",
    "Deux assiettes de brochettes et deux breuvages.",
    "Two skewer plates and two drinks.",
    "Dos platos de brochetas y dos bebidas.",
  ),
  "cat-salads": copy(
    "Salades",
    "Salads",
    "Ensaladas",
    "Salade grecque à la feta.",
    "Greek salad with feta.",
    "Ensalada griega con queso feta.",
  ),
  "cat-subs": copy(
    "Sous-marins",
    "Subs",
    "Sándwiches",
    "Sous-marin au gyros de 7 ou 14 po.",
    "7- or 14-inch gyros sub.",
    "Sándwich de gyros de 7 o 14 pulgadas.",
  ),
  "cat-pizza": copy(
    "Pizza",
    "Pizza",
    "Pizza",
    "Pizza au gyros de 8 à 14 po.",
    "Gyros pizza from 8 to 14 inches.",
    "Pizza de gyros de 8 a 14 pulgadas.",
  ),
  "cat-fries-poutine": copy(
    "Poutine",
    "Poutine",
    "Poutine",
    "Poutine au gyros, de mini à grande.",
    "Gyros poutine from mini to large.",
    "Poutine de gyros de tamaño mini a grande.",
  ),
  "cat-extras": copy(
    "Suppléments",
    "Extras",
    "Extras",
    "Deux portions de feta.",
    "Two portions of feta cheese.",
    "Dos porciones de queso feta.",
  ),
};

type Labels = [en: string, es: string, fr?: string];
const groupNames: Record<string, Labels> = {
  "Combo — petite poutine + breuvage": [
    "Combo — small poutine + drink",
    "Combo — poutine pequeña y bebida",
  ],
  "Duo — Breuvage": ["Duo — drink", "Dúo — bebida"],
  "Grandeur sous-marin": ["Sub size", "Tamaño del sándwich", "Format du sous-marin"],
  "Trio — petite frite + breuvage": [
    "Trio — small fries + drink",
    "Trío — papas pequeñas y bebida",
  ],
  "2 breuvages incluse": ["2 included drinks", "2 bebidas incluidas", "2 breuvages inclus"],
  "Ajout de garnitures": ["Extra toppings", "Ingredientes extra"],
  "Ajout de viande": ["Extra meat", "Carne extra"],
  "Assiette choix de salade": [
    "Side salad",
    "Ensalada de acompañamiento",
    "Salade d’accompagnement",
  ],
  "Assiette ou duo": ["Plate or duo", "Plato o dúo"],
  "Choix pita / wrap": ["Pita or wrap", "Pita o wrap"],
  "Choix d'assiette": ["Plate", "Plato"],
  "Choix de pita": ["Pita filling", "Relleno de la pita"],
  "Choix de salade": ["Salad", "Ensalada"],
  "Choix de sauce salade": ["Salad dressing", "Aderezo de la ensalada", "Vinaigrette"],
  "Extra breuvages": ["Extra drinks", "Bebidas extra", "Breuvages supplémentaires"],
  "Extra Fromage": ["Extra cheese", "Queso extra", "Fromage supplémentaire"],
  "Extra poutine": ["Poutine extras", "Extras para la poutine", "Suppléments pour la poutine"],
  "Extra sauce": ["Extra sauce", "Salsa extra", "Sauce supplémentaire"],
  "Extra sauces": ["Extra sauces", "Salsas extra", "Sauces supplémentaires"],
  "Extra viande": ["Extra meat", "Carne extra", "Viande supplémentaire"],
  "Format pizza": ["Pizza size", "Tamaño de la pizza", "Format de la pizza"],
  "Format salade": ["Salad size", "Tamaño de la ensalada", "Format de la salade"],
  "Garnitures incluses": ["Included toppings", "Ingredientes incluidos"],
  "Grandeur poutine": ["Poutine size", "Tamaño de la poutine", "Format de la poutine"],
  "Ingrédients incluse": ["Included ingredients", "Ingredientes incluidos", "Ingrédients inclus"],
  "Nombre de souvlaki": ["Souvlaki portions", "Porciones de souvlaki", "Portions de souvlaki"],
  "Sauce EXTRA": ["Extra dressing", "Aderezo extra", "Vinaigrette supplémentaire"],
  "Sauce incluse": ["Included sauce", "Salsa incluida"],
};
const options: Record<string, Labels> = {
  "bouteille-deau": ["Bottled water", "Agua embotellada"],
  "bouteille-d-eau": ["Bottled water", "Agua embotellada"],
  "crush-raisin": ["Grape Crush", "Crush de uva"],
  "14-pouce": ["14 inches", "14 pulgadas", "14 po"],
  "7-pouce": ["7 inches", "7 pulgadas", "7 po"],
  tomates: ["Tomatoes", "Tomates"],
  "poivrons-verts": ["Green peppers", "Pimientos verdes"],
  "poivrons-rouges": ["Red peppers", "Pimientos rojos"],
  "piment-fort-banane": ["Hot / banana peppers", "Chiles picantes o banana"],
  "olives-vertes": ["Green olives", "Aceitunas verdes"],
  "olives-noires": ["Black olives", "Aceitunas negras"],
  oignons: ["Onions", "Cebollas"],
  champignons: ["Mushrooms", "Champiñones"],
  "viande-tacos": ["Taco meat", "Carne de tacos"],
  bacon: ["Bacon", "Tocino"],
  poulet: ["Chicken", "Pollo"],
  maison: ["House salad", "Ensalada de la casa", "Salade maison"],
  "salade-cesar": ["Caesar salad", "Ensalada César"],
  "salade-grecque": ["Greek salad", "Ensalada griega"],
  "salade-maison": ["House salad", "Ensalada de la casa"],
  "assiette-regulier": ["Regular plate", "Plato regular", "Assiette régulière"],
  "assiette-1-pita": ["Plate with 1 pita", "Plato con 1 pita"],
  "assiette-duo-pita": ["Pita duo plate", "Plato dúo de pita"],
  "brochette-de-poulet": ["Chicken skewer", "Brocheta de pollo"],
  "2-brochette-de-poulet": ["2 chicken skewers", "2 brochetas de pollo", "2 brochettes de poulet"],
  "brochette-de-porc": ["Pork skewer", "Brocheta de cerdo"],
  "2-brochette-de-porc": ["2 pork skewers", "2 brochetas de cerdo", "2 brochettes de porc"],
  "souvlaki-porc": ["Pork souvlaki", "Souvlaki de cerdo"],
  "souvlaki-poulet": ["Chicken souvlaki", "Souvlaki de pollo"],
  "aucune-sauce": ["No sauce", "Sin salsa"],
  cesar: ["Caesar", "César"],
  italienne: ["Italian", "Italiana"],
  grecque: ["Greek", "Griega"],
  francaise: ["French", "Francesa"],
  "fromage-mozzarella": ["Mozzarella cheese", "Queso mozzarella"],
  fromage: ["Cheese", "Queso"],
  "sauce-bbq": ["BBQ sauce", "Salsa barbacoa", "Sauce BBQ"],
  "sauce-michigan": ["Michigan sauce", "Salsa Michigan"],
  "sauce-francaise": ["French dressing", "Aderezo francés"],
  "sauce-italienne": ["Italian dressing", "Aderezo italiano"],
  "sauce-grecque": ["Greek dressing", "Aderezo griego"],
  "sauce-cesar": ["Caesar dressing", "Aderezo César"],
  "sauce-piquante": ["Hot sauce", "Salsa picante"],
  "sauce-aigre-douce": ["Sweet and sour sauce", "Salsa agridulce"],
  "sauce-moutarde-miel": ["Honey mustard", "Mostaza con miel"],
  "sauce-ail-et-miel": ["Honey garlic sauce", "Salsa de ajo y miel"],
  "topping-steak": ["Steak", "Bistec"],
  "topping-poulet": ["Chicken", "Pollo"],
  "topping-shawarma": ["Shawarma", "Shawarma"],
  "topping-shish-taouk": ["Shish taouk", "Shish taouk"],
  "topping-gyros": ["Gyros", "Gyros"],
  petite: ["Small", "Pequeña"],
  large: ["Large", "Grande", "Grande"],
  moyenne: ["Medium", "Mediana"],
  grande: ["Large", "Grande"],
  "aucune-garniture": ["No toppings", "Sin ingredientes adicionales"],
  "piment-fort": ["Hot pepper", "Chile picante"],
  oignon: ["Onion", "Cebolla"],
  tomate: ["Tomato", "Tomate"],
  laitue: ["Lettuce", "Lechuga"],
  champignon: ["Mushroom", "Champiñón"],
  "1-souvlaki": ["1 souvlaki", "1 souvlaki"],
  "2-souvlaki": ["2 souvlakis", "2 souvlakis"],
  "assiette-pita": ["Pita plate", "Plato de pita"],
  "assiette-duo": ["Duo plate", "Plato dúo"],
  mayonnaise: ["Mayonnaise", "Mayonesa"],
  "sauce-a-lail": ["Garlic sauce", "Salsa de ajo"],
  "sauce-tzatziki": ["Tzatziki sauce", "Salsa tzatziki"],
};

const sameName = new Set([
  "pepsi",
  "diet-pepsi",
  "orange-crush",
  "7up",
  "coca-cola-coke",
  "root-beer",
  "cream-soda",
  "ginger-ale",
  "crush-cream-soda",
  "crush-orange",
  "coca-cola",
  "diet-coke",
  "pepperoni",
  "gyros",
  "philly-steak",
  "shawarma",
  "shish-taouk",
  "pita",
  "wrap",
  "mini",
  "8",
  "10",
  "12",
  "14",
]);

function translateChoice(choice: ModifierChoice): ModifierChoice {
  const combo = /^(petite-frite|petite-poutine)-/.exec(choice.id);
  const id = choice.id.replace(/^(petite-frite-|petite-poutine-|extra-)/, "");
  const original = combo ? choice.labelFr.split(" + ")[1] : choice.labelFr.replace(/^extra /i, "");
  const labels: Labels | undefined =
    options[id] ?? (original && sameName.has(id) ? [original, original] : undefined);
  if (!labels) return choice;
  let [labelEn, labelEs, labelFr] = labels;
  if (combo) {
    const fries = combo[1] === "petite-frite";
    labelEn = (fries ? "Small fries" : "Small poutine") + " + " + labelEn;
    labelEs = (fries ? "Papas pequeñas" : "Poutine pequeña") + " + " + labelEs;
    labelFr = undefined;
  }
  return { ...choice, labelFr: labelFr ?? choice.labelFr, labelEn, labelEs };
}

function translateGroup(group: ModifierGroup): ModifierGroup {
  // On plates Clover labels both the main sauce and the salad dressing "Sauce incluse".
  const labels = groupNames[group.id === "NNPMNAZH32V40" ? "Choix de sauce salade" : group.labelFr];
  if (!labels) return group;
  const [labelEn, labelEs, labelFr] = labels;
  return {
    ...group,
    labelFr: labelFr ?? group.labelFr,
    labelEn,
    labelEs,
    choices: group.choices.map(translateChoice),
  };
}

export function mythosDish(item: MenuItem): MenuItem {
  return {
    ...item,
    ...dishes[item.id],
    modifierGroups: (item.modifierGroups ?? []).map(translateGroup),
  };
}

export function mythosCategory(category: MenuCategory, firstDish: MenuItem): MenuCategory {
  return {
    ...category,
    ...sections[category.id],
    image: firstDish.image,
    aliasesFr: [],
    aliasesEn: [],
  };
}
