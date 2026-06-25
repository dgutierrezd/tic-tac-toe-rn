import {
  MINIMAX_MAX_DEPTH,
  MEDIUM_RANDOM_PROBABILITY,
  AI_PLAYER,
  HUMAN_PLAYER,
} from '../constants/game';
import { Board, CellValue, Difficulty } from '../types';
import {
  checkWinner,
  cloneBoard,
  getEmptyCells,
  isBoardFull,
} from './boardUtils';

// --- Heuristic evaluation (used when depth limit is reached) ---

/**
 * Score a single line of N cells.
 * Lines with only AI marks score positively; only human marks score negatively.
 */
function scoreLine(line: CellValue[], aiMark: CellValue, humanMark: CellValue): number {
  const aiCount = line.filter((c) => c === aiMark).length;
  const humanCount = line.filter((c) => c === humanMark).length;

  if (aiCount > 0 && humanCount > 0) return 0;
  if (aiCount > 0) return Math.pow(10, aiCount);
  if (humanCount > 0) return -Math.pow(10, humanCount);
  return 0;
}

function evaluateBoard(
  board: Board,
  size: number,
  aiMark: CellValue,
  humanMark: CellValue,
): number {
  let score = 0;

  // Rows
  for (let r = 0; r < size; r++) {
    score += scoreLine(board[r], aiMark, humanMark);
  }

  // Columns
  for (let c = 0; c < size; c++) {
    score += scoreLine(
      board.map((row) => row[c]),
      aiMark,
      humanMark,
    );
  }

  // Main diagonal
  score += scoreLine(
    Array.from({ length: size }, (_, i) => board[i][i]),
    aiMark,
    humanMark,
  );

  // Anti-diagonal
  score += scoreLine(
    Array.from({ length: size }, (_, i) => board[i][size - 1 - i]),
    aiMark,
    humanMark,
  );

  // Center bonus — controlling the centre is strategically valuable
  const center = Math.floor(size / 2);
  if (board[center][center] === aiMark) score += 3;
  if (board[center][center] === humanMark) score -= 3;

  return score;
}

// --- Minimax with alpha-beta pruning ---

function minimax(
  board: Board,
  size: number,
  depth: number,
  maxDepth: number,
  isMaximising: boolean,
  alpha: number,
  beta: number,
  aiMark: CellValue,
  humanMark: CellValue,
): number {
  const winResult = checkWinner(board, size);

  if (winResult) {
    // Reward/penalise faster wins/losses (depth subtracted to prefer quicker wins)
    const magnitude = (size * size + 1 - depth) * 100;
    return winResult.winner === aiMark ? magnitude : -magnitude;
  }

  if (isBoardFull(board)) return 0;

  if (depth >= maxDepth) {
    return evaluateBoard(board, size, aiMark, humanMark);
  }

  const emptyCells = getEmptyCells(board);

  if (isMaximising) {
    let best = -Infinity;
    for (const [r, c] of emptyCells) {
      board[r][c] = aiMark;
      const score = minimax(
        board, size, depth + 1, maxDepth, false, alpha, beta, aiMark, humanMark,
      );
      board[r][c] = null;
      best = Math.max(best, score);
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break; // Beta cut-off
    }
    return best;
  } else {
    let best = Infinity;
    for (const [r, c] of emptyCells) {
      board[r][c] = humanMark;
      const score = minimax(
        board, size, depth + 1, maxDepth, true, alpha, beta, aiMark, humanMark,
      );
      board[r][c] = null;
      best = Math.min(best, score);
      beta = Math.min(beta, best);
      if (beta <= alpha) break; // Alpha cut-off
    }
    return best;
  }
}

function findBestMove(
  board: Board,
  size: number,
  maxDepth: number,
  aiMark: CellValue,
  humanMark: CellValue,
): readonly [number, number] {
  const emptyCells = getEmptyCells(board);
  let bestScore = -Infinity;
  let bestMove = emptyCells[0];

  const workingBoard = cloneBoard(board);

  for (const [r, c] of emptyCells) {
    workingBoard[r][c] = aiMark;
    const score = minimax(
      workingBoard, size, 0, maxDepth, false, -Infinity, Infinity, aiMark, humanMark,
    );
    workingBoard[r][c] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMove = [r, c] as const;
    }
  }

  return bestMove;
}

function randomCell(cells: ReadonlyArray<readonly [number, number]>): readonly [number, number] {
  return cells[Math.floor(Math.random() * cells.length)];
}

/**
 * Returns the AI's chosen [row, col] move given the current board and difficulty.
 */
export function getAIMove(
  board: Board,
  size: number,
  difficulty: Difficulty,
): readonly [number, number] {
  const emptyCells = getEmptyCells(board);
  const workingBoard = cloneBoard(board);
  const maxDepth = MINIMAX_MAX_DEPTH[difficulty][size];

  if (difficulty === 'Easy') {
    // Always check for an immediate winning move, otherwise play randomly
    for (const [r, c] of emptyCells) {
      workingBoard[r][c] = AI_PLAYER;
      if (checkWinner(workingBoard, size)) return [r, c] as const;
      workingBoard[r][c] = null;
    }
    return randomCell(emptyCells);
  }

  if (difficulty === 'Medium') {
    // Win immediately if possible
    for (const [r, c] of emptyCells) {
      workingBoard[r][c] = AI_PLAYER;
      if (checkWinner(workingBoard, size)) return [r, c] as const;
      workingBoard[r][c] = null;
    }
    // Block the human from winning immediately
    for (const [r, c] of emptyCells) {
      workingBoard[r][c] = HUMAN_PLAYER;
      if (checkWinner(workingBoard, size)) return [r, c] as const;
      workingBoard[r][c] = null;
    }
    // Random noise to keep Medium beatable
    if (Math.random() < MEDIUM_RANDOM_PROBABILITY) {
      return randomCell(emptyCells);
    }
  }

  // Hard (and Medium fallthrough): full minimax with alpha-beta
  return findBestMove(workingBoard, size, maxDepth, AI_PLAYER, HUMAN_PLAYER);
}
