'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import Header from './Header';
import TabNav from './TabNav';
import GameBoard from './GameBoard';
import Keyboard from './Keyboard';
import Toast from './Toast';
import ResultModal from './ResultModal';
import LeaderboardList from './LeaderboardList';
import DailyNews from './DailyNews';
import MoreGames from './MoreGames';

function PlayTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflowY: 'auto' }}>
        <GameBoard />
      </div>
      <Keyboard />
    </div>
  );
}

export default function AppShell() {
  const activeTab = useGameStore(s => s.activeTab);
  const initGame  = useGameStore(s => s.initGame);

  useEffect(() => { initGame(); }, [initGame]);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100dvh', maxWidth: 480,
      margin: '0 auto', overflow: 'hidden',
      position: 'relative',
      background: 'var(--background)',
    }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        <Toast />
        {activeTab === 'play'        && <PlayTab />}
        {activeTab === 'leaderboard' && <LeaderboardList />}
        {activeTab === 'daily'       && <DailyNews />}
        {activeTab === 'more'        && <MoreGames />}
      </main>

      <TabNav />
      <ResultModal />
    </div>
  );
}
