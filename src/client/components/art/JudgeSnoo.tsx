type ArtProps = { className?: string };

/** Judge Snoo: white head, orange eyes, orange antenna bobble, black robe,
 *  white collar, wooden gavel with an orange upvote arrow. */
export function JudgeSnoo({ className = "" }: ArtProps) {
  return (
    <svg
      viewBox="0 0 140 130"
      className={className}
      role="img"
      aria-label="Judge Snoo, a white Reddit mascot in a black judge robe holding a wooden gavel with an orange upvote arrow"
    >
      {/* gavel */}
      <g transform="rotate(-36 118 48)">
        <rect x="103" y="36" width="30" height="24" rx="6" fill="#A9602F" />
        <rect x="110" y="36" width="8" height="24" fill="#DCA967" />
        <path d="M118 41l8 9h-16z" fill="#FF4500" />
        <rect x="113.5" y="48" width="9" height="8" rx="1" fill="#FF4500" />
      </g>
      <path d="M99 89 117 60" stroke="#8B4F26" strokeWidth="8" strokeLinecap="round" />

      {/* robe */}
      <path d="M15 128c0-26 11-39 27-42h44c16 3 27 16 27 42z" fill="#23201E" />
      <path d="M52 86l12 16 12-16-5-2-7 6-7-6z" fill="#FDFBF8" />

      {/* hands */}
      <circle cx="30" cy="115" r="8" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.5" />
      <circle cx="99" cy="87" r="8.5" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.5" />

      {/* head */}
      <ellipse cx="64" cy="48" rx="36" ry="28" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.5" />
      <circle cx="28" cy="36" r="8.5" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.5" />
      <circle cx="100" cy="36" r="8.5" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.5" />
      <circle cx="51" cy="46" r="6.8" fill="#FF4500" />
      <circle cx="77" cy="46" r="6.8" fill="#FF4500" />
      <circle cx="53.4" cy="43.6" r="1.7" fill="#FFFFFF" opacity=".9" />
      <circle cx="79.4" cy="43.6" r="1.7" fill="#FFFFFF" opacity=".9" />
      <path
        d="M55 58c5 6 13 6 18 0"
        stroke="#231F1D"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />

      {/* antenna */}
      <path
        d="M65 21c2-9 12-13 20-10"
        stroke="#231F1D"
        strokeWidth="3.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="90" cy="9" r="6.5" fill="#FF4500" />
      <circle cx="87.8" cy="6.8" r="1.9" fill="#FFFFFF" opacity=".55" />
    </svg>
  );
}

export function MascotBadge({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
      <circle cx="28" cy="28" r="27" fill="#FBF1E7" stroke="#EADFD1" strokeWidth="1.5" />
      <circle cx="28" cy="24" r="13" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.2" />
      <circle cx="14" cy="22" r="3.2" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.2" />
      <circle cx="42" cy="22" r="3.2" fill="#FFFFFF" stroke="#E7D9CB" strokeWidth="1.2" />
      <circle cx="23.5" cy="23.5" r="2.6" fill="#FF4500" />
      <circle cx="32.5" cy="23.5" r="2.6" fill="#FF4500" />
      <path d="M24.5 29.5c2.3 2.5 5.4 2.5 7.7 0" stroke="#231F1D" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M28.5 12c1-3 4-4 6-3" stroke="#231F1D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="8.5" r="2.6" fill="#FF4500" />
      <path d="M12 47c1-8 6-11 16-11s15 3 16 11z" fill="#23201E" />
      <path d="M24 37l4 5 4-5-2-1-2 2-2-2z" fill="#FDFBF8" />
    </svg>
  );
}
