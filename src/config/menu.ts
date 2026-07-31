/**
 * THE single source of truth for the menu and its prices.
 *
 * No component may hardcode a dish or a number. Prices are formatted through
 * `formatPrice` (Intl), never by hand, and the page shows `PRICES_UPDATED_AT`
 * in plain sight: with Argentine inflation, an undated price is a price that
 * starts an argument at the counter.
 *
 * ── Where these numbers come from ────────────────────────────────────────────
 *
 * DEMO VALUES. Anchored to a real, dated reference rather than invented:
 *
 *   Calculadora de Asado — https://servidos.ar/calculadora-asado
 *   Retail prices as of 1 July 2026, median of four AMBA supermarket chains
 *   (Coto, Carrefour, Jumbo, Día):
 *
 *     asado de tira  $22.500/kg     chorizo criollo  $2.200/unidad
 *     vacío          $26.000/kg     morcilla         $1.600/unidad
 *     matambre       $18.500/kg     provoleta 250 g  ≈$6.000
 *     mollejas       $16.000/kg     chinchulines     $9.500/kg
 *
 *   Secondary sanity checks from the same period: a full home asado runs
 *   ≈$22.000–25.000 per person in AMBA (July 2026), and a two-person parrilla
 *   promo with sides was quoted around $42.500.
 *
 * Method — raw portion cost × a markup that differs by family, because the
 * ingredient's share of the plate differs:
 *
 *   beef mains        ×2.2   (meat cost dominates; barrio parrillas run thin here)
 *   sausages/achuras  ×2.6
 *   provoleta         ×1.65  (cheese is expensive; the margin is structurally lower)
 *
 * Families the reference does not cover (milanesas, pastas, ensaladas, postres)
 * are placed by RELATIVE coherence, which the brief explicitly prefers over
 * absolute accuracy: parrilla > milanesas > pastas > ensaladas > postres, with
 * the flan cheap on purpose — it is the house's pride, not its margin.
 *
 * Replacing these with the restaurant's real card means editing this file and
 * bumping PRICES_UPDATED_AT. Nothing else.
 */

/** ISO date of the last price review. Rendered as DD/MM/AAAA by `updatedAtLabel`. */
export const PRICES_UPDATED_AT = "2026-07-29";

/** Kept honest and separate from the date: these are demo figures, not the card. */
export const PRICES_ARE_DEMO = true;

