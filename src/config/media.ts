/**
 * Demo imagery — REFERENCE PHOTOS, NOT THIS RESTAURANT'S FOOD.
 *
 * Not one of these plates came out of Don Nino's kitchen. They exist so the
 * layout can be reviewed with real food photography instead of hatched
 * placeholders. Every one renders with a visible "Imagen de referencia" badge
 * and a credit line.
 *
 * Flip DEMO_MEDIA to false and the whole page falls back to explicit
 * placeholders. That switch is the only thing standing between this build and
 * passing a stranger's asado off as the house's own.
 *
 * HARD RULE for whoever swaps these: `alt` describes the SCENE, and it describes
 * what is ACTUALLY IN THE FRAME. Every alt below was written after opening the
 * file, not after reading its Commons title — three of them were wrong on the
 * first pass, and one photo had to be dropped entirely (see the note on
 * `aboutPhoto`).
 *
 * All files come from Wikimedia Commons; see public/demo/CREDITS.md for sources.
 */
export const DEMO_MEDIA = true;

export interface DemoImage {
  /** Path under public/, or null to force the placeholder. */
  src: string | null;
  /**
   * Menu-sized copy (400px wide) under public/demo/menu/.
   *
   * The menu renders these at 80–112px. Reusing the 1400px originals there would
   * ship roughly 2 MB to download thumbnails, on a page whose audience the brief
   * calls 100% mobile. Components opt in with MediaFrame's `useThumb`.
   */
  thumb?: string;
  /** Describes the SCENE. Must never claim the dish belongs to this restaurant. */
  alt: string;
  /** Author + licence, shown beside the image to satisfy CC BY / CC BY-SA. */
  credit: string;
  /** Shown inside the placeholder when this image is unavailable. */
  label: string;
}

const DEMO_DIR = "/demo";
/** 400px-wide copies used by the menu rows. See `thumb` on DemoImage. */
const MENU_DIR = "/demo/menu";

/** Full-bleed backdrop behind the hero. */
export const heroBackdrop: DemoImage = {
  src: `${DEMO_DIR}/hero-brasas.jpg`,
  alt: "Parrilla a carbón cargada de cortes de carne, chorizos y morcillas, con las brasas encendidas debajo.",
  credit: "Foto: Gdiaz (CC BY-SA 3.0)",
  label: "la parrilla con las brasas prendidas",
};

/**
 * One photo per dish, keyed by the STABLE ID from menu.ts — never by the display
 * name. The owner edits dish names from the spreadsheet, so a name is not an
 * identifier: keying on it meant renaming a dish silently cost it its thumbnail.
 * The ids double as the filenames under public/demo/menu/, so the lookup and the
 * file on disk cannot drift apart.
 *
 * A dish with no entry here degrades to a text-only row rather than disappearing.
 *
 * FOUR DISHES ARE DELIBERATELY ABSENT because Wikimedia Commons has no honest
 * photograph of them, and dressing them up with a picture of something else is
 * precisely the quiet misrepresentation this whole file exists to prevent:
 *
 *   Vacío             — three separate searches, nothing. A mixed-grill shot under
 *                       the word "Vacío" would be a lie the badge cannot fix.
 *   Ensalada criolla  — only an 1898 engraving at 399x631 exists.
 *   Queso y dulce     — nothing.
 *   Ensalada de fruta — nothing.
 *
 * They keep their place and price on the card and render as text-only rows.
 *
 * The first five carry a full-size `src` too because the hero strip shows them
 * large. The other eight exist ONLY at menu size: downloading a 1400px original
 * that nothing ever renders would just ship dead bytes.
 */
