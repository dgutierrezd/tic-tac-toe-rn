import { DIFFICULTY_LEVELS, BOARD_SIZES } from '../constants/game';

export type CellValue = 'X' | 'O' | null;
export type Board = CellValue[][];

export type Difficulty = (typeof DIFFICULTY_LEVELS)[number];
export type BoardSize = (typeof BOARD_SIZES)[number];

export type WinLineType = 'row' | 'col' | 'diag' | 'anti-diag';

export interface WinResult {
  winner: 'X' | 'O';
  /** Ordered list of [row, col] cells forming the winning line */
  cells: ReadonlyArray<readonly [number, number]>;
  type: WinLineType;
}

export interface Scores {
  human: number;
  ai: number;
  draws: number;
}

export interface GameSettings {
  boardSize: BoardSize;
  difficulty: Difficulty;
}

export type GamePhase =
  | 'idle'
  | 'playing'
  | 'human_won'
  | 'ai_won'
  | 'draw';
