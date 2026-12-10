/**
 * Customer knowledge base + FAQ content for /support and /faq.
 *
 * Ground rules:
 * - Every fact traces to project config (business/locations/external-presence)
 *   or is written as a truthful "not confirmed yet" fallback.
 * - Nothing here repeats unverified legacy claims (24/7, exact loyalty rates,
 *   old cancellation windows, old phone numbers) as current fact.
 * - This file only describes content. It never calls a backend or AI model.
 */

import { marketplaceSupport } from "@/config/external-presence";
import { comingSoonLocations, pastLocations, restaurantLocations } from "@/config/locations";

export type FaqCategory =
  | "ordering"
  | "delivery"
  | "pickup"
  | "payment"
  | "allergens"
  | "locations"
  | "account"
  | "gift-cards"
  | "franchise"
  | "careers"
  | "privacy";

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  questionEn: string;
  questionFr: string;
  questionEs: string;
  answerEn: string;
  answerFr: string;
  answerEs: string;
  tags: string[];
  /** Optional cross-link CTA shown under the answer (e.g. open provider support). */
  ctaEn?: string;
  ctaFr?: string;
  ctaEs?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
}

export const faqCategories: {
  id: FaqCategory;
  labelEn: string;
  labelFr: string;
  labelEs: string;
}[] = [
  { id: "ordering", labelEn: "Ordering", labelFr: "Commander", labelEs: "Pedidos" },
  { id: "delivery", labelEn: "Delivery", labelFr: "Livraison", labelEs: "Entrega" },
  { id: "pickup", labelEn: "Pickup", labelFr: "Cueillette", labelEs: "Recogida" },
  { id: "payment", labelEn: "Payment", labelFr: "Paiement", labelEs: "Pago" },
  {
    id: "allergens",
    labelEn: "Allergens & nutrition",
    labelFr: "Allergènes et nutrition",
    labelEs: "Alérgenos y nutrición",
  },
  { id: "locations", labelEn: "Locations", labelFr: "Emplacements", labelEs: "Locales" },
  {
    id: "account",
    labelEn: "Account & rewards",
    labelFr: "Compte et récompenses",
    labelEs: "Cuenta y recompensas",
  },
  {
    id: "gift-cards",
    labelEn: "Gift cards",
    labelFr: "Cartes-cadeaux",
    labelEs: "Tarjetas de regalo",
  },
  { id: "franchise", labelEn: "Franchise", labelFr: "Franchise", labelEs: "Franquicia" },
  { id: "careers", labelEn: "Careers", labelFr: "Carrières", labelEs: "Empleo" },
  { id: "privacy", labelEn: "Privacy", labelFr: "Confidentialité", labelEs: "Privacidad" },
];

const { uber_eats: uberEats, doordash: doorDash, skip } = marketplaceSupport;

const comingSoonNames = comingSoonLocations.map((l) => l.neighborhood).join(", ");

