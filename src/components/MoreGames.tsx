'use client';

const COMING_SOON = [
  {
    id: 'connections', name: 'Connections', tagline: 'Group words that share a common thread',
    color: '#818CF8',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="9" height="9" rx="2" fill="#818CF8" />
        <rect x="16" y="3" width="9" height="9" rx="2" fill="#818CF8" opacity=".6"/>
        <rect x="3" y="16" width="9" height="9" rx="2" fill="#818CF8" opacity=".6"/>
        <rect x="16" y="16" width="9" height="9" rx="2" fill="#818CF8" opacity=".4"/>
      </svg>
    ),
  },
  {
    id: 'anagram', name: 'Anagram', tagline: 'Unscramble the letters to find the word',
    color: '#F59E0B',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14h20M4 14l6-6M4 14l6 6M24 14l-6-6M24 14l-6 6" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'speedle', name: 'Speedle', tagline: 'Solve as many words as possible in 60s',
    color: '#00FF88',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#00FF88" strokeWidth="2"/>
        <polyline points="14,7 14,14 19,17" stroke="#00FF88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'cipher-hard', name: 'CIPHER Hard', tagline: '4-letter words, no position hints',
    color: '#F87171',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <polygon points="14,3 25,21 3,21" fill="none" stroke="#F87171" strokeWidth="2.2" strokeLinejoin="round"/>
        <line x1="14" y1="10" x2="14" y2="16" stroke="#F87171" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="19" r="1.2" fill="#F87171"/>
      </svg>
    ),
  },
];

export default function MoreGames() {
  return (
    <div style={{ padding: '16px 16px 24px', overflowY: 'auto', flex: 1 }}>
      <h2 style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--foreground)', marginBottom: 4 }}>More Games</h2>
      <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: 18 }}>New challenges coming soon</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {COMING_SOON.map(game => (
          <div key={game.id} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            background: 'var(--surface)', borderRadius: 14,
            border: '1px solid var(--border)', padding: '16px',
            opacity: 0.75,
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, flexShrink: 0,
              background: `${game.color}14`, border: `1px solid ${game.color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {game.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{ fontSize: '.92rem', fontWeight: 800, color: 'var(--foreground)' }}>{game.name}</span>
                <span style={{
                  fontSize: '.5rem', fontWeight: 800, letterSpacing: '.1em',
                  color: 'var(--muted2)', background: 'var(--surface3)',
                  padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase',
                }}>
                  Soon
                </span>
              </div>
              <p style={{ fontSize: '.75rem', color: 'var(--muted)' }}>{game.tagline}</p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 24, padding: '16px', borderRadius: 14,
        background: 'var(--accent-dim)', border: '1px solid var(--accent-glow)',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '.8rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>Stay tuned</p>
        <p style={{ fontSize: '.72rem', color: 'var(--muted)' }}>New games drop every few weeks. Play CIPHER daily to be the first to unlock them.</p>
      </div>
    </div>
  );
}
