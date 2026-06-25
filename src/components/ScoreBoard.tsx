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
import { Scores } from '../types';

interface ScoreBoardProps {
  scores: Scores;
  isHumanTurn: boolean;
}

function ScoreCard({
  label,
  score,
  color,
  isActive,
}: {
  label: string;
  score: number;
  color: string;
  isActive: boolean;
}) {
  const prevScore = useRef(score);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const activePulse = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    if (score !== prevScore.current) {
      prevScore.current = score;
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.35,
          duration: ANIMATION.scoreFlip,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          tension: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [score]);

  useEffect(() => {
    Animated.timing(activePulse, {
      toValue: isActive ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [isActive]);

  const borderColor = activePulse.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.08)', color + '55'],
  });

  const bgColor = activePulse.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.04)', color + '18'],
  });

  return (
    <Animated.View
      style={[
        styles.scoreCard,
        { borderColor, backgroundColor: bgColor },
      ]}
    >
      <Text style={[styles.scoreLabel, { color }]}>{label}</Text>
      <Animated.Text
        style={[
          styles.scoreValue,
          { color, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {score}
      </Animated.Text>
    </Animated.View>
  );
}

export default function ScoreBoard({ scores, isHumanTurn }: ScoreBoardProps) {
  return (
    <View style={styles.container}>
      <ScoreCard
        label="YOU"
        score={scores.human}
        color={COLORS.player.X}
        isActive={isHumanTurn}
      />

      <View style={styles.drawContainer}>
        <Text style={styles.drawLabel}>DRAWS</Text>
        <Text style={styles.drawValue}>{scores.draws}</Text>
      </View>

      <ScoreCard
        label="AI"
        score={scores.ai}
        color={COLORS.player.O}
        isActive={!isHumanTurn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  scoreCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1.5,
    minWidth: 100,
  },
  scoreLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  scoreValue: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: FONT_WEIGHT.extrabold,
    lineHeight: FONT_SIZES.xxxl + 4,
  },
  drawContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
  },
  drawLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text.muted,
    letterSpacing: 1.5,
    marginBottom: SPACING.xs,
  },
  drawValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text.secondary,
  },
});
