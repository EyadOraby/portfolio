/** One piece from the Collector app's public export (`collection.json`). */
export type Piece = {
  id: string;
  kind: "coin" | "banknote";
  country: string;
  denomination: string;
  year: string;
  era: string;
  currency: string;
  material: string;
  description: string;
  thumb?: string;
  numista?: { url: string; title: string; reference: string };
};

/** Eras as the app names them, oldest first. */
export const eraOrder = [
  "Ancient",
  "Medieval",
  "1500 to 1799",
  "1800s",
  "1900 to 1949",
  "1950 to 1999",
  "2000 onward",
];

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Keeps only well-formed pieces and the public fields from an untrusted JSON
 * file. Notes are never read, even if a full backup is dropped in by mistake.
 */
export function readPieces(json: unknown): Piece[] {
  const list = (json as { entries?: unknown })?.entries;
  if (!Array.isArray(list)) return [];
  return list.flatMap((e): Piece[] => {
    if (!e || typeof e !== "object") return [];
    const p = e as Record<string, unknown>;
    if (typeof p.id !== "string") return [];
    const thumb = str(p.thumb);
    const n = p.numista as Record<string, unknown> | undefined;
    const url = n && typeof n === "object" ? str(n.url) : "";
    return [
      {
        id: p.id,
        kind: str(p.kind) === "banknote" ? "banknote" : "coin",
        country: str(p.country),
        denomination: str(p.denomination),
        year: str(p.year),
        era: str(p.era),
        currency: str(p.currency),
        material: str(p.material),
        description: str(p.description),
        // Only inline JPEGs from the app's own export.
        thumb: thumb.startsWith("data:image/jpeg;base64,") ? thumb : undefined,
        // Only links to the Numista catalogue.
        numista: /^https:\/\/([a-z]+\.)?numista\.com\//.test(url)
          ? { url, title: str(n!.title), reference: str(n!.reference) }
          : undefined,
      },
    ];
  });
}

/** Lower case, no "the", letters, digits, dots and spaces only. */
export function normalise(name: string) {
  return name
    .toLowerCase()
    .replace(/^the /, "")
    .replace(/[^a-z0-9. ]/g, "")
    .trim();
}

/** Common ways a country is written in the app, mapped to the map's names. */
const aliases: Record<string, string> = {
  usa: "united states of america",
  us: "united states of america",
  "united states": "united states of america",
  america: "united states of america",
  uk: "united kingdom",
  england: "united kingdom",
  scotland: "united kingdom",
  wales: "united kingdom",
  "great britain": "united kingdom",
  britain: "united kingdom",
  "northern ireland": "united kingdom",
  uae: "united arab emirates",
  "czech republic": "czechia",
  holland: "netherlands",
  "ivory coast": "cte divoire",
  "north macedonia": "macedonia",
  "south sudan": "s. sudan",
  "democratic republic of the congo": "dem. rep. congo",
  "dr congo": "dem. rep. congo",
  "bosnia and herzegovina": "bosnia and herz.",
  bosnia: "bosnia and herz.",
  "dominican republic": "dominican rep.",
  "central african republic": "central african rep.",
  "equatorial guinea": "eq. guinea",
  "east timor": "timorleste",
  swaziland: "eswatini",
  burma: "myanmar",
  korea: "south korea",
  "republic of korea": "south korea",
  turkiye: "turkey",
};

/** The key a country is matched on, the same for the app and the map. */
export function countryKey(country: string) {
  const n = normalise(country);
  return aliases[n] ?? n;
}

export type CountryCount = { key: string; name: string; count: number };

/** Pieces per country, most first; the first spelling seen names it. */
export function countByCountry(pieces: Piece[]): CountryCount[] {
  const counts = new Map<string, CountryCount>();
  for (const p of pieces) {
    if (!p.country) continue;
    const key = countryKey(p.country);
    const c = counts.get(key) ?? { key, name: p.country, count: 0 };
    c.count++;
    counts.set(key, c);
  }
  return [...counts.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}

/** The eras present, oldest first; any the app adds later go last. */
export function erasIn(pieces: Piece[]) {
  const found = new Set(pieces.map((p) => p.era).filter(Boolean));
  return [
    ...eraOrder.filter((e) => found.has(e)),
    ...[...found].filter((e) => !eraOrder.includes(e)).sort(),
  ];
}
