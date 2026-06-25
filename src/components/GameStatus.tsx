import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { ANIMATION } from '../constants/game';
import {
  BORDER_RADIUS,
  COLORS,
  FONT_SIZES,
  FONT_WEIGHT,
  SPACING,
} from '../constants/theme';
import { GamePhase } from '../types';

interface GameStatusProps {
  phase: GamePhase;
  isAIThinking: boolean;
}

function getStatusContent(phase: GamePhase, isAIThinking: boolean) {
  if (isAIThinking) {
    return { emoji: '💭', title: 'Computer is thinking…', color: COLORS.text.muted };
  }
  switch (phase) {
    case 'human_won':
      return { emoji: '🏆', title: 'You win!', color: COLORS.status.win };
    case 'ai_won':
      return { emoji: '💻', title: 'Computer wins!', color: COLORS.status.lose };
    case 'draw':
      return { emoji: '🤝', title: "It's a draw!", color: COLORS.status.draw };
    default:
      return { emoji: '👆', title: 'Your turn', color: COLORS.player.X };
  }
}

export default function GameStatus({ phase, isAIThinking }: GameStatusProps) {
  const translateY = useRef(new Animated.Value(5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const content = getStatusContent(phase, isAIThinking);

  useEffect(() => {
    translateY.setValue(5);
    opacity.setValue(0);
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: ANIMATION.statusFade,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        tension: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [phase, isAIThinking]);

  return (
    <Animated.View
      style={[styles.container, { opacity, transform: [{ translateY }] }]}
    >
      <Text style={styles.emoji}>{content.emoji}</Text>
      <Text style={[styles.title, { color: content.color }]}>{content.title}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background.card,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
  },
  emoji: {
    fontSize: FONT_SIZES.lg,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
});
