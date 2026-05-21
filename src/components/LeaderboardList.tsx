'use client';

import type { LeaderboardEntry } from '@/types';
import { useGameStore } from '@/store/gameStore';

const DEMO: LeaderboardEntry[] = [
  { rank: 1, name: 'Alex M.',  country: 'CH', streak: 64, avgGuesses: 3.1, wins: 184, trend: 'up'     },
  { rank: 2, name: 'Sara K.',  country: 'CH', streak: 41, avgGuesses: 3.3, wins: 120, trend: 'up'     },
  { rank: 3, name: 'Luca B.',  country: 'IT', streak: 28, avgGuesses: 3.5, wins:  84, trend: 'down'   },
  { rank: 4, name: 'Nina W.',  country: 'DE', streak: 22, avgGuesses: 3.6, wins:  72, trend: 'up'     },
  { rank: 5, name: 'Tom R.',   country: 'CH', streak: 19, avgGuesses: 3.6, wins:  55, trend: 'stable' },
  { rank: 6, name: 'Mia C.',   country: 'FR', streak: 15, avgGuesses: 3.7, wins:  49, trend: 'down'   },
  { rank: 7, name: 'James P.', country: 'GB', streak: 12, avgGuesses: 3.8, wins:  41, trend: 'up'     },
  { rank: 8, name: 'Elena S.', country: 'AT', streak: 10, avgGuesses: 3.9, wins:  38, trend: 'stable' },
];

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up')   return <span style={{ color: '#22c55e', fontSize: '.7rem', fontWeight: 800 }}>▲</span>;
  if (trend === 'down') return <span style={{ color: '#f87171', fontSize: '.7rem', fontWeight: 800 }}>▼</span>;
  return <span style={{ color: 'var(--muted2)', fontSize: '.7rem', fontWeight: 800 }}>—</span>;
}

function RankBadge({ rank }: { rank: number }) {
  const colors: Record<number, string> = { 1: '#FFD700', 2: '#C0C0C0', 3: '#CD7F32' };
  const color = colors[rank] ?? 'var(--muted2)';
  return (
    <div style={{
      width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
      background: rank <= 3 ? `${color}22` : 'var(--surface3)',
      border: `1.5px solid ${rank <= 3 ? color : 'var(--border)'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '.7rem', fontWeight: 900, color: rank <= 3 ? color : 'var(--muted)',
    }}>
      {rank}
    </div>
  );
}

export default function LeaderboardList() {
  const stats = useGameStore(s => s.stats);
  const total = stats.played;
  const winPct = total > 0 ? Math.round((stats.wins / total) * 100) : 0;

  return (
    <div style={{ padding: '16px 16px 24px', overflowY: 'auto', flex: 1 }}>

      {/* Your stats */}
      <div style={{
        background: 'var(--accent-dim)', border: '1px solid var(--accent-glow)',
        borderRadius: 14, padding: '14px 16px', marginBottom: 20,
      }}>
        <p style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.08em', color: 'var(--accent)', marginBottom: 10 }}>
          YOUR STATS
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { label: 'Played',  value: total },
            { label: 'Win %',   value: `${winPct}%` },
            { label: 'Streak',  value: stats.currentStreak },
            { label: 'Best',    value: stats.maxStreak },
          ].map(({ label, value }) => (
            <div key={label} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--foreground)' }}>{value}</div>
              <div style={{ fontSize: '.6rem', color: 'var(--muted2)', fontWeight: 600 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Global leaderboard */}
      <p style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.08em', color: 'var(--muted2)', marginBottom: 10 }}>
        GLOBAL RANKING
      </p>
      <div style={{ borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
        {DEMO.map((entry, i) => (
          <div key={entry.rank} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '12px 14px',
            background: i % 2 === 0 ? 'var(--surface)' : 'var(--surface2)',
            borderBottom: i < DEMO.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <RankBadge rank={entry.rank} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '.88rem', fontWeight: 700, color: 'var(--foreground)' }}>{entry.name}</div>
              <div style={{ fontSize: '.65rem', color: 'var(--muted2)' }}>
                {entry.country} · {entry.streak}d streak
              </div>
            </div>
            <TrendIcon trend={entry.trend} />
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '.82rem', fontWeight: 800, color: 'var(--accent)' }}>Ø {entry.avgGuesses}</div>
              <div style={{ fontSize: '.6rem', color: 'var(--muted2)' }}>{entry.wins}W</div>
            </div>
          </div>
        ))}
        <div style={{
          padding: '8px 14px', textAlign: 'center',
          background: 'var(--surface3)', borderTop: '1px solid var(--border)',
        }}>
          <span style={{ fontSize: '.58rem', color: 'var(--muted2)', fontWeight: 600 }}>
            Demo data · Live rankings at launch
          </span>
        </div>
      </div>
    </div>
  );
}
