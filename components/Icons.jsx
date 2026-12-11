export function TrackIcon({ id, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' };
  if (id === 'programming')
    return (
      <svg {...common}>
        <path d="M9 7.5L4.5 12 9 16.5M15 7.5L19.5 12 15 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (id === 'saas')
    return (
      <svg {...common}>
        <rect x="3.5" y="4.5" width="17" height="5" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
        <rect x="3.5" y="14.5" width="17" height="5" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 7h.01M7 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  if (id === 'ai')
    return (
      <svg {...common}>
        <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M18 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" opacity=".7" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M13.5 3L6 13.2h4.6L10 21l7.6-10.4h-4.7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
