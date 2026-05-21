'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import Tile from './Tile';

export default function GameBoard() {
  const rows   = useGameStore(s => s.rows);
  const shake  = useGameStore(s => s.shake);
  const reset  = useGameStore(s => s.resetShake);
  const current = useGameStore(s => s.currentRow);

  useEffect(() => {
    if (shake) { const t = setTimeout(reset, 500); return () => clearTimeout(t); }
  }, [shake, reset]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 0' }}>
      {rows.map((row, ri) => (
        <div
          key={ri}
          className={shake && ri === current ? 'shake' : ''}
          style={{ display: 'flex', gap: 6, justifyContent: 'center' }}
        >
          {row.tiles.map((tile, ti) => (
            <Tile key={ti} data={tile} delay={ti * 120} />
          ))}
        </div>
      ))}
    </div>
  );
}
