import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { t } from "../i18n";
import { proApps, profile } from "../content";
import { ArrowIcon, GithubIcon, MailIcon, SearchIcon } from "./Icons";
import { LangToggle } from "./LangToggle";
import "./hero-wall.css";

/**
 * The home page's hero: a hand holding a phone, in front of a slowly moving wall of real App
 * Store screenshots. Both tilt in 3D with the pointer. The phone shows one app at a time,
 * picked by the visitor or changing by itself every few seconds.
 */

type Screen = { name: string; tint: string; dot: string; line: string; src: string; crop?: boolean };

const SCREENS: Screen[] = [
  { name: "AISU", tint: "#13407a", dot: "#E8B84A", src: "/pro/aisu-1.webp", crop: true, line: "AISU: steel prices, statistics and industry news, in Arabic and English." },
  { name: "RSVP Studio", tint: "#7a3a4a", dot: "#e7a4b4", src: "/shots/rsvp-mobile-390.webp", line: "RSVP Studio: invitation pages with replies, meals and a dashboard." },
  { name: "The Maker's Market", tint: "#7a3519", dot: "#e07a4c", src: "/shots/mm-home-390.webp", line: "The Maker's Market: Egyptian crafts, every piece naming its workshop." },
  { name: "Tabkha", tint: "#1d5e3f", dot: "#5fd08f", src: "/shots/tabkha-home-390.webp", line: "Tabkha: customers, restaurant kitchens and admins in one food app." },
  { name: "SANAD", tint: "#1b5263", dot: "#6fd3e6", src: "/shots/sanad-home-390.webp", line: "SANAD: public services for people with disabilities, with a staff portal." },
];

// The AISU store image is 438 × 952 with the phone's screen at x 47–391, y 140–905; the phone
// here has a 260 px wide screen.
const AISU_CROP = { backgroundSize: "331px 720px", backgroundPosition: "-36px -106px" };

/** Six columns of real store screenshots, each repeated so the column can loop. */
const shot = (slug: string, n: number) => `/pro/${slug}-${n}.webp`;
const COLUMNS = [
  [shot("spark-entertainment", 1), shot("aisu", 2), shot("egypt-international-boat-show", 1), shot("inspkt", 2), shot("tamreena", 1), shot("hpadel", 3)],
  [shot("aisu", 1), shot("hpadel", 2), shot("status-strong", 2), shot("riseup", 1), shot("footfit", 1), shot("spark-entertainment", 3)],
  [shot("hpadel", 1), shot("eventbeez", 1), shot("spark-entertainment", 2), shot("arab-steel-summit", 1), shot("inspkt", 3), shot("egypt-international-boat-show", 2)],
  [shot("inspkt", 1), shot("padbol-egypt", 1), shot("smash-padel", 1), shot("aisu", 3), shot("status-strong", 1), shot("eventbeez", 2)],
  [shot("egypt-international-boat-show", 3), shot("spark-merchant", 1), shot("bullsports-club", 1), shot("status-strong", 3), shot("smash-padel", 2), shot("aisu", 4)],
  [shot("riseup", 2), shot("spark-entertainment", 1), shot("tamreena", 2), shot("arab-steel-summit", 2), shot("footfit", 2), shot("padbol-egypt", 2)],
];
const DEPTH = [-90, 50, -20, 100, 0, -60];

const REST = { ty: -12, tx: 4, wx: 18, wy: -22, glare: 50 };

