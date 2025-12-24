export interface Card {
  id: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export enum GameState {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  WON = 'WON',
}

export interface GameStats {
  moves: number;
  timeElapsed: number;
  bestTime: number | null;
}