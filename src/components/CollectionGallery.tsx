import { useEffect, useMemo, useState } from "react";
import { t } from "../i18n";
import {
  countByCountry,
  countryKey,
  erasIn,
  normalise,
  type Piece,
} from "../data/collection";
import { ArrowIcon } from "./Icons";

type MapData = typeof import("../data/worldMap");

/**
 * The public side of the collection: a world map shaded by how many pieces
 * come from each country, filters, and the cabinet of pieces. Read-only; the
 * data is the app's public export, so it never holds notes or keys.
 */
export function CollectionGallery({ pieces }: { pieces: Piece[] }) {
  const [map, setMap] = useState<MapData | null>(null);
  const [country, setCountry] = useState<string | null>(null);
  const [kind, setKind] = useState<Piece["kind"] | null>(null);
  const [era, setEra] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    import("../data/worldMap").then((m) => live && setMap(m));
    return () => {
      live = false;
    };
  }, []);

  const counts = useMemo(() => countByCountry(pieces), [pieces]);
  const byKey = useMemo(
    () => new Map(counts.map((c) => [c.key, c])),
    [counts],
  );
  const eras = useMemo(() => erasIn(pieces), [pieces]);
  const most = counts[0]?.count ?? 1;
  const shown = pieces.filter(
    (p) =>
      (!country || countryKey(p.country) === country) &&
      (!kind || p.kind === kind) &&
      (!era || p.era === era),
  );
  const coins = pieces.filter((p) => p.kind === "coin").length;
  const label = byKey.get(hover ?? country ?? "");
  const pick = (key: string) => setCountry(country === key ? null : key);

  return (
    <>
      <h3 className="collection-sub">{t("Where they come from")}</h3>
      <div className="travel-map coin-map" data-picked={country ?? undefined}>
        <p className="travel-label" aria-live="polite">
          {label ? (
            <>
              <strong>{t(label.name)}</strong> · {label.count}
            </>
          ) : (
            <>
              <strong>{t("All countries")}</strong> · {pieces.length}
            </>
          )}
        </p>
        {map ? (
          <svg
            viewBox={`0 0 ${map.MAP_WIDTH} ${map.MAP_HEIGHT}`}
            role="group"
            aria-label={t(
              "World map shaded by how many pieces come from each country",
            )}
          >
            {map.countries.map((c) => {
              const key = normalise(c.name);
              const found = byKey.get(key);
              if (!found) return <path key={c.id} d={c.d} className="land" />;
              const picked = country === key;
              return (
                <path
                  key={c.id}
                  d={c.d}
                  className={`land land-coins${picked ? " is-focus" : ""}${country && !picked ? " is-dim" : ""}`}
                  style={
                    {
                      "--level": (0.35 + 0.65 * (found.count / most)).toFixed(2),
                    } as React.CSSProperties
                  }
                  role="button"
                  tabIndex={0}
                  aria-pressed={picked}
                  aria-label={`${t(found.name)}: ${found.count}`}
                  onClick={() => pick(key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pick(key);
                    }
                  }}
                  onPointerEnter={() => setHover(key)}
                  onPointerLeave={() => setHover(null)}
                />
              );
            })}
          </svg>
        ) : (
          <div className="travel-map-loading" aria-hidden="true" />
        )}
      </div>

      <div
        className="travel-filters"
        role="group"
        aria-label={t("Filter by country")}
      >
        <button
          type="button"
          aria-pressed={country === null}
          onClick={() => setCountry(null)}
        >
          {t("All countries")} <span>{pieces.length}</span>
        </button>
        {counts.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={country === c.key}
            onClick={() => pick(c.key)}
          >
            {t(c.name)} <span>{c.count}</span>
          </button>
        ))}
      </div>

      <h3 className="collection-sub">{t("The cabinet")}</h3>
      <div
        className="travel-filters"
        role="group"
        aria-label={t("Filter by kind and era")}
      >
        {(
          [
            [null, t("All"), pieces.length],
            ["coin", t("Coins"), coins],
            ["banknote", t("Banknotes"), pieces.length - coins],
          ] as const
        ).map(([k, name, n]) => (
          <button
            key={name}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
          >
            {name} <span>{n}</span>
          </button>
        ))}
        {eras.map((e) => (
          <button
            key={e}
            type="button"
            aria-pressed={era === e}
            onClick={() => setEra(era === e ? null : e)}
          >
            {t(e)}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="muted collection-empty">
          {t("Nothing matches this filter.")}
        </p>
      ) : (
        <ul className="cabinet">
          {shown.map((p) => (
            <li key={p.id} className="cabinet-piece" data-kind={p.kind}>
              {p.thumb ? (
                <img src={p.thumb} alt="" loading="lazy" />
              ) : (
                <span className="cabinet-blank" aria-hidden="true" />
              )}
              <strong>
                {[p.denomination, t(p.country)].filter(Boolean).join(" · ") ||
                  t("Unnamed piece")}
              </strong>
              {(p.year || p.era) && (
                <small>
                  {[p.year, p.era && t(p.era)].filter(Boolean).join(" · ")}
                </small>
              )}
              {(p.material || p.currency) && (
                <small>
                  {[p.currency, p.material].filter(Boolean).join(" · ")}
                </small>
              )}
              {p.description && <p>{p.description}</p>}
              {p.numista && (
                <a
                  className="cabinet-link"
                  href={p.numista.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Numista
                  {p.numista.reference ? ` · ${p.numista.reference}` : ""}{" "}
                  <ArrowIcon />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
