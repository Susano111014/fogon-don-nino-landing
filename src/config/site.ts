/**
 * Single source of truth for restaurant data and CTA destinations.
 *
 * Nothing here may be duplicated inside a component. The address, the hours and
 * the phone number are the three facts that cost a real person time or money if
 * they are wrong, so they live in exactly one place.
 */

export const restaurant = {
  name: "El Fogón de Don Nino",
  shortName: "Don Nino",
  tagline: "Parrilla de barrio en Mataderos, desde 1985",
  yearsInTheBarrio: 40,
  /* schema.org/Restaurant fields — see RestaurantSchema.astro. */
  servesCuisine: "Parrilla argentina",
  priceRange: "$$",
} as const;

/**
 * Exact street address — SHOWN on the page, unlike the sibling project where it
 * is forbidden. Verified against OpenStreetMap before being written down:
 *
 *   - Nominatim resolves "Avenida Juan Bautista Alberdi 6000" to
 *     lat -34.6531276 / lon -58.5037691, with `suburb: Mataderos`, Comuna 9,
 *     postcode C1440AAX.
 *   - Overpass confirms the cross street at that node is Oliden, and that the
 *     corner is commercially dense (four mapped food businesses within 150 m).
 *   - No parrilla is mapped at this address. The nearby food businesses are
 *     pizza, burger and coffee, at different numbers (5963, 6099). Using a real
 *     parrilla's address would send customers to someone else's door.
 *
 * A candidate that FAILED this check, kept here so nobody retries it: the corner
 * of Avenida Emilio Castro and Lisandro de la Torre reverse-geocodes to Liniers,
 * not Mataderos.
 */
export const address = {
  street: "Av. Juan Bautista Alberdi 6000",
  corner: "esquina Oliden",
  neighbourhood: "Mataderos",
  city: "Ciudad Autónoma de Buenos Aires",
  cityShort: "CABA",
  postalCode: "C1440AAX",
  country: "AR",
  lat: -34.6531276,
  lng: -58.5037691,
} as const;

/** One-line form used in headings and the footer. */
export const addressOneLine = `${address.street} (${address.corner}), ${address.neighbourhood}, ${address.cityShort}`;

/**
 * Legacy Google Maps embed. Works with NO API key and no billing account — the
 * official Maps Embed API is free but demands both, which is overkill for one
 * static pin.
 *
 * Anchored to coordinates rather than to the address string on purpose: a text
 * query is resolved by Google at render time and can land somewhere else, which
 * is exactly the failure nobody notices until a customer drives to the wrong
 * place. Coordinates are deterministic and were verified above.
 */
export const mapEmbedUrl = `https://www.google.com/maps?q=${address.lat},${address.lng}&hl=es&z=17&output=embed`;

/** "Open in Maps" for people who want directions rather than a preview. */
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${address.lat},${address.lng}`;

/**
 * Opening hours as DATA, not prose. Both the visible table and the JSON-LD read
 * this array, so they cannot drift apart — and Monday is absent by construction
 * rather than by someone remembering to omit it.
 *
 * `schemaDay` uses schema.org's English day names; `label` is what the page shows.
 */
export interface DayHours {
  label: string;
  shortLabel: string;
  schemaDay: string;
  /** Empty array means closed. */
  shifts: { opens: string; closes: string }[];
}

const LUNCH = { opens: "12:00", closes: "15:30" } as const;
const DINNER = { opens: "20:00", closes: "00:30" } as const;

export const weekHours: DayHours[] = [
  { label: "Lunes", shortLabel: "Lun", schemaDay: "Monday", shifts: [] },
  { label: "Martes", shortLabel: "Mar", schemaDay: "Tuesday", shifts: [LUNCH, DINNER] },
  { label: "Miércoles", shortLabel: "Mié", schemaDay: "Wednesday", shifts: [LUNCH, DINNER] },
  { label: "Jueves", shortLabel: "Jue", schemaDay: "Thursday", shifts: [LUNCH, DINNER] },
  { label: "Viernes", shortLabel: "Vie", schemaDay: "Friday", shifts: [LUNCH, DINNER] },
  { label: "Sábado", shortLabel: "Sáb", schemaDay: "Saturday", shifts: [LUNCH, DINNER] },
  { label: "Domingo", shortLabel: "Dom", schemaDay: "Sunday", shifts: [LUNCH, DINNER] },
];

export const hoursSummary = {
  days: "Martes a domingo",
  lunch: `Mediodía de ${LUNCH.opens} a ${LUNCH.closes}`,
  dinner: `Noche de ${DINNER.opens} a ${DINNER.closes}`,
  closedDay: "Lunes",
  closedNote: "Los lunes no abrimos. Ni al mediodía ni a la noche.",
} as const;

/**
 * Contact — demo values with hard limits.
 *
 * The rule: a demo may not route a visitor to a stranger's phone or account. So
 * every CTA points at the platform's official site, and the phone number is
 * inert text.
 */

/**
 * Placeholder until a real client exists with a number of their own. While it is
 * null, the WhatsApp CTA opens whatsapp.com instead of a `wa.me/<number>` chat:
 * the button works (it opens a real site) but messages nobody.
 */
export const WHATSAPP_NUMBER: string | null = null;

export const whatsappUrl = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `¡Hola! Quería reservar una mesa en ${restaurant.name}.`,
    )}`
  : "https://www.whatsapp.com/";

/** True while the CTA still points at the platform rather than at a chat. */
export const whatsappIsPlatformLink = WHATSAPP_NUMBER === null;

/**
 * Instagram goes to the official home, not to an invented `@handle`. A made-up
 * handle that turns out to be taken sends traffic and credibility to a stranger's
 * account.
 */
export const instagramUrl = "https://www.instagram.com/";

/**
 * Example phone number, rendered as INERT TEXT — no `tel:` link.
 *
 * Argentina has no ENACOM-reserved block for fictional numbers the way the US
 * reserves 555. Anything that looks real could be someone's actual line, so this
 * one is built on the cinematic 555 convention adapted to an Argentine format,
 * shown with a visible "(número de ejemplo)" label, and deliberately not
 * clickable. Making it a link would invite a call to a stranger.
 */
export const phone = {
  display: "+54 9 11 5555-0100",
  note: "(número de ejemplo)",
} as const;
