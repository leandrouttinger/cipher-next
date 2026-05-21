'use client';

import { useGameStore } from '@/store/gameStore';
import type { GuessRow } from '@/types';
import { getDayNumber } from '@/lib/words';

function buildShareText(rows: GuessRow[], status: string) {
  const day = getDayNumber();
  const solved = rows.filter(r => r.submitted).length;
  const header = `CIPHER #${day} ${status === 'won' ? solved : 'X'}/6`;
  const grid = rows
    .filter(r => r.submitted)
    .map(r => r.tiles.map(t =>
      t.state === 'correct' ? '🟩' : t.state === 'present' ? '🟨' : '⬛'
    ).join(''))
    .join('\n');
  return `${header}\n\n${grid}\n\nplay.cipher.game`;
}

export default function ResultModal() {
  const { rows, status, answer, stats, showResult, dismissResult, dayNumber } = useGameStore();
  if (!showResult) return null;

  const won     = status === 'won';
  const solved  = rows.filter(r => r.submitted).length;
  const total   = stats.played;
  const winPct  = total > 0 ? Math.round((stats.wins / total) * 100) : 0;

  function share() {
    const text = buildShareText(rows, status);
    if (navigator.share) { navigator.share({ text }).catch(() => {}); }
    else { navigator.clipboard?.writeText(text); }
  }

  return (
    <div
      onClick={dismissResult}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        zIndex: 50, backdropFilter: 'blur(4px)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="slide-up"
        style={{
          background: 'var(--surface)', borderRadius: '20px 20px 0 0',
          padding: '24px 20px 32px', width: '100%', maxWidth: 420,
          border: '1px solid var(--border)', borderBottom: 'none',
        }}
      >
        {/* Handle */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border-strong)', margin: '0 auto 20px' }} />

        {/* Outcome */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: won ? 'var(--correct-bg)' : 'rgba(255,255,255,0.05)',
            border: `2px solid ${won ? 'var(--correct)' : 'var(--border-strong)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {won
                ? <polyline points="4,12 10,18 20,6" stroke="var(--correct)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                : <><line x1="6" y1="6" x2="18" y2="18" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" /><line x1="18" y1="6" x2="6" y2="18" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" /></>
              }
            </svg>
          </div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--foreground)', marginBottom: 4 }}>
            {won ? (solved === 1 ? 'Genius!' : solved <= 3 ? 'Impressive!' : 'Decoded!') : 'Game Over'}
          </h2>
          {won
            ? <p style={{ color: 'var(--muted)', fontSize: '.85rem' }}>Solved in {solved} {solved === 1 ? 'guess' : 'guesses'}</p>
            : <p style={{ color: 'var(--muted)', fontSize: '.85rem' }}>The word was <strong style={{ color: 'var(--foreground)' }}>{answer}</strong></p>
          }
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { label: 'Played',    value: total },
            { label: 'Win %',     value: `${winPct}%` },
            { label: 'Streak',    value: stats.currentStreak },
            { label: 'Best',      value: stats.maxStreak },
          ].map(({ label, value }) => (
            <div key={label} style={{
              flex: 1, textAlign: 'center', padding: '12px 4px',
              background: 'var(--surface2)', borderRadius: 10, border: '1px solid var(--border)',
            }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--foreground)' }}>{value}</div>
              <div style={{ fontSize: '.6rem', color: 'var(--muted2)', marginTop: 2, fontWeight: 600, letterSpacing: '.04em' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <button
          onClick={share}
          style={{
            width: '100%', padding: '14px', borderRadius: 12, border: 'none',
            background: 'var(--accent)', color: '#000',
            fontSize: '.9rem', fontWeight: 800, fontFamily: 'inherit',
            cursor: 'pointer', letterSpacing: '.04em',
            boxShadow: '0 4px 20px var(--accent-glow)',
          }}
        >
          Share Result
        </button>

        <button
          onClick={dismissResult}
          style={{
            width: '100%', padding: '12px', marginTop: 8, borderRadius: 12,
            background: 'none', border: '1px solid var(--border)',
            color: 'var(--muted)', fontSize: '.85rem', fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
