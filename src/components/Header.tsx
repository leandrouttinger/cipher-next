'use client';

import { getDayNumber } from '@/lib/words';

function DiamondLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <defs>
        <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="50%" stopColor="#00FF88" />
          <stop offset="100%" stopColor="#00cc6a" />
        </linearGradient>
      </defs>
      <polygon points="16,2 30,16 16,30 2,16" fill="url(#dg)" />
      <line x1="16" y1="2" x2="16" y2="30" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
      <line x1="2" y1="16" x2="30" y2="16" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
    </svg>
  );
}

export default function Header() {
  const day = getDayNumber();
  return (
    <header style={{
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--background)',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <DiamondLogo />
        <span style={{ fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.12em', color: 'var(--foreground)' }}>
          CIPHER
        </span>
      </div>
      <div style={{
        fontSize: '.65rem', fontWeight: 700, letterSpacing: '.08em',
        color: 'var(--muted2)', background: 'var(--surface2)',
        padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)',
      }}>
        #{day}
      </div>
    </header>
  );
}