export interface MenuItem {
  name: string;
  description: string;
  /** Argentine pesos, integer. Formatted at render time, never here. */
  price: number;
  /**
   * The house's pride. Exactly one item carries this, and the menu section
   * renders it differently — the flan is a character, not a line in a list.
   */
  houseProud?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  /** One line under the category heading. Appetite first, description second. */
  blurb: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    id: "parrilla",
    name: "De la parrilla",
    blurb: "Todo sale de las brasas, a la vista, como se hizo siempre.",
    items: [
      {
        name: "Asado de tira",
        description:
          "Tira gruesa, dorada por fuera y jugosa adentro, con el hueso que le da el gusto. Sale cuando está, no cuando la apuran.",
        price: 19_800,
      },
      {
        name: "Vacío",
        description:
          "Lento sobre la brasa hasta que se corta con el tenedor. Tierno por dentro, con la tapa crocante arriba.",
        price: 22_900,
      },
      {
        name: "Chorizo criollo",
        description:
          "Criollo, de carnicería del barrio. Se abre y chilla. Pedilo con pan y no hace falta nada más.",
        price: 5_700,
      },
      {
        name: "Morcilla",
        description: "Suave, calentita, para arrancar mientras se hace el resto.",
        price: 4_200,
      },
      {
        name: "Provoleta",
        description:
          "En cazuela de hierro, burbujeando, con orégano y un chorro de aceite de oliva. Llega a la mesa todavía sonando.",
        price: 9_900,
      },
    ],
  },
  {
    id: "milanesas",
    name: "Milanesas",
    blurb: "Finitas, grandes y con papas fritas de verdad, cortadas acá.",
    items: [
      {
        name: "Milanesa común",
        description:
          "Pan rallado bien apretado, dorada de los dos lados, con papas fritas recién sacadas.",
        price: 14_200,
      },
      {
        name: "Milanesa napolitana",
        description:
          "Con jamón, tomate y muzzarella gratinada arriba, que se estira cuando la cortás. Con papas fritas.",
        price: 16_400,
      },
      {
        name: "Milanesa a caballo",
        description:
          "La misma milanesa con dos huevos fritos encima, de yema blanda. Con papas fritas.",
        price: 17_100,
      },
    ],
  },
  {
    id: "pastas",
    name: "Pastas caseras",
    blurb: "Amasadas a la mañana, en la cocina de acá.",
    items: [
      {
        name: "Ravioles de verdura y ricota",
        description:
          "Masa finita, relleno que se siente. Con tuco, crema o manteca y salvia, como los quieras.",
        price: 12_800,
      },
      {
        name: "Tallarines al tuco",
        description:
          "Tuco de olla, de los que tardan toda la mañana. Con queso rallado a mano arriba.",
        price: 11_900,
      },
      {
        name: "Ñoquis con estofado",
        description: "Livianos, hechos con papa. El estofado viene con su carne deshilachada.",
        price: 12_400,
      },
    ],
  },
  {
    id: "ensaladas",
    name: "Ensaladas",
    blurb: "Para compartir en el medio de la mesa, como corresponde.",
    items: [
      {
        name: "Mixta",
        description: "Lechuga, tomate y cebolla. Fría, cortada al momento.",
        price: 6_400,
      },
      {
        name: "Criolla",
        description: "Tomate, cebolla y morrón en cubitos, con aceite y un poco de vinagre.",
        price: 6_900,
      },
      {
        name: "Rusa",
        description: "Papa, zanahoria y arvejas con mayonesa, bien fría. La de siempre.",
        price: 7_300,
      },
    ],
  },
  {
    id: "postres",
    name: "Postres",
    blurb: "Quedate a la sobremesa. Para eso está la mesa larga.",
    items: [
      {
        name: "Flan casero con dulce de leche y crema",
        description:
          "El orgullo de la casa. La misma receta desde el primer día: huevo, leche y caramelo hecho en la olla, con dulce de leche y un copo de crema. Si te vas sin probarlo, volvé.",
        price: 5_400,
        houseProud: true,
      },
      {
        name: "Queso y dulce",
        description: "Queso fresco con dulce de batata o de membrillo. El postre del vigilante.",
        price: 4_900,
      },
      {
        name: "Ensalada de fruta",
        description: "Fruta cortada del día, con jugo de naranja. Liviana después del asado.",
        price: 4_600,
      },
    ],
  },
];

/**
 * The hero teaser strip — dishes only, NEVER with prices.
 *
 * A price inside the hook triggers rational evaluation before appetite arrives.
 * Prices belong in the body, once the visitor is already hungry. These names are
 * checked against the categories above so the strip cannot advertise a dish the
 * kitchen does not list.
 *
 * Five entries, not six: the strip renders these plus one closing card that opens
 * the full menu, which is the card deliberately clipped at the screen edge.
 * Vacío is on the menu but not here — there is no honest reference photograph of
 * that cut available (see media.ts).
 */
export const featuredNames = [
  "Asado de tira",
  "Provoleta",
  "Chorizo criollo",
  "Milanesa napolitana",
  "Flan casero con dulce de leche y crema",
] as const;

export type FeaturedName = (typeof featuredNames)[number];

/** Fails the build if the strip and the menu ever fall out of sync. */
const allItems = menu.flatMap((category) => category.items);
for (const name of featuredNames) {
  if (!allItems.some((item) => item.name === name)) {
    throw new Error(
      `menu.ts: "${name}" is featured in the hero strip but is not on the menu.`,
    );
  }
}

/**
 * Argentine peso formatting. `Intl` owns the thousands separator and the symbol —
 * writing "$19.800" by hand is how a page ends up with mixed separators.
 * No decimals: nothing on this card is priced in cents.
 */
const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => priceFormatter.format(value);

/**
 * Cheapest and dearest thing on the card, as a human string. Derived rather than
 * written down, so it cannot go stale when a price changes.
 */
export const priceSpan = (() => {
  const prices = allItems.map((item) => item.price);
  return `${formatPrice(Math.min(...prices))} a ${formatPrice(Math.max(...prices))}`;
})();

/** DD/MM/AAAA, built from the ISO parts so no timezone can shift the day. */
export const updatedAtLabel = (() => {
  const [year, month, day] = PRICES_UPDATED_AT.split("-");
  return `${day}/${month}/${year}`;
})();
