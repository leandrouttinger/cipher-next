import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GuessRow, KeyState, GameStatus, GameStats, Tab, TileData, LetterState } from '@/types';
import { getTodaysWord, getDayNumber, isValidWord } from '@/lib/words';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

function buildKeyState(rows: GuessRow[]): KeyState {
  const state: KeyState = {};
  for (const row of rows) {
    if (!row.submitted) continue;
    for (const tile of row.tiles) {
      const prev = state[tile.letter];
      const s = tile.state;
      if (s === 'correct') { state[tile.letter] = 'correct'; continue; }
      if (s === 'present' && prev !== 'correct') { state[tile.letter] = 'present'; continue; }
      if (s === 'absent' && !prev) state[tile.letter] = 'absent';
    }
  }
  return state;
}

function evaluateGuess(guess: string, answer: string): GuessRow {
  const tiles: TileData[] = Array.from({ length: WORD_LENGTH }, (_, i) => ({
    letter: guess[i],
    state: 'absent' as LetterState,
  }));
  const used = Array(WORD_LENGTH).fill(false);

  // Pass 1: correct
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      tiles[i] = { letter: guess[i], state: 'correct' };
      used[i] = true;
    }
  }
  // Pass 2: present
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (tiles[i].state === 'correct') continue;
    for (let j = 0; j < WORD_LENGTH; j++) {
      if (!used[j] && guess[i] === answer[j]) {
        tiles[i] = { letter: guess[i], state: 'present' };
        used[j] = true;
        break;
      }
    }
  }
  return { tiles, submitted: true };
}

function defaultStats(): GameStats {
  return { played: 0, wins: 0, currentStreak: 0, maxStreak: 0, distribution: {}, lastPlayed: null, lastWon: null };
}

function emptyRows(): GuessRow[] {
  return Array.from({ length: MAX_GUESSES }, () => ({
    tiles: Array.from({ length: WORD_LENGTH }, () => ({ letter: '', state: 'empty' as const })),
    submitted: false,
  }));
}

interface GameState {
  // Game
  answer: string;
  dayNumber: number;
  rows: GuessRow[];
  currentRow: number;
  currentInput: string;
  status: GameStatus;
  keyStates: KeyState;
  shake: boolean;
  showResult: boolean;
  toast: string | null;
  // Stats
  stats: GameStats;
  // UI
  activeTab: Tab;
  // Actions
  addLetter: (letter: string) => void;
  removeLetter: () => void;
  submitGuess: () => void;
  resetShake: () => void;
  dismissResult: () => void;
  dismissToast: () => void;
  setTab: (tab: Tab) => void;
  initGame: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      answer: getTodaysWord(),
      dayNumber: getDayNumber(),
      rows: emptyRows(),
      currentRow: 0,
      currentInput: '',
      status: 'playing',
      keyStates: {},
      shake: false,
      showResult: false,
      toast: null,
      stats: defaultStats(),
      activeTab: 'play',

      initGame() {
        const today = new Date().toDateString();
        const answer = getTodaysWord();
        const dayNumber = getDayNumber();
        const { stats } = get();

        if (stats.lastPlayed === today) return; // already played today

        set({ answer, dayNumber, rows: emptyRows(), currentRow: 0, currentInput: '', status: 'playing', keyStates: {}, showResult: false, toast: null });
      },

      addLetter(letter) {
        const { status, currentInput, currentRow } = get();
        if (status !== 'playing') return;
        if (currentInput.length >= WORD_LENGTH) return;
        const next = currentInput + letter;
        const rows = [...get().rows];
        rows[currentRow] = {
          ...rows[currentRow],
          tiles: Array.from({ length: WORD_LENGTH }, (_, i) => ({
            letter: next[i] ?? '',
            state: i < next.length ? 'active' : 'empty',
          })),
        };
        set({ currentInput: next, rows });
      },

      removeLetter() {
        const { status, currentInput, currentRow } = get();
        if (status !== 'playing' || !currentInput.length) return;
        const next = currentInput.slice(0, -1);
        const rows = [...get().rows];
        rows[currentRow] = {
          ...rows[currentRow],
          tiles: Array.from({ length: WORD_LENGTH }, (_, i) => ({
            letter: next[i] ?? '',
            state: i < next.length ? 'active' : 'empty',
          })),
        };
        set({ currentInput: next, rows });
      },

      submitGuess() {
        const { status, currentInput, currentRow, answer, rows, stats } = get();
        if (status !== 'playing') return;
        if (currentInput.length < WORD_LENGTH) { set({ shake: true, toast: 'Not enough letters' }); return; }
        if (!isValidWord(currentInput)) { set({ shake: true, toast: 'Not in word list' }); return; }

        const evaluated = evaluateGuess(currentInput, answer);
        const newRows = [...rows];
        newRows[currentRow] = evaluated;
        const newKeyStates = buildKeyState(newRows);
        const won = evaluated.tiles.every(t => t.state === 'correct');
        const lost = !won && currentRow === MAX_GUESSES - 1;
        const newStatus: GameStatus = won ? 'won' : lost ? 'lost' : 'playing';
        const today = new Date().toDateString();

        let newStats = { ...stats };
        if (won || lost) {
          newStats.played++;
          newStats.lastPlayed = today;
          if (won) {
            newStats.wins++;
            newStats.lastWon = today;
            newStats.currentStreak = (stats.lastWon === new Date(Date.now() - 86400000).toDateString())
              ? stats.currentStreak + 1 : 1;
            newStats.maxStreak = Math.max(newStats.currentStreak, stats.maxStreak);
            const guessNum = currentRow + 1;
            newStats.distribution = { ...stats.distribution, [guessNum]: (stats.distribution[guessNum] ?? 0) + 1 };
          } else {
            newStats.currentStreak = 0;
          }
        }

        set({
          rows: newRows,
          currentRow: currentRow + 1,
          currentInput: '',
          keyStates: newKeyStates,
          status: newStatus,
          showResult: won || lost,
          stats: newStats,
          toast: null,
        });
      },

      resetShake() { set({ shake: false }); },
      dismissResult() { set({ showResult: false }); },
      dismissToast() { set({ toast: null }); },
      setTab(tab) { set({ activeTab: tab }); },
    }),
    {
      name: 'cipher-game',
      partialize: (s) => ({ stats: s.stats }),
    }
  )
);
