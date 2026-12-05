import { useEffect, useState } from "react";
import { t } from "../i18n";
import { readPieces, type Piece } from "../data/collection";
import { CollectionGallery } from "./CollectionGallery";
import { ArrowIcon } from "./Icons";

const APP = "https://eyadoraby.github.io/collector/";
const APK = "https://github.com/EyadOraby/collector/releases/tag/android";
const CODE = "https://github.com/EyadOraby/collector";

export function CollectionShowcase() {
  const [pieces, setPieces] = useState<Piece[] | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/collection.json")
      .then((r) => (r.ok ? r.json() : { entries: [] }))
      .then((j) => live && setPieces(readPieces(j)))
      .catch(() => live && setPieces([]));
    return () => {
      live = false;
    };
  }, []);

  return (
    <section className="collection" aria-labelledby="collection-heading">
      <div className="collection-hero">
        <div className="coin-stage" aria-hidden="true">
          <div className="coin3d">
            <span className="coin-face coin-front">
              <span>1</span>
              <small>COLLECTOR</small>
            </span>
            <span className="coin-face coin-back">
              <span>EO</span>
              <small>2026</small>
            </span>
          </div>
          <div className="coin-shadow" />
        </div>
        <div className="collection-app">
          <h2 id="collection-heading">{t("I built an app for it")}</h2>
          <p className="muted">
            {t(
              "Collector scans a coin or banknote, identifies the country, denomination and year with Claude, links it to the Numista catalogue, and keeps my notes on every piece: where it came from, its condition, the story.",
            )}
          </p>
          <div className="actions">
            <a
              className="button"
              href={APP}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Open the app")} <ArrowIcon />
            </a>
            <a
              className="button button-ghost"
              href={APK}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Android app")} <ArrowIcon />
            </a>
            <a
              className="button button-ghost"
              href={CODE}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Code")} <ArrowIcon />
            </a>
          </div>
        </div>
        <img
          className="collection-shot"
          src="/collection/collector-app.webp"
          alt={t("The Collector app's home screen")}
          width={520}
          height={1125}
          loading="lazy"
        />
      </div>

      {pieces === null ? null : pieces.length === 0 ? (
        <>
          <h3 className="collection-sub">{t("The cabinet")}</h3>
          <p className="muted collection-empty">
            {t(
              "Empty for now: pieces show up here, on a world map, once they are exported from the app.",
            )}
          </p>
        </>
      ) : (
        <CollectionGallery pieces={pieces} />
      )}
    </section>
  );
}
