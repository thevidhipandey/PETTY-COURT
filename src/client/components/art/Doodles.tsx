type P = { className?: string };

export function Sparkle({ className = "", color = "#FF4500" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true">
      <path d="M7 0l1.7 5.3L14 7l-5.3 1.7L7 14l-1.7-5.3L0 7l5.3-1.7z" fill={color} />
    </svg>
  );
}

export function LolBubble({ className = "" }: P) {
  return (
    <svg viewBox="0 0 92 62" className={className} aria-hidden="true">
      <g transform="rotate(-5 46 31)">
        <path
          d="M12 2h68a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H37l-14 13 2-13H12a8 8 0 0 1-8-8V10a8 8 0 0 1 8-8z"
          fill="#FBF8F3"
          stroke="#8C8078"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <text
          x="46"
          y="32"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fontFamily="'Baloo 2', Nunito, sans-serif"
          fill="#8C8078"
        >
          LOL
        </text>
      </g>
    </svg>
  );
}

export function TeaBubble({ className = "" }: P) {
  return (
    <svg viewBox="0 0 74 54" className={className} aria-hidden="true">
      <g transform="rotate(6 37 27)">
        <path
          d="M9 2h56a7 7 0 0 1 7 7v22a7 7 0 0 1-7 7H33L21 50l2-12H9a7 7 0 0 1-7-7V9a7 7 0 0 1 7-7z"
          fill="#FBF8F3"
          stroke="#8C8078"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <text
          x="37"
          y="28"
          textAnchor="middle"
          fontSize="19"
          fontStyle="italic"
          fontWeight="700"
          fontFamily="Georgia, 'Times New Roman', serif"
          fill="#8C8078"
        >
          tea
        </text>
      </g>
    </svg>
  );
}

