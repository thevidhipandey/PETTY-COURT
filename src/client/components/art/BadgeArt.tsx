type P = { className?: string };

/** Five illustrated badge tiles, one per achievement in the game rules. */
export function BadgeArt({ id, className = "" }: P & { id: string }) {
  switch (id) {
    case "mind-reader":
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="13" fill="#E9DFF7" />
          <circle cx="30" cy="29" r="14" fill="#FFFDFA" stroke="#C9B6E8" strokeWidth="2" />
          <ellipse cx="30" cy="29" rx="8" ry="5.4" fill="#7A2DA6" />
          <circle cx="30" cy="29" r="2.2" fill="#FFFDFA" />
          <path d="M18 47h24" stroke="#B9A3E8" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 14l1.4 3.6L49 19l-3.6 1.4L44 24l-1.4-3.6L39 19l3.6-1.4z" fill="#B9A3E8" />
          <path d="M14 18l1 2.6 2.6 1-2.6 1L14 25l-1-2.4-2.4-1 2.4-1z" fill="#D9CBF0" />
        </svg>
      );
    case "hivemind":
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="13" fill="#FCE7C2" />
          <path d="M30 12l7 4v8l-7 4-7-4v-8z" fill="#F3C87A" opacity=".7" />
          <ellipse cx="30" cy="33" rx="11" ry="8" fill="#F2B01E" />
          <path d="M25 26v14M31 25.5v15M37 26v14" stroke="#2B1B0E" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="23" cy="24" rx="5" ry="3.4" fill="#FFFDFA" opacity=".9" transform="rotate(-25 23 24)" />
          <ellipse cx="37" cy="24" rx="5" ry="3.4" fill="#FFFDFA" opacity=".9" transform="rotate(25 37 24)" />
          <circle cx="40" cy="20" r="1.6" fill="#2B1B0E" />
          <path d="M17 21v6M13 24h8" stroke="#D9A64E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "unpopular":
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="13" fill="#DDE9D8" />
          <path d="M14 30a16 16 0 0 1 32 0z" fill="#D4483C" />
          <path d="M30 30v14a4 4 0 0 0 8 0" stroke="#8B4F26" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M30 14v16" stroke="#B23A2F" strokeWidth="2" opacity=".5" />
          <path d="M14 30h32" stroke="#B23A2F" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M17 15l-2 5M24 11l-1 5M46 17l2 5" stroke="#7EA4C8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "judge":
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="13" fill="#E7DACB" />
          <circle cx="30" cy="26" r="10" fill="#F3C9A6" />
          <path d="M20 24c0-5 4-8 10-8s10 3 10 8c-2-2-5-3-10-3s-8 1-10 3z" fill="#B9AA9C" />
          <path d="M20 26c-1 3 0 6 2 7M40 26c1 3 0 6-2 7" stroke="#B9AA9C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="27" r="2.6" fill="none" stroke="#3A322C" strokeWidth="1.4" />
          <circle cx="34" cy="27" r="2.6" fill="none" stroke="#3A322C" strokeWidth="1.4" />
          <path d="M30 27h1" stroke="#3A322C" strokeWidth="1.4" />
          <path d="M26 33c2.6 1.8 5.4 1.8 8 0" stroke="#8C6A4F" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 52c1-8 7-11 16-11s15 3 16 11z" fill="#6E4526" />
          <path d="M25 42l5 6 5-6-3-1-2 2-2-2z" fill="#FDFBF8" />
          <rect x="36" y="35" width="16" height="5" rx="2" transform="rotate(-32 44 37)" fill="#8B4F26" />
        </svg>
      );
    case "perfect":
    default:
      return (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect width="60" height="60" rx="13" fill="#F7E3D2" />
          <path d="M30 14v30" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 20h32" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 20l-5 9h10zM46 20l-5 9h10z" fill="#D9A45B" stroke="#8B5E34" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 29a5 5 0 0 0 10 0M41 29a5 5 0 0 0 10 0" stroke="#8B5E34" strokeWidth="2" fill="none" />
          <path d="M21 48h18" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" />
          <path d="M25 44h10" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="14" r="2.6" fill="#D9A45B" />
        </svg>
      );
  }
}

/** Court Jester portrait used on the Profile card. */
export function JudgeAvatar({ className = "" }: P) {
  return (
    <svg viewBox="0 0 72 72" className={className} role="img" aria-label="Court Jester avatar">
      <circle cx="36" cy="36" r="35" fill="#F6E7D6" stroke="#E6D3C3" strokeWidth="1.5" />
      {/* robe and collar */}
      <path d="M13 64c1-11 10-16 23-16s22 5 23 16z" fill="#7A3B2A" />
      <path d="M28 50l8 9 8-9-4-2-4 4-4-4z" fill="#FDFBF8" />
      {/* head, ears */}
      <circle cx="36" cy="33" r="13.6" fill="#F3C9A6" />
      <circle cx="23" cy="34.5" r="2.6" fill="#EDBE9B" />
      <circle cx="49" cy="34.5" r="2.6" fill="#EDBE9B" />
      {/* grey side hair */}
      <path d="M23.2 32c-.3-6 3.8-9.6 7.3-10.6-2.7 3-3.7 6.4-3.2 10.9z" fill="#CFC2B4" />
      <path d="M48.8 32c.3-6-3.8-9.6-7.3-10.6 2.7 3 3.7 6.4 3.2 10.9z" fill="#CFC2B4" />
      {/* brows, glasses, eyes */}
      <path d="M26.6 30.4c1.5-1.1 3.3-1.2 4.7-.4M40.7 30c1.4-.8 3.2-.7 4.7.4" stroke="#B9AA9C" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="30" cy="35.4" r="3.9" fill="#FFFDFA" fillOpacity=".35" stroke="#4A3B2E" strokeWidth="1.7" />
      <circle cx="42" cy="35.4" r="3.9" fill="#FFFDFA" fillOpacity=".35" stroke="#4A3B2E" strokeWidth="1.7" />
      <path d="M33.9 35.2h4.2M26.1 34.4l-3-1.2M45.9 34.4l3-1.2" stroke="#4A3B2E" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="30" cy="35.4" r="1.15" fill="#3A2E24" />
      <circle cx="42" cy="35.4" r="1.15" fill="#3A2E24" />
      {/* moustache */}
      <path d="M30.6 41.8c1.9-1.6 3.9-1.6 5.4 0 1.5-1.6 3.5-1.6 5.4 0" stroke="#BFB2A4" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
