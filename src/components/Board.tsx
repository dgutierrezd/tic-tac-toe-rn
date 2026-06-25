import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  BOARD_BORDER_RADIUS,
  BOARD_PADDING,
  CELL_GAP,
  COLORS,
} from '../constants/theme';
import { Board as BoardType, WinResult } from '../types';
import Cell from './Cell';
import WinLine from './WinLine';

interface BoardProps {
  board: BoardType;
  boardSize: number;
  cellSize: number;
  winResult: WinResult | null;
  onCellPress: (row: number, col: number) => void;
  isDisabled: boolean;
}

export default function Board({
  board,
  boardSize,
  cellSize,
  winResult,
  onCellPress,
  isDisabled,
}: BoardProps) {
  const mountScale = useSharedValue(0.9);
  const mountOpacity = useSharedValue(0);

  React.useEffect(() => {
    mountScale.value = withSpring(1, { damping: 16, stiffness: 180, mass: 0.9 });
    mountOpacity.value = withSpring(1, { damping: 20, stiffness: 200 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: mountScale.value }],
    opacity: mountOpacity.value,
  }));

  const winCellSet = useMemo(() => {
    if (!winResult) return new Set<string>();
    return new Set(winResult.cells.map(([r, c]) => `${r}-${c}`));
  }, [winResult]);

  const boardPixelSize =
    BOARD_PADDING * 2 +
    boardSize * cellSize +
    (boardSize - 1) * CELL_GAP;

  return (
    <Animated.View
      style={[
        styles.board,
        { width: boardPixelSize, height: boardPixelSize },
        animatedStyle,
      ]}
    >
      {board.map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((cell, c) => (
            <Cell
              key={`${r}-${c}`}
              value={cell}
              onPress={() => onCellPress(r, c)}
              cellSize={cellSize}
              isWinCell={winCellSet.has(`${r}-${c}`)}
              isDisabled={isDisabled}
            />
          ))}
        </View>
      ))}

      {winResult && (
        <WinLine
          winResult={winResult}
          cellSize={cellSize}
          cellGap={CELL_GAP}
          boardPadding={BOARD_PADDING}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  board: {
    borderRadius: BOARD_BORDER_RADIUS,
    // The brown background shows through the gaps between cells = grid lines
    backgroundColor: COLORS.board.gridColor,
    padding: BOARD_PADDING,
    gap: CELL_GAP,
    // Thin outer border to frame the board
    borderWidth: 3,
    borderColor: COLORS.board.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    gap: CELL_GAP,
  },
});
