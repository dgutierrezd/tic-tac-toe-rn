import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { BOARD_PADDING, CELL_GAP } from '../constants/theme';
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
  const mountScale = useSharedValue(0.88);
  const mountOpacity = useSharedValue(0);

  React.useEffect(() => {
    mountScale.value = withSpring(1, { damping: 14, stiffness: 160, mass: 1 });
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
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    padding: BOARD_PADDING,
    gap: CELL_GAP,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    gap: CELL_GAP,
  },
});
