export type SceneKind = "bottle" | "app" | "glass" | "box" | "bag" | "door";

const INK = "#1c1814";
const PAPER = "#fbf8f2";
const CLAY = "#c08457";
const SAGE = "#7f9a7b";
const ACCENT = "#2f4a3a";

export function Scene({ kind }: { kind: SceneKind }) {
  return (
    <svg
      viewBox="0 0 200 260"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <ellipse cx="100" cy="228" rx="64" ry="9" fill={INK} opacity="0.14" />

      {kind === "bottle" && (
        <g>
          <rect x="88" y="30" width="24" height="32" rx="7" fill={INK} />
          <rect x="84" y="60" width="32" height="14" rx="3" fill={PAPER} />
          <rect x="64" y="74" width="72" height="154" rx="15" fill={CLAY} />
          <rect x="75" y="110" width="50" height="76" rx="6" fill={PAPER} />
          <rect x="84" y="124" width="32" height="3" rx="1.5" fill={INK} />
          <rect x="84" y="134" width="22" height="3" rx="1.5" fill={INK} opacity="0.45" />
          <rect x="84" y="166" width="14" height="10" rx="2" fill={ACCENT} />
        </g>
      )}

      {kind === "app" && (
        <g>
          <rect x="54" y="26" width="92" height="200" rx="16" fill={INK} />
          <rect x="60" y="34" width="80" height="184" rx="11" fill={PAPER} />
          <rect x="68" y="46" width="40" height="6" rx="3" fill={INK} />
          <rect x="68" y="64" width="64" height="26" rx="6" fill="#ece5d8" />
          <rect x="68" y="98" width="64" height="26" rx="6" fill="#ece5d8" />
          <rect x="68" y="132" width="64" height="26" rx="6" fill="#ece5d8" />
          <rect x="76" y="72" width="22" height="4" rx="2" fill={INK} opacity="0.6" />
          <rect x="76" y="106" width="30" height="4" rx="2" fill={INK} opacity="0.6" />
          <rect x="76" y="140" width="18" height="4" rx="2" fill={INK} opacity="0.6" />
          <rect x="68" y="176" width="64" height="26" rx="13" fill={ACCENT} />
          <rect x="84" y="186" width="32" height="5" rx="2.5" fill={PAPER} />
        </g>
      )}

      {kind === "glass" && (
        <g>
          <line x1="118" y1="26" x2="108" y2="92" stroke={ACCENT} strokeWidth="5" strokeLinecap="round" />
          <polygon points="68,64 132,64 124,228 76,228" fill={PAPER} opacity="0.7" stroke={INK} strokeWidth="2" />
          <polygon points="71,104 129,104 124,228 76,228" fill="#6b4a35" />
          <polygon points="71,104 129,104 128,128 72,128" fill="#a9825f" />
          <rect x="82" y="86" width="18" height="18" rx="3" fill={PAPER} opacity="0.75" transform="rotate(-10 91 95)" />
          <rect x="102" y="82" width="18" height="18" rx="3" fill={PAPER} opacity="0.6" transform="rotate(12 111 91)" />
          <rect x="86" y="150" width="16" height="16" rx="3" fill={PAPER} opacity="0.35" />
        </g>
      )}

      {kind === "box" && (
        <g>
          <circle cx="100" cy="92" r="24" fill={SAGE} />
          <rect x="88" y="78" width="24" height="30" rx="5" fill={PAPER} />
          <polygon points="48,128 100,106 100,134 48,150" fill="#b0764a" />
          <polygon points="152,128 100,106 100,134 152,150" fill="#a46a40" />
          <rect x="48" y="128" width="104" height="98" fill={CLAY} />
          <rect x="88" y="128" width="24" height="98" fill={PAPER} opacity="0.35" />
          <rect x="62" y="196" width="28" height="4" rx="2" fill={INK} opacity="0.5" />
        </g>
      )}

      {kind === "bag" && (
        <g>
          <path d="M78 98 C78 52 122 52 122 98" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <rect x="52" y="96" width="96" height="132" rx="9" fill={INK} />
          <rect x="52" y="96" width="96" height="14" rx="4" fill="#3a322b" />
          <rect x="76" y="140" width="48" height="34" rx="4" fill={PAPER} />
          <rect x="84" y="150" width="32" height="3" rx="1.5" fill={INK} />
          <rect x="84" y="160" width="20" height="3" rx="1.5" fill={INK} opacity="0.5" />
        </g>
      )}

      {kind === "door" && (
        <g>
          <rect x="38" y="104" width="124" height="124" fill={PAPER} stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={34 + i * 22}
              y="62"
              width="22"
              height="40"
              fill={i % 2 === 0 ? ACCENT : PAPER}
              stroke={INK}
              strokeWidth="1.5"
            />
          ))}
          <rect x="84" y="150" width="34" height="78" fill={INK} />
          <circle cx="111" cy="190" r="2.5" fill={PAPER} />
          <rect x="48" y="122" width="26" height="40" fill="#ece5d8" stroke={INK} strokeWidth="1.5" />
          <rect x="128" y="122" width="26" height="40" fill="#ece5d8" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
