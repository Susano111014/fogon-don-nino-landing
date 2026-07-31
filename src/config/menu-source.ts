/**
 * Reads the menu from the owner's Google Sheet at BUILD TIME.
 *
 * The point of this file: the owner updates prices from a spreadsheet on their
 * phone and presses "Publicar precios en la web", which rings a Vercel deploy
 * hook. The build that hook starts is what runs this code. Vercel never watches
 * the sheet — nothing here is live, it is baked into the HTML at build time.
 *
 * ── Why validation is content-based, not address-based ───────────────────────
 *
 * Neither read path can reliably address a named tab:
 *
 *   - gviz IGNORES an unknown `sheet=` name and returns the FIRST tab, with
 *     HTTP 200. Verified: `sheet=NoExisteEstaHoja` returned the same 2509 bytes
 *     as `sheet=Carta`. So the name is a hint, never a guarantee.
 *   - opensheet rejects the name outright (`400 Unable to parse range: Carta`)
 *     and only accepts the index.
 *
 * Both therefore read whatever tab happens to be first. The header row is the
 * real contract: if row one is not exactly EXPECTED_HEADER, the data is refused.
 * That catches "someone added a tab in front of Carta", which no amount of
 * addressing would have caught.
 *
 * ── The chain ────────────────────────────────────────────────────────────────
 *
 *   1. gviz CSV      the sheet itself, no API key, live data
 *   2. opensheet     third-party proxy, by INDEX — covers gviz disappearing
 *   3. menu.ts       the committed prices, and the build says so loudly
 *
 * Step 3 exists because of a hard requirement in CLAUDE.md: if the sheet breaks,
 * the build must fail loudly or fall back to the last known prices, and must
 * NEVER render an empty card or prices at zero.
 */
import {
  menu as committedMenu,
  PRICES_UPDATED_AT as COMMITTED_DATE,
  assertMenuIsCoherent,
  formatPrice as format,
  type MenuCategory,
  type MenuItem,
} from "./menu";

/**
 * Public by design. The sheet is readable by anyone with the link and holds only
 * the card, whose prices are public anyway — so this id being in a public repo
 * leaks nothing. The corollary is a hard rule: NOTHING ELSE goes in that
 * spreadsheet. No supplier phone numbers, no costs, no staff data.
 */
const SHEET_ID = "1lOetBhZe0hSqQV1TyyLEvBlvX_egbAAtxalM-KvsxBc";
const SHEET_NAME = "Carta";

/** Without this a sheet that never answers hangs the build instead of falling through. */
const TIMEOUT_MS = 8_000;

/**
 * The columns that must open row one, in this order. This is the contract that
 * identifies the right tab — a different sheet will not have these five names.
 *
 * `orgullo` is deliberately NOT here: it is a flag, and opensheet DROPS keys
 * whose cell is empty, so requiring it rejected a perfectly good read. Both paths
 * therefore share one rule: these five, in order, plus an optional `orgullo`.
 */
const REQUIRED_HEADER = ["id", "categoria", "plato", "precio", "descripcion"];

/** The full shape, used to normalise opensheet's JSON back into rows. */
const FULL_HEADER = [...REQUIRED_HEADER, "orgullo"];

/**
 * A sheet emptied by accident must not be able to wipe the card. Anything below
 * this many rows is treated as damage, not as an edit.
 */
const MIN_ROWS = 5;

export type MenuOrigin = "sheet" | "committed";

export interface ResolvedMenu {
  categories: MenuCategory[];
  origin: MenuOrigin;
  /** ISO date the prices can honestly claim. See the note where it is set. */
  updatedAt: string;
  /** How the menu was obtained, for the build log. */
  note: string;
}

/* ────────────────────────────────────────────────────────────── CSV parsing ── */

/**
 * Minimal RFC 4180 reader: quoted fields, embedded commas, and `""` escapes.
 *
 * `split(",")` is not an option — 90 of the fields in this sheet contain a comma
 * inside a description, and every one of them would shift the columns.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

/* ─────────────────────────────────────────────────────────────── validation ── */

export class SourceRejected extends Error {}

/**
 * Turns rows into categories, or throws.
 *
 * Every rule here rejects the WHOLE source rather than skipping a bad row. A
 * partially applied price list is worse than an old one: the card would look
 * fine and be wrong, and nobody would know which half to trust.
 */
