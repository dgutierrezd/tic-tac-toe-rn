import { BoardSize, Difficulty } from '../types';

export type RootStackParamList = {
  Home: undefined;
  Game: {
    boardSize: BoardSize;
    difficulty: Difficulty;
  };
};
