/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GameStats {
  wpm: number;
  cpm: number;
  accuracy: number;
  mistakes: number;
  combo: number;
  maxCombo: number;
  xp: number;
  level: number;
}

export type GameMode = 
  | 'classic' 
  | 'sentence' 
  | 'rush' 
  | 'accuracy' 
  | 'survival' 
  | 'hardcore' 
  | 'numbers' 
  | 'symbols';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface UserProgress {
  totalXp: number;
  bestWpm: number;
  bestAccuracy: number;
  rank: string;
  badges: string[];
  history: GameResult[];
  weakKeys: Record<string, number>;
}

export interface GameResult {
  date: string;
  mode: GameMode;
  wpm: number;
  accuracy: number;
  xpEarned: number;
}

export interface Settings {
  soundEnabled: boolean;
  theme: 'dark' | 'light';
  difficulty: Difficulty;
  fontSize: number;
  showKeyboard: boolean;
}
