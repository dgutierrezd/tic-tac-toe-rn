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

function getStatusContent(phase: GamePhase, isAIThinking: boolean): {
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
} {
  if (isAIThinking) {
    return {
      emoji: '🤔',
      title: 'Hmm, let me think…',
      subtitle: 'The Computer is cooking',
      color: COLORS.text.secondary,
    };
  }
  switch (phase) {
    case 'human_won':
      return {
        emoji: '🎉',
        title: 'Nailed it!',
        subtitle: 'You crushed the Computer',
        color: COLORS.status.win,
      };
    case 'ai_won':
      return {
        emoji: '😬',
        title: 'Computer wins this one',
        subtitle: "You'll get it next time!",
        color: COLORS.status.lose,
      };
    case 'draw':
      return {
        emoji: '🤝',
        title: "It's a tie!",
        subtitle: 'Neither of you blinked',
        color: COLORS.status.draw,
      };
    default:
      return {
        emoji: '👇',
        title: 'Make your move!',
        subtitle: 'Tap a cell to play',
        color: COLORS.player.X,
      };
  }
}

export default function GameStatus({ phase, isAIThinking }: GameStatusProps) {
  const translateY = useRef(new Animated.Value(6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const content = getStatusContent(phase, isAIThinking);

  useEffect(() => {
    translateY.setValue(6);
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
      style={[
        styles.container,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <Text style={styles.emoji}>{content.emoji}</Text>
      <View style={styles.textGroup}>
        <Text style={[styles.title, { color: content.color }]}>
          {content.title}
        </Text>
        <Text style={styles.subtitle}>{content.subtitle}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background.card,
    borderWidth: 1,
    borderColor: COLORS.background.cardBorder,
  },
  emoji: {
    fontSize: FONT_SIZES.xl,
  },
  textGroup: {
    gap: 2,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    fontWeight: FONT_WEIGHT.medium,
  },
});