export function UpDownDoodle({ className = "" }: P) {
  return (
    <svg viewBox="0 0 80 44" className={className} aria-hidden="true">
      <g transform="rotate(-4 40 22)">
        <rect x="4" y="4" width="32" height="32" rx="10" fill="#FF4500" />
        <path d="M20 11l7.5 8.5h-4.4v6h-6.2v-6H12.5z" fill="#FFFFFF" />
        <rect
          x="42"
          y="4"
          width="32"
          height="32"
          rx="10"
          fill="#FFFDFA"
          stroke="#E7DACB"
          strokeWidth="1.8"
        />
        <path d="M58 29l-7.5-8.5h4.4v-6h6.2v6h4.4z" fill="#FF4500" />
      </g>
      <path d="M2 2l1.2 3.1L6.3 6.3 3.2 7.5 2 10.6 -.2 7.5" stroke="#FFB08A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SmileyDoodle({ className = "" }: P) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="24" fill="#FFFDFA" stroke="#FF4500" strokeWidth="2.6" />
      <circle cx="20" cy="24" r="2.7" fill="#3A322C" />
      <circle cx="36" cy="24" r="2.7" fill="#3A322C" />
      <path d="M19.5 33c4.4 5.2 13 5.2 17.4 0" stroke="#3A322C" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Squiggle({ className = "" }: P) {
  return (
    <svg viewBox="0 0 120 14" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M4 7c16-5 30 3 46-1s30 2 66-3" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M14 12c14-3 26 2 40-1" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

function burstPoints(outer: number, inner: number, spikes = 12): string {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

/** "GOOD CALL!" style starburst used on the results card. */
export function CallBurst({ label, className = "" }: P & { label: string }) {
  const words = label.split(" ");
  const first = words.slice(0, Math.max(1, words.length - 1)).join(" ");
  const second = words.length > 1 ? words[words.length - 1] : "";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={burstPoints(49, 40)} fill="#F26A1B" />
      <polygon points={burstPoints(39, 33)} fill="#FF8043" opacity=".55" />
      <text
        x="50"
        y={second ? 47 : 52}
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="900"
        fontFamily="'Baloo 2', Nunito, sans-serif"
        fill="#FFFFFF"
      >
        {first}
      </text>
      {second ? (
        <text
          x="50"
          y="62"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="900"
          fontFamily="'Baloo 2', Nunito, sans-serif"
          fill="#FFFFFF"
        >
          {second}
        </text>
      ) : null}
      <path
        d="M70 40c3.4 0 5 2 5 4.6 0 3-2.6 5.2-6 5.2h-2v3.4h-3v-13z"
        fill="#FFFFFF"
        opacity=".9"
      />
    </svg>
  );
}

/** VERDICT! ribbon that sits on the results card corner. */
export function VerdictRibbon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 128 96" className={className} aria-hidden="true">
      <g transform="rotate(5 64 46)">
        <rect x="18" y="52" width="94" height="18" rx="2" fill="#F26A1B" />
        <rect x="6" y="16" width="116" height="38" rx="3" fill="#FFFDFA" stroke="#23201E" strokeWidth="2.2" />
        <rect x="13" y="24" width="21" height="21" rx="3" fill="#FFFDFA" stroke="#23201E" strokeWidth="2" />
        <path d="M18 35l4.5 4.6 8-10" stroke="#23201E" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text
          x="39"
          y="41"
          fontSize="14"
          fontWeight="900"
          fontFamily="'Baloo 2', Nunito, sans-serif"
          fill="#23201E"
          letterSpacing="-0.4"
        >
          VERDICT!
        </text>
        <text
          x="65"
          y="66"
          textAnchor="middle"
          fontSize="10"
          fill="#FFFFFF"
          letterSpacing="3"
        >
          ★★★
        </text>
      </g>
    </svg>
  );
}

export function GavelSketch({ className = "" }: P) {
  return (
    <svg viewBox="0 0 122 98" className={className} aria-hidden="true">
      <ellipse cx="68" cy="88" rx="34" ry="6" fill="#C9A98A" opacity=".4" />
      <g transform="rotate(-32 58 44)">
        <rect x="30" y="30" width="50" height="20" rx="5" fill="#B4703F" />
        <rect x="44" y="30" width="7" height="20" fill="#E0B584" />
        <rect x="52" y="50" width="8" height="40" rx="4" fill="#8B4F26" />
      </g>
      <path d="M16 18l5 5M24 9l3 7M9 28l6 1" stroke="#FF6A1A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function CourtBook({ className = "" }: P) {
  return (
    <svg viewBox="0 0 132 96" className={className} aria-hidden="true">
      <g transform="rotate(-2 66 60)">
        <path d="M8 68c14-8 34-10 56-8v22c-22-2-42 0-56 8z" fill="#FBF8F3" stroke="#C0AB96" strokeWidth="2" strokeLinejoin="round" />
        <path d="M124 68c-14-8-34-10-56-8v22c22-2 42 0 56 8z" fill="#FFFDFA" stroke="#C0AB96" strokeWidth="2" strokeLinejoin="round" />
        <path d="M64 60v22" stroke="#C0AB96" strokeWidth="2" />
        <path d="M40 74h14M40 79h10M78 74h14M82 79h10" stroke="#D9C6B2" strokeWidth="2" strokeLinecap="round" />
        <path d="M52 68c0-5 4-8 8-8s8 3 8 8z" fill="#E8B08A" />
        <path d="M56 68v6M64 68v6" stroke="#B4703F" strokeWidth="2" />
      </g>
      <g transform="rotate(8 104 32)">
        <path d="M82 14h40a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-22l-8 9 1-9h-11a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="#FFFDFA" stroke="#B4703F" strokeWidth="2" />
        <text x="103" y="31" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="'Baloo 2', Nunito, sans-serif" fill="#8B4F26">
          Guilty!
        </text>
      </g>
    </svg>
  );
}

/** Big sketched gavel with DRAMA / JUSTICE annotations (results footer). */
export function DramaJustice({ className = "" }: P) {
  return (
    <svg viewBox="0 0 330 148" className={className} aria-hidden="true">
      <ellipse cx="163" cy="134" rx="74" ry="9" fill="#D8BFA6" opacity=".4" />

      <g transform="rotate(-16 163 88)">
        <rect x="118" y="68" width="90" height="38" rx="10" fill="#B4703F" />
        <rect x="146" y="68" width="13" height="38" fill="#E0B584" />
        <rect x="154" y="102" width="16" height="38" rx="7" fill="#8B4F26" />
      </g>

      {/* DRAMA → the gavel head */}
      <text
        x="22"
        y="44"
        fontSize="16"
        fontWeight="800"
        fontFamily="'Baloo 2', Nunito, sans-serif"
        fill="#6F625A"
        transform="rotate(-6 62 38)"
      >
        DRAMA
      </text>
      <path
        d="M74 42c20-4 36 0 48 8"
        stroke="#8C8078"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M115 42l9 7-10 4"
        stroke="#8C8078"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* the gavel ← JUSTICE */}
      <text
        x="238"
        y="124"
        fontSize="16"
        fontWeight="800"
        fontFamily="'Baloo 2', Nunito, sans-serif"
        fill="#6F625A"
        transform="rotate(-4 282 118)"
      >
        JUSTICE
      </text>
      <path
        d="M234 118c-16-5-30-8-44-8"
        stroke="#8C8078"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M198 104l-9 6 9 6"
        stroke="#8C8078"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M74 104l7 6M62 116l6 3M88 92l3 8"
        stroke="#FF6A1A"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
