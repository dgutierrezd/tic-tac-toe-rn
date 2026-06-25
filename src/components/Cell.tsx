import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION, PLAYER_O, PLAYER_X } from '../constants/game';
import { BORDER_RADIUS, COLORS, FONT_SIZES, FONT_WEIGHT } from '../constants/theme';
import { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  onPress: () => void;
  cellSize: number;
  isWinCell: boolean;
  isDisabled: boolean;
}

const AnimatedText = Animated.createAnimatedComponent(
  require('react-native').Text,
);

export default function Cell({
  value,
  onPress,
  cellSize,
  isWinCell,
  isDisabled,
}: CellProps) {
  const scale = useSharedValue(0);
  const glowOpacity = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const winPulse = useSharedValue(1);

  // Entrance animation when the cell gets a value
  useEffect(() => {
    if (value !== null) {
      scale.value = withSpring(1, {
        damping: 12,
        stiffness: 200,
        mass: 0.8,
      });
      glowOpacity.value = withTiming(1, {
        duration: ANIMATION.cellEntrance,
      });
    } else {
      scale.value = 0;
      glowOpacity.value = 0;
    }
  }, [value]);

  // Pulse animation for winning cells
  useEffect(() => {
    if (isWinCell) {
      winPulse.value = withSequence(
        withTiming(1.12, { duration: 200 }),
        withSpring(1, { damping: 8, stiffness: 180 }),
      );
    }
  }, [isWinCell]);

  const symbolStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * winPulse.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value * (isWinCell ? 1 : 0.6),
  }));

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const glowColor =
    value === PLAYER_X ? COLORS.player.XGlow : COLORS.player.OGlow;
  const textColor =
    value === PLAYER_X ? COLORS.player.X : COLORS.player.O;

  const symbolFontSize = Math.round(cellSize * 0.46);

  return (
    <Animated.View style={[styles.wrapper, containerStyle]}>
      <Pressable
        onPress={onPress}
        disabled={isDisabled || value !== null}
        onPressIn={() => {
          if (!isDisabled && value === null) {
            pressScale.value = withTiming(0.93, {
              duration: ANIMATION.buttonPress,
            });
          }
        }}
        onPressOut={() => {
          pressScale.value = withSpring(1, { damping: 15, stiffness: 300 });
        }}
        style={[
          styles.cell,
          {
            width: cellSize,
            height: cellSize,
            borderRadius: BORDER_RADIUS.md,
          },
          isWinCell && styles.winCell,
        ]}
        accessibilityRole="button"
        accessibilityLabel={
          value
            ? `Cell occupied by ${value}`
            : 'Empty cell, tap to play'
        }
        accessibilityState={{ disabled: isDisabled || value !== null }}
      >
        {value !== null && (
          <>
            {/* Glow backdrop */}
            <Animated.View
              style={[
                styles.glow,
                { backgroundColor: glowColor },
                glowStyle,
              ]}
            />
            {/* Symbol */}
            <Animated.Text
              style={[
                styles.symbol,
                { color: textColor, fontSize: symbolFontSize },
                symbolStyle,
              ]}
            >
              {value === PLAYER_X ? '✕' : '◯'}
            </Animated.Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    // Allows press animation to overflow cleanly
  },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.board.cell,
    overflow: 'hidden',
  },
  winCell: {
    backgroundColor: 'rgba(250, 204, 21, 0.08)',
  },
  glow: {
    ...StyleSheet.absoluteFill,
    borderRadius: BORDER_RADIUS.md,
  },
  symbol: {
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: -1,
    zIndex: 1,
  },
});
