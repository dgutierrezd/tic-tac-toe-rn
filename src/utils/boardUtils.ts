import { Board, CellValue, WinResult } from '../types';

export function createEmptyBoard(size: number): Board {
  return Array.from({ length: size }, () => Array<CellValue>(size).fill(null));
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

export function isBoardFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}

export function getEmptyCells(board: Board): Array<readonly [number, number]> {
  const cells: Array<readonly [number, number]> = [];
  board.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell === null) cells.push([r, c] as const);
    });
  });
  return cells;
}

/**
 * Check all winning conditions for an NxN board.
 * Win condition: fill an entire row, column, or diagonal (N in a row).
 */
export function checkWinner(board: Board, size: number): WinResult | null {
  // Rows
  for (let r = 0; r < size; r++) {
    const first = board[r][0];
    if (first !== null && board[r].every((cell) => cell === first)) {
      return {
        winner: first,
        cells: Array.from({ length: size }, (_, c) => [r, c] as const),
        type: 'row',
      };
    }
  }

  // Columns
  for (let c = 0; c < size; c++) {
    const first = board[0][c];
    if (first !== null && board.every((row) => row[c] === first)) {
      return {
        winner: first,
        cells: Array.from({ length: size }, (_, r) => [r, c] as const),
        type: 'col',
      };
    }
  }

  // Main diagonal (top-left → bottom-right)
  const diagFirst = board[0][0];
  if (diagFirst !== null && board.every((row, i) => row[i] === diagFirst)) {
    return {
      winner: diagFirst,
      cells: Array.from({ length: size }, (_, i) => [i, i] as const),
      type: 'diag',
    };
  }

  // Anti-diagonal (top-right → bottom-left)
  const antiFirst = board[0][size - 1];
  if (
    antiFirst !== null &&
    board.every((row, i) => row[size - 1 - i] === antiFirst)
  ) {
    return {
      winner: antiFirst,
      cells: Array.from(
        { length: size },
        (_, i) => [i, size - 1 - i] as const,
      ),
      type: 'anti-diag',
    };
  }

  return null;
}
