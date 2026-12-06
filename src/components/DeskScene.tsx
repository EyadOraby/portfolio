import { useId } from "react";
import { CharacterArt } from "./Character";

/**
 * Freelance and personal work: Eyad in the hoodie at his desk at home, pointing at the laptop,
 * with a mug and a plant. Still, like the other work scenes (motion stays in the hobbies), and
 * drawn in the site's palette with the Projects page's coral as the accent.
 */
export function DeskScene({ label }: { label: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const glow = `desk-glow-${uid}`;
  const screen = `desk-screen-${uid}`;
  return (
    <svg className="desk-scene" viewBox="0 0 460 300" role="img" aria-label={label}>
      <defs>
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="rgba(255, 138, 101, 0.3)" />
          <stop offset="100%" stopColor="rgba(255, 138, 101, 0)" />
        </radialGradient>
        <linearGradient id={screen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2130" />
          <stop offset="100%" stopColor="#12151e" />
        </linearGradient>
      </defs>

      {/* A soft light so the dark hoodie reads on the dark page, and the floor shadow */}
      <ellipse cx={120} cy={170} rx={130} ry={150} fill={`url(#${glow})`} />
      <ellipse cx={270} cy={297} rx={210} ry={7} fill="rgba(0, 0, 0, 0.35)" />

      {/* Desk */}
      <rect x={176} y={186} width={10} height={112} rx={3} fill="#4a342a" />
      <rect x={424} y={186} width={10} height={112} rx={3} fill="#4a342a" />
      <rect x={168} y={176} width={274} height={12} rx={4} fill="#5a4033" />
      <rect x={168} y={186} width={274} height={4} fill="#4a342a" />

      {/* Laptop: a case study on screen */}
      <rect x={226} y={88} width={142} height={84} rx={8} fill={`url(#${screen})`} stroke="rgba(255, 138, 101, 0.55)" strokeWidth={2} />
      <rect x={238} y={100} width={54} height={36} rx={4} fill="rgba(255, 138, 101, 0.22)" />
      <path d="M302 104 h54 M302 116 h42 M302 128 h48 M238 150 h118 M238 160 h80" stroke="rgba(238, 241, 247, 0.38)" strokeWidth={4} strokeLinecap="round" />
      <path d="M212 176 h170 l-10 -6 h-150 z" fill="#2a3048" />

      {/* Mug, still warm */}
      <path d="M392 136 q-4 -8 0 -14 M402 136 q-4 -8 0 -14" fill="none" stroke="rgba(238, 241, 247, 0.35)" strokeWidth={2} strokeLinecap="round" />
      <rect x={384} y={144} width={26} height={32} rx={5} fill="#eef1f7" />
      <rect x={384} y={154} width={26} height={6} fill="#ff8a65" />
      <path d="M410 151 h5 a6 6 0 0 1 0 14 h-5" fill="none" stroke="#eef1f7" strokeWidth={4} />

      {/* Plant */}
      <path d="M424 176 l3 -22 h18 l3 22 z" fill="#c5704f" />
      <path d="M436 154 q-14 -22 -6 -44 q10 18 6 44" fill="#5f9b6b" />
      <path d="M436 154 q4 -26 20 -36 q-2 22 -20 36" fill="#4d8a5b" />
      <path d="M436 154 q-20 -10 -24 -26 q16 2 24 26" fill="#6fae7b" />

      {/* Eyad, pointing at the screen */}
      <g transform="translate(16 16) scale(0.8)">
        <CharacterArt outfit="hoodie" pose="point" />
      </g>
    </svg>
  );
}
