type P = { className?: string };

export function FlameIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 2c.5 3.4-1.3 5.1-3 6.7-1.9 1.8-3.9 3.6-3.9 6.6A6.9 6.9 0 0 0 13.6 22a6.9 6.9 0 0 0 6.9-6.7c0-3.9-2.5-6.2-4.4-8.4-1.3-1.5-2.5-2.8-2.6-4.9zM12 19.4c-1.9 0-3-1.3-3-2.9 0-1.7 1.1-2.7 2.2-4 .8-.9 1.5-1.8 1.7-3 .9 1 1.9 2.2 1.9 4 0 3.3-.9 5.9-2.8 5.9z" />
    </svg>
  );
}

export function StarIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.1l6.6-.9z" />
    </svg>
  );
}

export function HelpIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.4 9.3a2.6 2.6 0 1 1 3.9 2.3c-.8.5-1.3 1-1.3 1.9" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CheckIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M4.5 12.5l5 5 10-11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrophyIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7 3h10v2h3.5a1 1 0 0 1 1 1c0 3.3-2.2 5.7-5.2 6.3A5.1 5.1 0 0 1 13 15.4V18h3.2a1 1 0 0 1 1 1v2H6.8v-2a1 1 0 0 1 1-1H11v-2.6a5.1 5.1 0 0 1-3.3-3.1C4.7 11.7 2.5 9.3 2.5 6a1 1 0 0 1 1-1H7zM5 7c.2 1.7 1.3 3 2.8 3.5A16 16 0 0 1 7.5 7zm14 0h-2.5a16 16 0 0 1-.3 3.5C17.7 10 18.8 8.7 19 7z" />
    </svg>
  );
}

export function ChartIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <rect x="3" y="12" width="4.6" height="9" rx="1.4" />
      <rect x="9.7" y="7" width="4.6" height="14" rx="1.4" />
      <rect x="16.4" y="3" width="4.6" height="18" rx="1.4" />
    </svg>
  );
}

export function GamepadIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7.4 5.5h9.2A5.4 5.4 0 0 1 22 10.9v3.3a4 4 0 0 1-7.2 2.3l-.5-.7h-4.6l-.5.7A4 4 0 0 1 2 14.2v-3.3a5.4 5.4 0 0 1 5.4-5.4zM7 9v1.7H5.3v2H7v1.7h2v-1.7h1.7v-2H9V9zm8.1 1.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm2.9 3.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z" />
    </svg>
  );
}

export function TargetIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function RosetteIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="9.5" r="6.2" />
      <path d="M8.2 14.2L6.6 22l5.4-2.7L17.4 22l-1.6-7.8a8 8 0 0 1-7.6 0z" />
    </svg>
  );
}

export function ClipboardIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="5" y="4.5" width="14" height="16.5" rx="2.4" />
      <path d="M9 4.5V3.4A1.4 1.4 0 0 1 10.4 2h3.2A1.4 1.4 0 0 1 15 3.4v1.1z" />
      <path d="M8.6 10.6h6.8M8.6 14.4h6.8M8.6 17.8h4" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function InfoIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" strokeLinecap="round" />
      <circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
