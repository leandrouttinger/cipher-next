export type LetterState = 'correct' | 'present' | 'absent' | 'empty' | 'active';
export type GameStatus = 'playing' | 'won' | 'lost';
export type Tab = 'play' | 'leaderboard' | 'daily' | 'more';

export interface TileData {
  letter: string;
  state: LetterState;
}

export interface GuessRow {
  tiles: TileData[];
  submitted: boolean;
}

export interface KeyState {
  [key: string]: LetterState | undefined;
}

export interface GameStats {
  played: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  distribution: Record<number, number>;
  lastPlayed: string | null;
  lastWon: string | null;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  country: string;
  streak: number;
  avgGuesses: number;
  wins: number;
  trend: 'up' | 'down' | 'stable';
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  category: string;
  url: string;
  publishedAt: string;
  imageUrl?: string;
  excerpt?: string;
}