export const faqEntries: FaqEntry[] = [
  // Ordering
  {
    id: "how-to-order",
    category: "ordering",
    questionEn: "How do I order from Mythos & Go?",
    questionFr: "Comment commander chez Mythos & Go?",
    answerEn:
      "Browse the NDG menu. For Saint-Léonard, call or check the Uber Eats listing. Confirm availability before ordering.",
    answerFr:
      "Consultez le menu de NDG. Pour Saint-Léonard, appelez ou consultez la fiche Uber Eats. Vérifiez la disponibilité avant de commander.",
    questionEs: "¿Cómo puedo pedir en Mythos & Go?",
    answerEs:
      "Consulte el menú de NDG. Para Saint-Léonard, llame o consulte la ficha de Uber Eats. Confirme la disponibilidad antes de pedir.",
    tags: ["order", "how to order", "start order"],
  },
  {
    id: "guest-order",
    category: "ordering",
    questionEn: "Can I order as a guest?",
    questionFr: "Puis-je commander comme invité?",
    answerEn: "You can browse the menu and call without an account.",
    answerFr: "Vous pouvez consulter le menu et appeler sans compte.",
    questionEs: "¿Necesito una cuenta?",
    answerEs: "Puede ver el menú y llamar al restaurante sin una cuenta.",
    tags: ["guest", "account required"],
  },
  {
    id: "change-location",
    category: "ordering",
    questionEn: "How do I change my location?",
    questionFr: "Comment changer d'emplacement?",
    answerEn:
      "Use the location selector in the header or on the order page to pick the Mythos & Go kitchen you want to order from. Only open locations can take an order.",
    answerFr:
      "Utilisez le sélecteur d'emplacement dans l'en-tête ou sur la page de commande pour choisir la cuisine Mythos & Go voulue. Seuls les emplacements ouverts peuvent traiter une commande.",
    questionEs: "¿Cómo cambio de local?",
    answerEs: "Elija el local en el encabezado. El menú de este sitio corresponde a NDG.",
    tags: ["location", "switch store", "change store"],
  },
  {
    id: "which-apps",
    category: "delivery",
    questionEn: "Which delivery apps can I use?",
    questionFr: "Quelles applications de livraison puis-je utiliser?",
    answerEn: "Check Uber Eats for Saint-Léonard. For NDG, call the restaurant.",
    answerFr: "Consultez Uber Eats pour Saint-Léonard. Pour NDG, appelez le restaurant.",
    questionEs: "¿Qué aplicaciones de entrega puedo usar?",
    answerEs: "Consulte la ficha de Saint-Léonard en Uber Eats. Para NDG, llame al restaurante.",
    tags: ["uber eats", "doordash", "skip", "delivery app", "third party"],
  },
  {
    id: "third-party-uber",
    category: "delivery",
    questionEn: "How do I get help with an Uber Eats order?",
    questionFr: "Comment obtenir de l'aide pour une commande Uber Eats?",
    answerEn:
      "If you placed your order on Uber Eats, Uber Eats owns that order — including refunds, courier issues and order status. Open Uber Eats support from your Uber Eats order history for the fastest help.",
    answerFr:
      "Si votre commande a été passée sur Uber Eats, c'est Uber Eats qui gère cette commande — remboursements, problèmes de livreur et statut inclus. Ouvrez le support Uber Eats depuis l'historique de vos commandes pour une aide rapide.",
    questionEs: "¿Cómo recibo ayuda con un pedido de Uber Eats?",
    answerEs:
      "Abra su pedido en Uber Eats y seleccione Ayuda para consultar el estado o solicitar un reembolso.",
    tags: ["uber eats support", "uber refund", "where is my order", "uber"],
  },
  {
    id: "third-party-doordash",
    category: "delivery",
    questionEn: "How do I get help with a DoorDash order?",
    questionFr: "Comment obtenir de l'aide pour une commande DoorDash?",
    answerEn:
      "Orders placed on DoorDash are handled by DoorDash, including refunds and delivery issues. Open DoorDash support from your DoorDash order history.",
    answerFr:
      "Les commandes passées sur DoorDash sont gérées par DoorDash, y compris les remboursements et les problèmes de livraison. Ouvrez le support DoorDash depuis votre historique de commandes.",
    questionEs: "¿Cómo recibo ayuda con un pedido de DoorDash?",
    answerEs:
      "Abra su pedido en DoorDash y seleccione Ayuda para consultas sobre la entrega o reembolsos.",
    tags: ["doordash support", "doordash refund", "where is my order", "doordash"],
  },
  {
    id: "third-party-skip",
    category: "delivery",
    questionEn: "How do I get help with a Skip order?",
    questionFr: "Comment obtenir de l'aide pour une commande Skip?",
    answerEn:
      "Orders placed on SkipTheDishes are handled by Skip, including refunds and delivery issues. Open Skip support from your Skip order history.",
    answerFr:
      "Les commandes passées sur SkipTheDishes sont gérées par Skip, y compris les remboursements et les problèmes de livraison. Ouvrez le support Skip depuis votre historique de commandes.",
    questionEs: "¿Cómo recibo ayuda con un pedido de Skip?",
    answerEs:
      "Abra su pedido en Skip y seleccione Ayuda para consultas sobre la entrega o reembolsos.",
    tags: ["skip support", "skip refund", "where is my order", "skipthedishes"],
  },
  {
    id: "direct-order-support",
    category: "ordering",
    questionEn: "Who do I contact about a Mythos & Go Direct order?",
    questionFr: "Qui contacter pour une commande Mythos & Go Direct?",
    answerEn: "Call the restaurant with your order number.",
    answerFr: "Appelez le restaurant avec votre numéro de commande.",
    questionEs: "¿A quién llamo por un pedido directo?",
    answerEs: "Llame al restaurante con su número de pedido.",
    tags: ["ppp direct", "direct order", "my order"],
  },
  {
    id: "pickup-how",
    category: "pickup",
    questionEn: "How does pickup work?",
    questionFr: "Comment fonctionne la cueillette?",
    answerEn: "Confirm the pickup time and address with the restaurant. Bring your order number.",
    answerFr:
      "Confirmez l’heure et l’adresse de cueillette avec le restaurant. Ayez votre numéro de commande sous la main.",
    questionEs: "¿Cómo recojo mi pedido?",
    answerEs: "Confirme la hora y la dirección con el restaurante. Lleve su número de pedido.",
    tags: ["pickup", "takeout", "counter"],
  },
  {
    id: "delivery-how",
    category: "delivery",
    questionEn: "Do you deliver?",
    questionFr: "Livrez-vous?",
    answerEn:
      "This site does not offer direct delivery. Call to ask about options or check the app for coverage and fees.",
    answerFr:
      "Ce site ne propose pas de livraison directe. Appelez pour connaître les options ou vérifiez la zone et les frais dans l’application.",
    questionEs: "¿Hay entrega a domicilio?",
    answerEs:
      "Este sitio no ofrece entrega directa. Llame para consultar las opciones o verifique la cobertura y las tarifas en la aplicación.",
    tags: ["delivery", "delivery zone", "delivery radius"],
  },
  {
    id: "payment-methods",
    category: "payment",
    questionEn: "What payment methods do you accept?",
    questionFr: "Quels modes de paiement acceptez-vous?",
    answerEn:
      "Accepted payment methods are shown at checkout and can vary by location and ordering channel. If you order through a delivery app, that app's payment options apply.",
    answerFr:
      "Les modes de paiement acceptés sont indiqués au moment du paiement et peuvent varier selon l'emplacement et le mode de commande. Si vous commandez via une application de livraison, ce sont ses options de paiement qui s'appliquent.",
    questionEs: "¿Qué métodos de pago aceptan?",
    answerEs:
      "Consulte los métodos de pago con el restaurante o en la aplicación donde hizo el pedido.",
    tags: ["payment", "credit card", "pay"],
  },
  {
    id: "allergens-info",
    category: "allergens",
    questionEn: "Do you have allergen or nutrition information?",
    questionFr: "Avez-vous de l'information sur les allergènes ou la valeur nutritive?",
    answerEn:
      "Detailed allergen and nutrition information is not published on the menu yet. If you have a food allergy or dietary restriction, please call the restaurant location directly before ordering.",
    answerFr:
      "L'information détaillée sur les allergènes et la valeur nutritive n'est pas encore publiée sur le menu. En cas d'allergie alimentaire ou de restriction, veuillez appeler l'emplacement directement avant de commander.",
    questionEs: "¿Hay información sobre alérgenos o nutrición?",
    answerEs:
      "El menú no detalla los alérgenos ni la información nutricional. Si tiene alergias o restricciones, llame antes de pedir.",
    tags: ["allergy", "allergen", "nutrition", "gluten", "dietary"],
  },
  {
    id: "locations-list",
    category: "locations",
    questionEn: "Where are Mythos & Go locations?",
    questionFr: "Où se trouvent les emplacements Mythos & Go?",
    answerEn: `Open Mythos & Go kitchens today are in ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" and ")}. See the Locations section for addresses, phone numbers and directions.`,
    answerFr: `Les cuisines Mythos & Go ouvertes aujourd'hui sont à ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" et ")}. Consultez la section Emplacements pour les adresses, numéros et itinéraires.`,
    questionEs: "¿Dónde están los locales de Mythos & Go?",
    answerEs:
      "Consulte las direcciones y los horarios de Notre-Dame-de-Grâce y Saint-Léonard en la página de locales.",
    tags: ["locations", "where", "address"],
  },
  {
    id: "coming-soon",
    category: "locations",
    questionEn: "Which locations are coming soon?",
    questionFr: "Quels emplacements ouvriront bientôt?",
    answerEn: comingSoonNames
      ? `Planned locations: ${comingSoonNames}.`
      : "We have no new location to announce.",
    answerFr: comingSoonNames
      ? `Emplacements prévus : ${comingSoonNames}.`
      : "Nous n’avons pas de nouvel emplacement à annoncer.",
    questionEs: "¿Habrá nuevos locales?",
    answerEs: "No hay nuevas aperturas anunciadas.",
    tags: ["coming soon", "new location", "opening"],
  },
  {
    id: "account-why",
    category: "account",
    questionEn: "Can I create an account?",
    questionFr: "Puis-je créer un compte?",
    answerEn:
      "Registration is unavailable on this site. For orders placed through an app, check the history in that app.",
    answerFr:
      "L’inscription est indisponible sur ce site. Pour une commande passée dans une application, consultez l’historique de cette application.",
    questionEs: "¿Puedo crear una cuenta?",
    answerEs:
      "El registro en este sitio no está disponible. Para los pedidos hechos en una aplicación, consulte su historial en ella.",
    tags: ["account", "sign up", "why account"],
  },
  {
    id: "rewards-guest",
    category: "account",
    questionEn: "Can I earn rewards as a guest?",
    questionFr: "Puis-je accumuler des récompenses en tant qu'invité?",
    answerEn: "This site does not award points. Ask the restaurant about available offers.",
    answerFr:
      "Ce site n’accorde pas de points. Consultez le restaurant pour connaître les offres disponibles.",
    questionEs: "¿Puedo acumular puntos como invitado?",
    answerEs: "Este sitio no otorga puntos. Consulte con el restaurante las ofertas disponibles.",
    tags: ["rewards", "loyalty", "points", "guest"],
  },
  {
    id: "gift-cards-how",
    category: "gift-cards",
    questionEn: "How do gift cards work?",
    questionFr: "Comment fonctionnent les cartes-cadeaux?",
    answerEn:
      "This site does not issue gift cards. Call the restaurant for availability and terms.",
    answerFr:
      "Ce site n’émet pas de cartes-cadeaux. Appelez le restaurant pour connaître les disponibilités et les conditions.",
    questionEs: "¿Cómo funcionan las tarjetas de regalo?",
    answerEs:
      "Este sitio no emite tarjetas. Llame al restaurante para consultar la disponibilidad y las condiciones.",
    tags: ["gift card", "gift certificate"],
  },
  {
    id: "franchise-info",
    category: "franchise",
    questionEn: "How do I ask about a Mythos & Go franchise?",
    questionFr: "Comment me renseigner sur une franchise Mythos & Go?",
    answerEn: "Call the restaurant and mention the area you have in mind.",
    answerFr: "Appelez le restaurant et indiquez le quartier qui vous intéresse.",
    questionEs: "¿Cómo solicito información sobre franquicias?",
    answerEs: "Llame al restaurante e indique la zona que le interesa.",
    tags: ["franchise", "own a ppp", "franchising"],
  },
  {
    id: "careers-apply",
    category: "careers",
    questionEn: "How do I apply for a job at Mythos & Go?",
    questionFr: "Comment postuler pour un emploi chez Mythos & Go?",
    answerEn:
      "Use the careers contact option to reach out about kitchen, counter or delivery roles. Mention the location you'd like to work at.",
    answerFr:
      "Utilisez l'option de contact carrières pour vous informer sur les postes en cuisine, au comptoir ou en livraison. Mentionnez l'emplacement souhaité.",
    questionEs: "¿Cómo solicito empleo?",
    answerEs: "Llame e indique el puesto y el local que le interesan.",
    tags: ["careers", "job", "apply", "hiring"],
  },
  {
    id: "privacy-data",
    category: "privacy",
    questionEn: "How is my information used?",
    questionFr: "Comment mes renseignements sont-ils utilisés?",
    answerEn: "Read the privacy policy or call the restaurant about your personal information.",
    answerFr:
      "Consultez la politique de confidentialité ou appelez le restaurant au sujet de vos renseignements personnels.",
    questionEs: "¿Cómo se usan mis datos?",
    answerEs:
      "Consulte la política de privacidad o llame al restaurante para preguntar por sus datos.",
    tags: ["privacy", "data", "personal information"],
  },
  {
    id: "phone-not-published",
    category: "locations",
    questionEn: "A location's phone number isn't showing — why?",
    questionFr: "Le numéro de téléphone d'un emplacement ne s'affiche pas — pourquoi?",
    answerEn:
      "Some newer or upcoming locations don't have a published phone number yet. Once confirmed by the restaurant, it will appear on that location's page.",
    answerFr:
      "Certains emplacements récents ou à venir n'ont pas encore de numéro publié. Une fois confirmé par le restaurant, il apparaîtra sur la page de cet emplacement.",
    questionEs: "¿Por qué no veo el teléfono de un local?",
    answerEs: "La página de contacto indica los teléfonos de los dos locales.",
    tags: ["phone", "not published", "no number"],
  },
  {
    id: "track-ppp-order",
    category: "ordering",
    questionEn: "How do I track my Mythos & Go order?",
    questionFr: "Comment suivre ma commande Mythos & Go?",
    answerEn:
      "For an order placed directly on this site (Mythos & Go Direct), use the Track Order page and choose Mythos & Go Direct. For a phone order, choose Phone order on the same page. Orders placed on Uber Eats, DoorDash or SkipTheDishes are tracked inside that app, not on this site.",
    answerFr:
      "Pour une commande passée directement sur ce site (Mythos & Go Direct), utilisez la page Suivi de commande et choisissez Mythos & Go Direct. Pour une commande par téléphone, choisissez Commande téléphonique sur la même page. Les commandes passées sur Uber Eats, DoorDash ou SkipTheDishes se suivent dans cette application, pas sur ce site.",
    questionEs: "¿Cómo sigo mi pedido?",
    answerEs:
      "En Seguimiento, seleccione cómo hizo el pedido. Si usó una aplicación de entrega, consulte el estado en ella.",
    tags: ["track", "tracking", "where is my order", "status"],
    ctaEs: "Seguir mi pedido",
    ctaEn: "Track my order",
    ctaFr: "Suivre ma commande",
    ctaHref: "/track",
  },
  {
    id: "phone-order-how",
    category: "ordering",
    questionEn: "How do I order by phone?",
    questionFr: "Comment commander par téléphone?",
    answerEn:
      "Call the Mythos & Go location you'd like to order from and place your order with the team. Phone numbers are listed on each location's page — some newer locations don't have a published number yet.",
    answerFr:
      "Appelez l'emplacement Mythos & Go où vous souhaitez commander et passez votre commande avec l'équipe. Les numéros sont indiqués sur la page de chaque emplacement — certains nouveaux emplacements n'ont pas encore de numéro publié.",
    questionEs: "¿Cómo hago un pedido por teléfono?",
    answerEs: "Llame al restaurante e indique el local, los platos y los tamaños que desea.",
    tags: ["phone order", "call to order", "order by phone"],
    ctaEs: "Buscar teléfono",
    ctaEn: "Find a location's number",
    ctaFr: "Trouver le numéro d'un emplacement",
    ctaHref: "/contact",
  },
  {
    id: "callback-request",
    category: "ordering",
    questionEn: "Can I request a callback?",
    questionFr: "Puis-je demander un rappel?",
    answerEn: "Call the restaurant during opening hours. The Contact page lists both kitchens.",
    answerFr:
      "Appelez le restaurant pendant les heures d’ouverture. Les coordonnées des deux cuisines figurent sur la page Contact.",
    questionEs: "¿Puedo solicitar una llamada?",
    answerEs:
      "Llame al restaurante durante el horario de apertura. En Contacto encontrará los datos de los dos locales.",
    tags: ["callback", "call me back", "request a call"],
    ctaEs: "Ver contacto",
    ctaEn: "Go to Contact",
    ctaFr: "Aller à Contact",
    ctaHref: "/contact",
  },
  {
    id: "marketplace-vs-direct",
    category: "ordering",
    questionEn:
      "What's the difference between Mythos & Go Direct and ordering through a delivery app?",
    questionFr:
      "Quelle est la différence entre Mythos & Go Direct et une application de livraison?",
    answerEn:
      "Mythos & Go Direct means you're ordering straight from this website or by phone — Mythos & Go handles the whole order. Uber Eats, DoorDash and SkipTheDishes are separate marketplaces: they own the order, the courier and the refund process for anything placed through them.",
    answerFr:
      "Mythos & Go Direct signifie que vous commandez directement sur ce site ou par téléphone — Mythos & Go gère toute la commande. Uber Eats, DoorDash et SkipTheDishes sont des plateformes distinctes : elles gèrent la commande, le livreur et le remboursement pour tout ce qui y est commandé.",
    questionEs: "¿Qué diferencia hay entre un pedido directo y uno en una aplicación?",
    answerEs:
      "Para un pedido directo, llame al restaurante. Para un pedido hecho en una aplicación, solicite ayuda en esa aplicación.",
    tags: ["marketplace", "ppp direct", "difference", "third party"],
  },
  {
    id: "refund-ppp-direct",
    category: "payment",
    questionEn: "How do I get a refund for a Mythos & Go Direct order?",
    questionFr: "Comment obtenir un remboursement pour une commande Mythos & Go Direct?",
    answerEn:
      "Call the location you ordered from with your order details. For a marketplace order (Uber Eats, DoorDash, Skip), the refund must be requested in that app — Mythos & Go cannot issue a refund on an order it doesn't control.",
    answerFr:
      "Appelez l'emplacement où vous avez commandé avec les détails de votre commande. Pour une commande sur une plateforme (Uber Eats, DoorDash, Skip), le remboursement doit être demandé dans cette application — Mythos & Go ne peut pas rembourser une commande qu'il ne contrôle pas.",
    questionEs: "¿Cómo solicito un reembolso por un pedido directo?",
    answerEs:
      "Llame al restaurante con los detalles del pedido. Si usó una aplicación, solicite el reembolso en ella.",
    tags: ["refund", "money back", "payment issue"],
  },
];

export const uberEatsHelpUrl = uberEats.supportUrl;
export const doorDashHelpUrl = doorDash.supportUrl;
export const skipHelpUrl = skip.supportUrl;

export function faqByCategory(category: FaqCategory) {
  return faqEntries.filter((f) => f.category === category);
}

export { comingSoonLocations, pastLocations };
