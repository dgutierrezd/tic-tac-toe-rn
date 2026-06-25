import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AI_MOVE_DELAY_MS,
  AI_PLAYER,
  HUMAN_PLAYER,
  PLAYER_X,
} from '../constants/game';
import { Board, BoardSize, Difficulty, GamePhase, Scores, WinResult } from '../types';
import { getAIMove } from '../utils/aiUtils';
import { checkWinner, createEmptyBoard, isBoardFull } from '../utils/boardUtils';

interface GameState {
  board: Board;
  phase: GamePhase;
  winner: WinResult | null;
  currentPlayer: 'X' | 'O';
  scores: Scores;
}

interface UseGameStateReturn extends GameState {
  isAIThinking: boolean;
  handleCellPress: (row: number, col: number) => void;
  resetGame: () => void;
  resetScores: () => void;
}

export function useGameState(
  boardSize: BoardSize,
  difficulty: Difficulty,
): UseGameStateReturn {
  const aiTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const makeInitialState = useCallback(
    (): GameState => ({
      board: createEmptyBoard(boardSize),
      phase: 'playing',
      winner: null,
      currentPlayer: PLAYER_X,
      scores: { human: 0, ai: 0, draws: 0 },
    }),
    [boardSize],
  );

  const [state, setState] = useState<GameState>(makeInitialState);

  // Clear AI timer on unmount
  useEffect(() => {
    return () => {
      if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
    };
  }, []);

  // Trigger AI move whenever it becomes the AI's turn
  useEffect(() => {
    if (state.phase !== 'playing' || state.currentPlayer !== AI_PLAYER) return;

    aiTimerRef.current = setTimeout(() => {
      setState((prev) => {
        if (prev.phase !== 'playing' || prev.currentPlayer !== AI_PLAYER) {
          return prev;
        }

        const [r, c] = getAIMove(prev.board, boardSize, difficulty);
        const nextBoard = prev.board.map((row) => [...row]);
        nextBoard[r][c] = AI_PLAYER;

        const winResult = checkWinner(nextBoard, boardSize);
        const boardFull = isBoardFull(nextBoard);

        let phase: GamePhase = 'playing';
        const scoresDelta = { ...prev.scores };

        if (winResult) {
          phase = 'ai_won';
          scoresDelta.ai += 1;
        } else if (boardFull) {
          phase = 'draw';
          scoresDelta.draws += 1;
        }

        return {
          ...prev,
          board: nextBoard,
          phase,
          winner: winResult,
          currentPlayer: HUMAN_PLAYER,
          scores: scoresDelta,
        };
      });
    }, AI_MOVE_DELAY_MS);
  }, [state.phase, state.currentPlayer, boardSize, difficulty]);

  const handleCellPress = useCallback(
    (row: number, col: number) => {
      setState((prev) => {
        if (
          prev.phase !== 'playing' ||
          prev.currentPlayer !== HUMAN_PLAYER ||
          prev.board[row][col] !== null
        ) {
          return prev;
        }

        const nextBoard = prev.board.map((r) => [...r]);
        nextBoard[row][col] = HUMAN_PLAYER;

        const winResult = checkWinner(nextBoard, boardSize);
        const boardFull = isBoardFull(nextBoard);

        let phase: GamePhase = 'playing';
        const scoresDelta = { ...prev.scores };

        if (winResult) {
          phase = 'human_won';
          scoresDelta.human += 1;
        } else if (boardFull) {
          phase = 'draw';
          scoresDelta.draws += 1;
        }

        return {
          ...prev,
          board: nextBoard,
          phase,
          winner: winResult,
          currentPlayer: AI_PLAYER,
          scores: scoresDelta,
        };
      });
    },
    [boardSize],
  );

  const resetGame = useCallback(() => {
    if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
    setState((prev) => ({
      ...makeInitialState(),
      scores: prev.scores,
    }));
  }, [makeInitialState]);

  const resetScores = useCallback(() => {
    if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
    setState(makeInitialState());
  }, [makeInitialState]);

  // Derive isAIThinking from current state — no async setState race possible
  const isAIThinking = state.phase === 'playing' && state.currentPlayer === AI_PLAYER;

  return {
    ...state,
    isAIThinking,
    handleCellPress,
    resetGame,
    resetScores,
  };
}
