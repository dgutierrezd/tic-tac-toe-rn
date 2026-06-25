import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION } from '../constants/game';
import { COLORS } from '../constants/theme';
import { WinResult } from '../types';

interface WinLineProps {
  winResult: WinResult;
  cellSize: number;
  cellGap: number;
  boardPadding: number;
}

function getCellCenter(
  row: number,
  col: number,
  cellSize: number,
  cellGap: number,
  boardPadding: number,
): { x: number; y: number } {
  const step = cellSize + cellGap;
  return {
    x: boardPadding + col * step + cellSize / 2,
    y: boardPadding + row * step + cellSize / 2,
  };
}

export default function WinLine({
  winResult,
  cellSize,
  cellGap,
  boardPadding,
}: WinLineProps) {
  const progress = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(ANIMATION.celebrationDelay, withTiming(1, { duration: 60 }));
    progress.value = withDelay(
      ANIMATION.celebrationDelay,
      withTiming(1, { duration: ANIMATION.winLine }),
    );
  }, []);

  const firstCell = winResult.cells[0];
  const lastCell = winResult.cells[winResult.cells.length - 1];

  const start = getCellCenter(firstCell[0], firstCell[1], cellSize, cellGap, boardPadding);
  const end = getCellCenter(lastCell[0], lastCell[1], cellSize, cellGap, boardPadding);

  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  const centerX = (start.x + end.x) / 2;
  const centerY = (start.y + end.y) / 2;

  const lineThickness = Math.max(5, Math.round(cellSize * 0.08));
  const lineOverhang = Math.round(cellSize * 0.25);
  const totalLength = length + lineOverhang * 2;

  const lineStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: centerX - totalLength / 2 },
      { translateY: centerY - lineThickness / 2 },
      { rotate: `${angle}deg` },
      { scaleX: progress.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Animated.View
        style={[
          styles.line,
          {
            width: totalLength,
            height: lineThickness,
            borderRadius: lineThickness / 2,
            backgroundColor: COLORS.win.line,
          },
          lineStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