export const dishPhotos: Record<string, DemoImage> = {
  "asado": {
    src: `${DEMO_DIR}/asado.jpg`,
    thumb: `${MENU_DIR}/asado.jpg`,
    alt: "Tira de asado cortada en trozos junto a tres chorizos, sobre una tabla de madera.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 4.0)",
    label: "una tira de asado",
  },
  "chorizo": {
    src: `${DEMO_DIR}/chorizo.jpg`,
    thumb: `${MENU_DIR}/chorizo.jpg`,
    alt: "Cinco chorizos dorados, recién sacados del fuego, apoyados en una tabla de madera.",
    credit: "Foto: Horacio Cambeiro (CC BY 3.0)",
    label: "un chorizo criollo",
  },
  "morcilla": {
    src: `${MENU_DIR}/morcilla.jpg`,
    alt: "Chorizos y morcillas sobre la parrilla, con humo saliendo entre las rejas.",
    credit: "Foto: Cesar Pérez (CC BY-SA 4.0)",
    label: "una morcilla a la parrilla",
  },
  "provoleta": {
    src: `${DEMO_DIR}/provoleta.jpg`,
    thumb: `${MENU_DIR}/provoleta.jpg`,
    alt: "Rueda de provoleta cubierta de orégano y ají molido, derritiéndose en una sartén de hierro.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 4.0)",
    label: "una provoleta en cazuela",
  },
  "milanesa-comun": {
    src: `${MENU_DIR}/milanesa-comun.jpg`,
    alt: "Milanesa empanada con papas fritas, servida en un plato sobre un mantel a cuadros.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 3.0)",
    label: "una milanesa con papas fritas",
  },
  "milanesa-napolitana": {
    src: `${DEMO_DIR}/milanesa.jpg`,
    thumb: `${MENU_DIR}/milanesa-napolitana.jpg`,
    alt: "Milanesa napolitana con jamón, queso derretido y salsa de tomate, con una porción de papas fritas al costado.",
    credit: "Foto: deramaenrama (CC BY 2.0)",
    label: "una milanesa napolitana",
  },
  "milanesa-caballo": {
    src: `${MENU_DIR}/milanesa-caballo.jpg`,
    /* The card says two eggs; this photo has one, plus melted cheese. The alt
       describes the photo, not the card. */
    alt: "Milanesa con queso derretido y un huevo frito al costado, acompañada de papas fritas.",
    credit: "Foto: Horacio Cambeiro (CC BY 4.0)",
    label: "una milanesa a caballo",
  },
  "ravioles": {
    src: `${MENU_DIR}/ravioles.jpg`,
    alt: "Ravioles cuadrados con salsa de carne en el centro, en un plato con guarda floreada.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 3.0)",
    label: "unos ravioles con salsa",
  },
  "tallarines": {
    src: `${MENU_DIR}/tallarines.jpg`,
    alt: "Tallarines con salsa de carne y queso rallado por encima.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 4.0)",
    label: "unos tallarines al tuco",
  },
  "noquis": {
    src: `${MENU_DIR}/noquis.jpg`,
    alt: "Ñoquis con salsa de carne y queso rallado, en un plato con guarda floreada.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 4.0)",
    label: "unos ñoquis con estofado",
  },
  "ensalada-mixta": {
    src: `${MENU_DIR}/ensalada-mixta.jpg`,
    alt: "Lechuga, cebolla en aros y gajos de tomate en un plato rayado.",
    credit: "Foto: Juan Emilio Prades Bel (CC BY-SA 4.0)",
    label: "una ensalada mixta",
  },
  "ensalada-rusa": {
    src: `${MENU_DIR}/ensalada-rusa.jpg`,
    alt: "Primer plano de ensalada rusa con papa, zanahoria y arvejas.",
    credit: "Foto: Horacio Cambeiro (CC BY-SA 3.0)",
    label: "una ensalada rusa",
  },
  "flan": {
    src: `${DEMO_DIR}/flan.jpg`,
    thumb: `${MENU_DIR}/flan.jpg`,
    alt: "Porción de flan casero con caramelo y una cucharada de dulce de leche al costado, en un plato blanco.",
    credit: "Foto: Ganímedes (CC BY-SA 4.0)",
    label: "un flan casero con dulce de leche",
  },
};

/**
 * Every distinct credit line used by the dish photos, deduplicated and sorted.
 *
 * The menu renders thumbnails at 80–112px, where the per-image badge and credit
 * strip that MediaFrame normally stamps on are illegible and cover the food. The
 * attribution cannot simply be dropped — it is the condition of the CC BY /
 * CC BY-SA licences — so it moves to a block at the foot of the menu section,
 * which is what "reasonable to the medium" means for a thumbnail grid.
 *
 * Derived, never retyped: adding a dish photo above updates the credits by itself.
 */
export const dishPhotoCredits: string[] = (() => {
  /*
   * Grouped by author, listing every licence that author's photos are under.
   *
   * Flat deduplication produced "Horacio Cambeiro (CC BY 3.0) · Horacio Cambeiro
   * (CC BY 4.0) · Horacio Cambeiro (CC BY-SA 3.0) · Horacio Cambeiro (CC BY-SA
   * 4.0)", which is accurate but unreadable. Collapsing the licences into one
   * entry per author keeps every licence named — dropping any of them would
   * misstate the terms of the photos under it.
   */
  const byAuthor = new Map<string, Set<string>>();

  for (const { credit } of Object.values(dishPhotos)) {
    const match = credit.match(/^Foto:\s*(.+?)\s*\(([^)]+)\)$/);
    if (!match) continue;
    const [, author, licence] = match;
    if (!byAuthor.has(author)) byAuthor.set(author, new Set());
    byAuthor.get(author)!.add(licence);
  }

  return [...byAuthor.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "es"))
    .map(([author, licences]) => {
      const list = [...licences].sort((a, b) => a.localeCompare(b, "es"));
      const joined =
        list.length > 1 ? `${list.slice(0, -1).join(", ")} y ${list.at(-1)}` : list[0];
      return `${author} (${joined})`;
    });
})();

/**
 * Backdrop for the strip's last card — the one deliberately clipped at the screen
 * edge. It is not a dish: it is the grill mid-service, and it doubles as the door
 * into the full menu.
 */
export const stripEndCard: DemoImage = {
  src: `${DEMO_DIR}/parrilla.jpg`,
  alt: "Parrilla larga de ladrillo cargada de chorizos, achuras y costillares, con las brasas al costado.",
  credit: "Foto: Aleposta (CC BY-SA 4.0)",
  label: "la parrilla en plena tarea",
};

/**
 * Photo for the "40 years in the barrio" section: a mixed grill served on a hot
 * cast-iron plate in a dining room, tables set behind it.
 *
 * The first candidate for this slot was discarded after opening it. It showed a
 * hand salting raw meat — with a third-party salt brand's jar filling the centre
 * of the frame. A competitor's packaging has no business on this page, and the
 * "imagen de referencia" badge does not make it acceptable.
 *
 * As with the sibling project's portrait slots: this shows the FOOD and the room,
 * never a recognisable face presented as someone who works here.
 */
export const aboutPhoto: DemoImage = {
  src: `${DEMO_DIR}/salon.jpg`,
  alt: "Parrillada surtida servida en plancha de hierro sobre una mesa, con el salón y las mesas tendidas al fondo.",
  credit: "Foto: Eduardo P (CC BY-SA 3.0)",
  label: "el salón con una parrillada en la mesa",
};
