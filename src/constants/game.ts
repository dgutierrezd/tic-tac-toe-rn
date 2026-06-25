export const PLAYER_X = 'X' as const;
export const PLAYER_O = 'O' as const;

export const BOARD_SIZES = [3, 4, 5] as const;
export const DEFAULT_BOARD_SIZE = 3 as const;

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'] as const;
export const DEFAULT_DIFFICULTY = 'Medium' as const;

export const HUMAN_PLAYER = PLAYER_X;
export const AI_PLAYER = PLAYER_O;

// Minimal delay so the human's move renders before the computer responds
export const AI_MOVE_DELAY_MS = 80;

// Animation durations (ms)
export const ANIMATION = {
  cellEntrance: 350,
  winLine: 450,
  statusFade: 250,
  boardReset: 300,
  scoreFlip: 200,
  buttonPress: 100,
  celebrationDelay: 400,
} as const;

// Minimax max depths per difficulty × board size
// Higher depth = smarter but slower AI
export const MINIMAX_MAX_DEPTH: Record<string, Record<number, number>> = {
  Easy: { 3: 1, 4: 1, 5: 1 },
  Medium: { 3: 4, 4: 3, 5: 2 },
  Hard: { 3: 9, 4: 6, 5: 4 },
};

// On Easy, probability [0–1] the AI plays the best move vs a random one
export const EASY_OPTIMAL_PROBABILITY = 0.0;
// On Medium, probability it plays optimally after checking immediate threats
export const MEDIUM_RANDOM_PROBABILITY = 0.25;
