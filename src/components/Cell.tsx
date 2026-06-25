import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION, PLAYER_X } from '../constants/game';
import { BORDER_RADIUS, COLORS, FONT_SIZES, FONT_WEIGHT } from '../constants/theme';
import { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  onPress: () => void;
  cellSize: number;
  isWinCell: boolean;
  isDisabled: boolean;
}

export default function Cell({
  value,
  onPress,
  cellSize,
  isWinCell,
  isDisabled,
}: CellProps) {
  const scale = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const winPulse = useSharedValue(1);

  useEffect(() => {
    if (value !== null) {
      scale.value = withSpring(1, {
        damping: 10,
        stiffness: 240,
        mass: 0.7,
      });
    } else {
      scale.value = 0;
    }
  }, [value]);

  useEffect(() => {
    if (isWinCell) {
      winPulse.value = withSequence(
        withTiming(1.15, { duration: 180 }),
        withSpring(1, { damping: 8, stiffness: 200 }),
      );
    }
  }, [isWinCell]);

  const symbolStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * winPulse.value }],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const color = value === PLAYER_X ? COLORS.player.X : COLORS.player.O;
  const symbolFontSize = Math.round(cellSize * 0.5);

  return (
    <Animated.View style={containerStyle}>
      <Pressable
        onPress={onPress}
        disabled={isDisabled || value !== null}
        onPressIn={() => {
          if (!isDisabled && value === null) {
            pressScale.value = withTiming(0.9, { duration: ANIMATION.buttonPress });
          }
        }}
        onPressOut={() => {
          pressScale.value = withSpring(1, { damping: 14, stiffness: 300 });
        }}
        style={[
          styles.cell,
          {
            width: cellSize,
            height: cellSize,
            borderRadius: BORDER_RADIUS.xs,
          },
          isWinCell && styles.winCell,
        ]}
        accessibilityRole="button"
        accessibilityLabel={value ? `Cell ${value}` : 'Empty cell'}
        accessibilityState={{ disabled: isDisabled || value !== null }}
      >
        {value !== null && (
          <Animated.Text
            style={[
              styles.symbol,
              { color, fontSize: symbolFontSize },
              symbolStyle,
            ]}
          >
            {value === PLAYER_X ? '✕' : '○'}
          </Animated.Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.board.cell,
  },
  winCell: {
    backgroundColor: COLORS.win.cellTint,
  },
  symbol: {
    fontWeight: FONT_WEIGHT.extrabold,
  },
});