export function buildMenu(rows: string[][]): MenuCategory[] {
  if (rows.length < MIN_ROWS) {
    throw new SourceRejected(
      `la planilla trajo ${rows.length} filas, menos del mínimo de ${MIN_ROWS}`,
    );
  }

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const headerMatches =
    header.length >= REQUIRED_HEADER.length &&
    REQUIRED_HEADER.every((name, i) => header[i] === name);

  if (!headerMatches) {
    throw new SourceRejected(
      `la cabecera no coincide. Esperaba que empiece con "${REQUIRED_HEADER.join(", ")}" ` +
        `y llegó "${header.join(", ")}". ¿Se agregó una pestaña antes de ${SHEET_NAME}?`,
    );
  }

  /* Category order and display copy stay in code: they change once in a decade,
     and putting them in the sheet is extra surface for the owner to break. */
  const categories: MenuCategory[] = committedMenu.map((category) => ({
    ...category,
    items: [] as MenuItem[],
  }));
  const byId = new Map(categories.map((c) => [c.id, c]));
  const seenIds = new Set<string>();

  for (const [index, raw] of rows.slice(1).entries()) {
    const line = index + 2; // 1-based, and row 1 is the header
    const [id, categoria, plato, precio, descripcion, orgullo] = raw.map((c) => c.trim());

    if (!id) throw new SourceRejected(`fila ${line}: falta el id`);
    if (seenIds.has(id)) throw new SourceRejected(`fila ${line}: id repetido "${id}"`);
    seenIds.add(id);

    const category = byId.get(categoria);
    if (!category) {
      throw new SourceRejected(
        `fila ${line}: la categoría "${categoria}" no existe. ` +
          `Las válidas son: ${[...byId.keys()].join(", ")}`,
      );
    }

    if (!plato) throw new SourceRejected(`fila ${line} ("${id}"): falta el nombre del plato`);
    if (!descripcion) throw new SourceRejected(`fila ${line} ("${id}"): falta la descripción`);

    /*
     * Strictly digits. "19.800" is NOT repaired into 19800: in Argentina that is
     * a thousands separator, but as a decimal it reads 19.8, and guessing wrong
     * about money is exactly the mistake this whole file exists to avoid. The
     * owner gets told to write the number plainly.
     */
    if (!/^\d+$/.test(precio)) {
      throw new SourceRejected(
        `fila ${line} ("${id}"): el precio "${precio}" no es un número entero. ` +
          `Escribilo sin puntos ni signos: 19800, no $19.800`,
      );
    }

    category.items.push({
      id,
      name: plato,
      description: descripcion,
      price: Number(precio),
      ...(/^(si|sí|x|true|1)$/i.test(orgullo ?? "") ? { houseProud: true } : {}),
    });
  }

  const empty = categories.filter((c) => c.items.length === 0);
  if (empty.length) {
    throw new SourceRejected(
      `estas categorías quedaron sin platos: ${empty.map((c) => c.name).join(", ")}`,
    );
  }

  /* The same guards the committed menu passes: unique ids, and every hero
     favourite still on the card. */
  assertMenuIsCoherent(categories);

  return categories;
}

/* ──────────────────────────────────────────────────────────────── fetching ── */