export function HandWallHero({ onPalette }: { onPalette: () => void }) {
  const [app, setApp] = useState(0);
  const [auto, setAuto] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [tilt, setTilt] = useState(REST);
  const frame = useRef(0);
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener?.("change", onMq);
    return () => mq.removeEventListener?.("change", onMq);
  }, []);

  useEffect(() => {
    if (!auto || reduced) return;
    const id = window.setInterval(() => setApp((a) => (a + 1) % SCREENS.length), 4500);
    return () => window.clearInterval(id);
  }, [auto, reduced]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Touch screens have no pointer to follow, so the phone tilts as the page scrolls.
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const p = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.9)));
      setTilt({
        ty: Math.round((-12 + p * 26) * 2) / 2,
        tx: Math.round((4 + p * 10) * 2) / 2,
        wx: Math.round((18 - p * 6) * 2) / 2,
        wy: Math.round((-22 + p * 10) * 2) / 2,
        glare: Math.round(50 + p * 45),
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
    };
  }, [reduced]);

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() =>
      setTilt({
        ty: Math.round((-12 + x * 30) * 2) / 2,
        tx: Math.round((4 - y * 16) * 2) / 2,
        wx: Math.round((18 - y * 8) * 2) / 2,
        wy: Math.round((-22 + x * 12) * 2) / 2,
        glare: Math.round(50 + x * 70),
      }),
    );
  };

  const cur = SCREENS[app];
  const words = profile.name.split(" ");

  return (
    <section
      className={`hw${reduced ? " is-still" : ""}`}
      aria-labelledby="name"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt(REST)}
    >
      <div
        className="hw-wall"
        aria-hidden="true"
        style={{ transform: `perspective(1800px) rotateX(${tilt.wx}deg) rotateY(${tilt.wy}deg) rotateZ(8deg)` }}
      >
        {COLUMNS.map((col, i) => (
          <div key={i} className="hw-col" style={{ transform: `translateZ(${DEPTH[i]}px)` }}>
            <div className={`hw-col-track ${i % 2 ? "is-down" : "is-up"}`} style={{ animationDuration: `${58 + i * 4}s` }}>
              {[...col, ...col].map((src, j) => (
                <img key={j} src={src} alt="" loading="lazy" decoding="async" width={200} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hw-tint" aria-hidden="true" style={{ background: cur.tint }} />
      <div className="hw-fade" aria-hidden="true" />

      <div className="hw-copy">
        <div className="hw-top">
          <span className="pill pill-hire">
            <span className="hire-dot" aria-hidden="true" />
            {t("Open to work")} · {proApps.length} {t("apps on the stores")}
          </span>
          <LangToggle />
          <button type="button" className="kbd-hint" onClick={onPalette}>
            <SearchIcon /> <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
            <kbd>K</kbd>
          </button>
        </div>
        <h1 id="name" className="hw-name">
          {words.map((w, i) => (
            <span key={w} className="hw-line">
              <span style={{ animationDelay: `${120 + i * 100}ms` }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="hw-tagline">{profile.tagline}</p>
        <p className="hw-role">
          {profile.role}
          {profile.location && <span> · {profile.location}</span>}
        </p>

        <p className="hw-label">{t("On the phone now")}</p>
        <div className="hw-chips" role="radiogroup" aria-label={t("Choose the app on the phone")}>
          {SCREENS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="radio"
              aria-checked={i === app}
              onClick={() => {
                setApp(i);
                setAuto(false);
              }}
            >
              <span aria-hidden="true" style={{ background: s.dot }} />
              {s.name}
            </button>
          ))}
          {!reduced && (
            <button type="button" className="hw-auto" onClick={() => setAuto((a) => !a)}>
              {auto ? t("Pause") : t("Play")}
            </button>
          )}
        </div>
        <p className="hw-now" aria-live="polite">
          {t(cur.line)}
        </p>

        <div className="hw-actions">
          <a className="button" href="#work">
            {t("See all my apps")} <ArrowIcon />
          </a>
          <a className="button button-ghost" href="#cv">
            {t("CV")}
          </a>
          <a className="button button-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon /> {t("GitHub")}
          </a>
          {profile.email && (
            <a className="button button-ghost" href={`mailto:${profile.email}`}>
              <MailIcon /> {t("Email")}
            </a>
          )}
        </div>
      </div>

      <div className="hw-stage">
        <div className="hw-shadow" aria-hidden="true" />
        <div className="hw-sway">
          <div className="hw-tilt" style={{ transform: `rotateY(${tilt.ty}deg) rotateX(${tilt.tx}deg)` }}>
            <svg className="hw-back" aria-hidden="true" viewBox="0 0 560 780">
              <defs>
                <linearGradient id="hwBack" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#dba57f" />
                  <stop offset="0.6" stopColor="#c48a64" />
                  <stop offset="1" stopColor="#a8704e" />
                </linearGradient>
                <linearGradient id="hwSleeve" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#121931" />
                  <stop offset="0.5" stopColor="#24335c" />
                  <stop offset="1" stopColor="#10162b" />
                </linearGradient>
                <linearGradient id="hwCuff" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#d6d6cf" />
                </linearGradient>
              </defs>
              <path d="M146 780 L190 648 L410 648 L456 780 Z" fill="url(#hwSleeve)" />
              <path d="M236 690 L226 780 M376 690 L388 780" stroke="rgba(255,255,255,0.07)" strokeWidth="3" />
              <rect x="192" y="614" width="216" height="44" rx="12" fill="url(#hwCuff)" />
              <circle cx="382" cy="636" r="5" fill="#b4b4ac" />
              <path d="M208 620 C178 588 130 556 122 500 L124 432 C126 402 426 402 430 432 L436 520 C436 578 406 604 394 620 Z" fill="url(#hwBack)" />
              <path d="M150 520 C170 560 200 590 232 610" stroke="rgba(120,70,45,0.25)" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>

            <div className="hw-phone" role="img" aria-label={`${t("A hand holding a phone showing")} ${cur.name}`}>
              {[-14, -12, -10, -8, -6, -4, -2].map((z, i) => (
                <div
                  key={z}
                  className="hw-edge"
                  style={{ transform: `translateZ(${z}px)`, background: ["#0b0c0f", "#141519", "#1b1d22", "#22242a", "#2a2d34", "#33363e", "#3d414a"][i] }}
                />
              ))}
              <div className="hw-body">
                <div className="hw-screen">
                  {SCREENS.map((s, i) => (
                    <div
                      key={s.name}
                      className="hw-shot"
                      style={{
                        backgroundImage: `url(${s.src})`,
                        ...(s.crop ? AISU_CROP : {}),
                        opacity: i === app ? 1 : 0,
                        transform: `perspective(700px) rotateY(${i === app ? 0 : i < app ? -75 : 75}deg)`,
                        transformOrigin: i < app ? "0% 50%" : "100% 50%",
                      }}
                    />
                  ))}
                  <span className="hw-glare" style={{ backgroundPosition: `${tilt.glare}% 0` }} />
                </div>
              </div>
            </div>

            <svg className="hw-front" aria-hidden="true" viewBox="0 0 560 780">
              <defs>
                <linearGradient id="hwSkin" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ebb893" />
                  <stop offset="0.55" stopColor="#cf9470" />
                  <stop offset="1" stopColor="#b47753" />
                </linearGradient>
                <radialGradient id="hwHi" cx="0.35" cy="0.3" r="0.65">
                  <stop offset="0" stopColor="#fff0e0" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#fff0e0" stopOpacity="0" />
                </radialGradient>
                <filter id="hwBlur" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
              </defs>
              <path d="M150 560 C140 520 150 470 176 434 C192 410 208 392 222 384" stroke="rgba(0,0,0,0.35)" strokeWidth="14" fill="none" filter="url(#hwBlur)" />
              <rect x="404" y="236" width="22" height="196" rx="11" fill="rgba(0,0,0,0.4)" filter="url(#hwBlur)" />
              <path d="M118 566 C106 520 112 468 142 428 C160 402 178 380 196 368 C212 358 230 372 220 392 C208 418 190 442 176 472 C164 500 160 534 164 566 Z" fill="url(#hwSkin)" />
              <path d="M118 566 C106 520 112 468 142 428 C160 402 178 380 196 368 C212 358 230 372 220 392 C208 418 190 442 176 472 C164 500 160 534 164 566 Z" fill="url(#hwHi)" />
              <path d="M150 474 C158 466 166 460 175 456" stroke="rgba(120,70,45,0.38)" strokeWidth="2" fill="none" strokeLinecap="round" />
              <ellipse cx="206" cy="378" rx="10" ry="7" transform="rotate(-38 206 378)" fill="#f5d2bb" />
              {[
                [398, 232, 80, 52, 26, -8, 438, 258],
                [400, 283, 84, 52, 26, -3, 442, 309],
                [400, 334, 80, 50, 25, 2, 440, 359],
                [398, 383, 70, 46, 23, 7, 433, 406],
              ].map(([x, y, w, h, r, a, cx, cy]) => (
                <g key={y} transform={`rotate(${a} ${cx} ${cy})`}>
                  <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#hwSkin)" />
                  <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#hwHi)" />
                </g>
              ))}
              <path d="M424 284 Q450 280 476 276 M424 334 Q452 334 480 333 M424 384 Q450 386 474 389" fill="none" stroke="rgba(120,70,45,0.4)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
