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

  useEffect(() => {
    if (score !== prevScore.current) {
      prevScore.current = score;
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.4,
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

  return (
    <View
      style={[
        styles.scoreCard,
        isActive && { borderColor: color, borderWidth: 2 },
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
    </View>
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
        label="CPU"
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
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
    backgroundColor: COLORS.background.card,
    minWidth: 96,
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