async function fetchText(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new SourceRejected(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/** gviz CSV — the sheet itself, no key, live data. */
async function fromGviz(): Promise<MenuCategory[]> {
  const url =
    `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq` +
    `?tqx=out:csv&sheet=${encodeURIComponent(SHEET_NAME)}`;
  return buildMenu(parseCsv(await fetchText(url)));
}

/**
 * opensheet — covers the one failure gviz cannot: Google retiring that
 * undocumented endpoint. Addressed by INDEX because the name returns 400.
 *
 * It answers JSON keyed by the header row, so it is flattened back into rows to
 * go through exactly the same validation. One gate, not two.
 */
async function fromOpensheet(): Promise<MenuCategory[]> {
  const url = `https://opensheet.elk.sh/${SHEET_ID}/1`;
  const parsed: unknown = JSON.parse(await fetchText(url));
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new SourceRejected("opensheet no devolvió filas");
  }

  const records = parsed as Record<string, string>[];

  /*
   * Mapped BY COLUMN NAME, never by position.
   *
   * opensheet omits a key entirely when its cell is empty, so the first record
   * of this very sheet comes back with five keys instead of six (no `orgullo`).
   * Deriving the header from `Object.keys(records[0])` therefore reported a
   * five-column sheet and the whole source was rejected — the fallback looked
   * broken while the proxy was answering perfectly.
   */
  const present = new Set(
    records.flatMap((r) => Object.keys(r)).map((k) => k.trim().toLowerCase()),
  );
  const missing = REQUIRED_HEADER.filter((column) => !present.has(column));
  if (missing.length) {
    throw new SourceRejected(`faltan columnas: ${missing.join(", ")}`);
  }

  const rows = [
    FULL_HEADER,
    ...records.map((record) => {
      const lower = new Map(
        Object.entries(record).map(([k, v]) => [k.trim().toLowerCase(), String(v ?? "")]),
      );
      return FULL_HEADER.map((column) => lower.get(column) ?? "");
    }),
  ];

  return buildMenu(rows);
}

/* ───────────────────────────────────────────────────────────────── resolve ── */

/**
 * Skipped in `astro dev` unless explicitly asked for. Hitting Google on every
 * dev-server restart is slow, noisy, and pointless while working on layout.
 * Set READ_MENU_FROM_SHEET=1 to exercise the real path locally.
 */
const shouldReadSheet =
  import.meta.env?.PROD || process.env.READ_MENU_FROM_SHEET === "1";

async function resolveMenu(): Promise<ResolvedMenu> {
  if (!shouldReadSheet) {
    return {
      categories: committedMenu,
      origin: "committed",
      updatedAt: COMMITTED_DATE,
      note: "dev: se usaron los precios del código (READ_MENU_FROM_SHEET=1 para leer la planilla)",
    };
  }

  const attempts: { label: string; run: () => Promise<MenuCategory[]> }[] = [
    { label: "Google Sheets (gviz)", run: fromGviz },
    { label: "opensheet", run: fromOpensheet },
  ];

  const failures: string[] = [];

  for (const attempt of attempts) {
    try {
      const categories = await attempt.run();
      return {
        categories,
        origin: "sheet",
        /*
         * The build date, and only when the sheet was actually read. This line is
         * shown to customers as "Precios actualizados al …", so it has to describe
         * where the numbers came from, not when the page happened to compile.
         */
        updatedAt: new Date().toISOString().slice(0, 10),
        note: `precios leídos de ${attempt.label}`,
      };
    } catch (error) {
      failures.push(`${attempt.label}: ${(error as Error).message}`);
    }
  }

  /*
   * Loud on purpose. A silent fallback to committed prices is how a restaurant
   * ends up showing last year's card for months with nobody noticing — and the
   * owner would have pressed "Publicar" and seen a green build.
   */
  console.warn(
    "\n" +
      "  ┌───────────────────────────────────────────────────────────────┐\n" +
      "  │  NO SE PUDO LEER LA PLANILLA DE PRECIOS                       │\n" +
      "  └───────────────────────────────────────────────────────────────┘\n" +
      failures.map((f) => `    · ${f}\n`).join("") +
      `\n  La carta sale con los precios commiteados en menu.ts, del ${COMMITTED_DATE}.\n` +
      "  La página va a mostrar ESA fecha, no la de hoy: no se finge frescura.\n" +
      "  Revisá que la planilla siga siendo pública y que 'Carta' sea la primera pestaña.\n",
  );

  return {
    categories: committedMenu,
    origin: "committed",
    /* Deliberately NOT today's date. The page would otherwise tell customers the
       prices were reviewed today when they were not. */
    updatedAt: COMMITTED_DATE,
    note: "no se pudo leer la planilla; se usaron los precios del código",
  };
}

/*
 * Top-level await, resolved once at build time. Verified that Astro/Vite handles
 * this: importers receive plain data and never touch a promise.
 */
export const resolvedMenu: ResolvedMenu = await resolveMenu();

if (resolvedMenu.origin === "sheet") {
  console.log(`  [carta] ${resolvedMenu.note} (${resolvedMenu.updatedAt})`);
}

/* ──────────────────────────────────────────────────── the public interface ── */

/*
 * Components import EVERYTHING about the card from this module, not from
 * menu.ts. menu.ts holds the committed fallback and the pure helpers; importing
 * `menu` from there would quietly render the fallback even when the sheet was
 * read fine. One import point removes the chance of picking the wrong one.
 */

/** The card actually being rendered: the sheet's, or the committed fallback. */
export const menu = resolvedMenu.categories;

/** Where these prices came from — used by the footnote under the card. */
export const menuOrigin = resolvedMenu.origin;

export { formatPrice, featuredIds, PRICES_ARE_DEMO } from "./menu";
export type { MenuItem, MenuCategory, FeaturedId } from "./menu";

/**
 * DD/MM/AAAA, built from the ISO parts so no timezone can shift the day.
 * Derived from the RESOLVED date, so a fallback build shows the committed date
 * rather than claiming the prices were reviewed today.
 */
export const updatedAtLabel = (() => {
  const [year, month, day] = resolvedMenu.updatedAt.split("-");
  return `${day}/${month}/${year}`;
})();

/** Cheapest and dearest on the card. Derived so it cannot go stale. */
export const priceSpan = (() => {
  const prices = menu.flatMap((c) => c.items).map((i) => i.price);
  return `${format(Math.min(...prices))} a ${format(Math.max(...prices))}`;
})();
