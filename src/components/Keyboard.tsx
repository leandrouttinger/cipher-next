'use client';

import { useEffect, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import type { LetterState } from '@/types';

const ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['ENTER','Z','X','C','V','B','N','M','⌫'],
];

const BG: Record<LetterState, string> = {
  correct: 'var(--correct)',
  present: 'var(--present)',
  absent:  'var(--absent)',
  active:  'var(--surface3)',
  empty:   'var(--surface3)',
};
const COLOR: Record<LetterState, string> = {
  correct: '#000',
  present: '#000',
  absent:  'var(--muted2)',
  active:  'var(--foreground)',
  empty:   'var(--foreground)',
};

export default function Keyboard() {
  const add    = useGameStore(s => s.addLetter);
  const remove = useGameStore(s => s.removeLetter);
  const submit = useGameStore(s => s.submitGuess);
  const keys   = useGameStore(s => s.keyStates);

  const handleKey = useCallback((key: string) => {
    if (key === 'ENTER') submit();
    else if (key === '⌫' || key === 'BACKSPACE') remove();
    else if (/^[A-Za-z]$/.test(key)) add(key.toUpperCase());
  }, [add, remove, submit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKey(e.key.toUpperCase());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleKey]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '6px 10px 10px', userSelect: 'none' }}>
      {ROWS.map((row, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
          {row.map(key => {
            const state = keys[key] ?? 'empty';
            const wide = key === 'ENTER' || key === '⌫';
            return (
              <button
                key={key}
                onPointerDown={(e) => { e.preventDefault(); handleKey(key); }}
                style={{
                  width: wide ? 54 : 36, height: 52,
                  borderRadius: 8,
                  background: BG[state],
                  color: COLOR[state],
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: wide ? '.6rem' : '.88rem',
                  fontWeight: 800,
                  fontFamily: 'inherit',
                  letterSpacing: wide ? '.06em' : '.04em',
                  transition: 'background 0.15s, color 0.15s',
                  WebkitTapHighlightColor: 'transparent',
                  flexShrink: 0,
                }}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
