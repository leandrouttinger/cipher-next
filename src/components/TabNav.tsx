'use client';

import type { Tab } from '@/types';
import { useGameStore } from '@/store/gameStore';

interface NavItem {
  id: Tab;
  label: string;
  icon: React.FC<{ active: boolean }>;
}

function PlayIcon({ active }: { active: boolean }) {
  const c = active ? 'var(--accent)' : 'var(--muted2)';
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <polygon points="5,3 19,12 5,21" fill={c} />
    </svg>
  );
}

function LeaderIcon({ active }: { active: boolean }) {
  const c = active ? 'var(--accent)' : 'var(--muted2)';
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <rect x="8" y="12" width="4" height="9" rx="1" fill={active ? 'var(--accent)' : 'none'} stroke={c} />
      <rect x="2" y="16" width="4" height="5" rx="1" fill={active ? 'var(--accent)' : 'none'} stroke={c} />
      <rect x="14" y="8" width="4" height="13" rx="1" fill={active ? 'var(--accent)' : 'none'} stroke={c} />
      <rect x="20" y="4" width="4" height="17" rx="1" fill={active ? 'var(--accent)' : 'none'} stroke={c} />
    </svg>
  );
}

function NewsIcon({ active }: { active: boolean }) {
  const c = active ? 'var(--accent)' : 'var(--muted2)';
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="7" y1="9" x2="17" y2="9" />
      <line x1="7" y1="13" x2="14" y2="13" />
      <line x1="7" y1="17" x2="11" y2="17" />
    </svg>
  );
}

function MoreIcon({ active }: { active: boolean }) {
  const c = active ? 'var(--accent)' : 'var(--muted2)';
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

const NAV: NavItem[] = [
  { id: 'play',        label: 'Play',    icon: PlayIcon    },
  { id: 'leaderboard', label: 'Ranking', icon: LeaderIcon  },
  { id: 'daily',       label: 'Daily',   icon: NewsIcon    },
  { id: 'more',        label: 'More',    icon: MoreIcon    },
];

export default function TabNav() {
  const activeTab = useGameStore(s => s.activeTab);
  const setTab    = useGameStore(s => s.setTab);

  return (
    <nav style={{
      display: 'flex',
      borderTop: '1px solid var(--border)',
      background: 'var(--background)',
      flexShrink: 0,
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {NAV.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button key={id} onClick={() => setTab(id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', gap: 3, padding: '10px 0 8px',
            background: 'none', border: 'none', cursor: 'pointer',
            color: active ? 'var(--accent)' : 'var(--muted2)',
            transition: 'color 0.15s',
            position: 'relative',
          }}>
            {active && (
              <div style={{
                position: 'absolute', top: 0, left: '20%', right: '20%',
                height: 2, background: 'var(--accent)',
                borderRadius: '0 0 2px 2px',
                boxShadow: '0 0 8px var(--accent-glow)',
              }} />
            )}
            <Icon active={active} />
            <span style={{ fontSize: '.58rem', fontWeight: active ? 700 : 500, letterSpacing: '.04em' }}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
