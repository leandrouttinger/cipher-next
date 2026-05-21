'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';

export default function Toast() {
  const toast   = useGameStore(s => s.toast);
  const dismiss = useGameStore(s => s.dismissToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismiss, 1800);
    return () => clearTimeout(t);
  }, [toast, dismiss]);

  if (!toast) return null;

  return (
    <div className="pop-in" style={{
      position: 'absolute', top: 72, left: '50%', transform: 'translateX(-50%)',
      background: 'var(--foreground)', color: 'var(--background)',
      padding: '8px 18px', borderRadius: 10,
      fontSize: '.82rem', fontWeight: 700, letterSpacing: '.03em',
      whiteSpace: 'nowrap', zIndex: 100,
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
    }}>
      {toast}
    </div>
  );
}
