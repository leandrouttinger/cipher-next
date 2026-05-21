'use client';

import { useEffect, useState } from 'react';
import type { TileData } from '@/types';

const SIZE = 58;

const BG: Record<string, string> = {
  correct: 'var(--correct-bg)',
  present: 'var(--present-bg)',
  absent:  'var(--absent)',
  active:  'var(--surface2)',
  empty:   'transparent',
};

const BORDER: Record<string, string> = {
  correct: 'var(--correct)',
  present: 'var(--present)',
  absent:  'transparent',
  active:  'var(--border-strong)',
  empty:   'var(--border)',
};

const TEXT: Record<string, string> = {
  correct: 'var(--correct)',
  present: 'var(--present)',
  absent:  'var(--absent-text)',
  active:  'var(--foreground)',
  empty:   'transparent',
};

interface TileProps {
  data: TileData;
  delay?: number;
}

export default function Tile({ data, delay = 0 }: TileProps) {
  const [revealed, setRevealed] = useState(data.state === 'empty' || data.state === 'active');
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (data.state === 'correct' || data.state === 'present' || data.state === 'absent') {
      const t = setTimeout(() => {
        setFlipping(true);
        setTimeout(() => { setFlipping(false); setRevealed(true); }, 500);
      }, delay);
      return () => clearTimeout(t);
    } else {
      setRevealed(true);
    }
  }, [data.state, delay]);

  const displayState = revealed ? data.state : 'active';

  return (
    <div
      className={flipping ? 'tile-flip' : data.letter && !flipping && data.state === 'active' ? 'tile-bounce' : ''}
      style={{
        width: SIZE, height: SIZE,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 10,
        border: `2px solid ${BORDER[displayState]}`,
        background: BG[displayState],
        color: TEXT[displayState],
        fontSize: '1.4rem',
        fontWeight: 900,
        letterSpacing: '.04em',
        transition: 'border-color 0.1s, background 0.1s',
        userSelect: 'none',
      }}
    >
      {data.letter}
    </div>
  );
}
