'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white "SV" on a flat blue tile with an amber play-triangle underneath (same drawing as public/brand/streamview-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="12" fill="#2f62ea" />
      <text x="31" y="41" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="27" fontWeight="800" fill="#ffffff" letterSpacing="-1">SV</text>
      <path d="M20 49h24l-12 7z" fill="#e8b04a" />
    </svg>
  );
}

/** StreamViewIPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="StreamViewIPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">StreamView</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
