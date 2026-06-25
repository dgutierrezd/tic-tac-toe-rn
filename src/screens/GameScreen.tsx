import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useRef } from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Board from '../components/Board';
import GameStatus from '../components/GameStatus';
import ScoreBoard from '../components/ScoreBoard';
import { ANIMATION, HUMAN_PLAYER } from '../constants/game';
import {
  BOARD_PADDING,
  BORDER_RADIUS,
  CELL_GAP,
  COLORS,
  FONT_SIZES,
  FONT_WEIGHT,
  SPACING,
} from '../constants/theme';
import { useGameState } from '../hooks/useGameState';
import { RootStackParamList } from './types';

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

const SCREEN_PADDING = SPACING.xl;
const MAX_BOARD_SIZE = 380;

function computeCellSize(boardSize: number, screenWidth: number): number {
  const availableWidth = Math.min(screenWidth - SCREEN_PADDING * 2, MAX_BOARD_SIZE);
  // Total space used by padding and gaps
  const fixed = BOARD_PADDING * 2 + CELL_GAP * (boardSize - 1);
  return Math.floor((availableWidth - fixed) / boardSize);
}

export default function GameScreen({ navigation, route }: Props) {
  const { boardSize, difficulty } = route.params;
  const { width: screenWidth } = Dimensions.get('window');
  const cellSize = computeCellSize(boardSize, screenWidth);

  const {
    board,
    phase,
    winner,
    currentPlayer,
    scores,
    isAIThinking,
    handleCellPress,
    resetGame,
    resetScores,
  } = useGameState(boardSize, difficulty);

  const prevPhaseRef = useRef(phase);

  // Haptic feedback when game phase changes
  useEffect(() => {
    if (phase === prevPhaseRef.current) return;
    prevPhaseRef.current = phase;

    if (phase === 'human_won') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (phase === 'ai_won') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else if (phase === 'draw') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }, [phase]);

  // Haptic on cell press
  const onCellPress = useCallback(
    (row: number, col: number) => {
      if (board[row][col] === null && phase === 'playing') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      handleCellPress(row, col);
    },
    [board, phase, handleCellPress],
  );

  const isGameOver = phase !== 'playing';
  const isHumanTurn = currentPlayer === HUMAN_PLAYER;

  // Action button animation
  const actionBtnScale = useSharedValue(1);
  const actionBtnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: actionBtnScale.value }],
  }));

  // Bottom bar fade-in when game ends
  const endBarOpacity = useSharedValue(0);
  const endBarY = useSharedValue(20);
  useEffect(() => {
    if (isGameOver) {
      endBarOpacity.value = withTiming(1, {
        duration: ANIMATION.statusFade,
      });
      endBarY.value = withSpring(0, { damping: 16, stiffness: 180 });
    } else {
      endBarOpacity.value = 0;
      endBarY.value = 20;
    }
  }, [isGameOver]);

  const endBarStyle = useAnimatedStyle(() => ({
    opacity: endBarOpacity.value,
    transform: [{ translateY: endBarY.value }],
  }));

  return (
    <LinearGradient
      colors={COLORS.gradient}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.3, y: 1 }}
    >
      <SafeAreaView style={styles.safe}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Back to home"
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>

          <View style={styles.topMeta}>
            <Text style={styles.difficultyBadge}>{difficulty}</Text>
            <Text style={styles.sizeBadge}>{boardSize}×{boardSize}</Text>
          </View>

          <Pressable
            onPress={resetScores}
            style={styles.resetScoresButton}
            accessibilityRole="button"
            accessibilityLabel="Reset scores"
          >
            <Text style={styles.resetScoresText}>Reset</Text>
          </Pressable>
        </View>

        {/* Score board */}
        <ScoreBoard scores={scores} isHumanTurn={isHumanTurn && !isAIThinking} />

        {/* Status banner */}
        <GameStatus phase={phase} isAIThinking={isAIThinking} />

        {/* Board */}
        <Board
          board={board}
          boardSize={boardSize}
          cellSize={cellSize}
          winResult={winner}
          onCellPress={onCellPress}
          isDisabled={isGameOver || isAIThinking}
        />

        {/* End-of-game actions */}
        <Animated.View style={[styles.actionRow, endBarStyle]}>
          <Animated.View style={actionBtnStyle}>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                resetGame();
              }}
              onPressIn={() => {
                actionBtnScale.value = withTiming(0.94, { duration: 80 });
              }}
              onPressOut={() => {
                actionBtnScale.value = withSpring(1, { damping: 12, stiffness: 280 });
              }}
              style={styles.playAgainButton}
              accessibilityRole="button"
              accessibilityLabel="Play again"
            >
              <Text style={styles.playAgainText}>Go Again! 🔥</Text>
            </Pressable>
          </Animated.View>

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              navigation.goBack();
            }}
            style={styles.homeButton}
            accessibilityRole="button"
            accessibilityLabel="Back to menu"
          >
            <Text style={styles.homeButtonText}>Menu</Text>
          </Pressable>
        </Animated.View>

        {/* Next-turn hint while game is live */}
        {!isGameOver && (
          <Text style={styles.turnHint}>
            {isAIThinking ? '◯ AI is thinking...' : '✕ Your turn — go for it!'}
          </Text>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: SPACING.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  backButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.button.ghost,
    borderWidth: 1,
    borderColor: COLORS.button.ghostBorder,
  },
  backIcon: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZES.xl,
    lineHeight: FONT_SIZES.xl + 2,
  },
  topMeta: {
    flexDirection: 'row',
    gap: SPACING.xs,
    alignItems: 'center',
  },
  difficultyBadge: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHT.semibold,
    backgroundColor: COLORS.background.card,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xxs,
    borderRadius: BORDER_RADIUS.xs,
    borderWidth: 1,
    borderColor: COLORS.background.cardBorder,
    overflow: 'hidden',
  },
  sizeBadge: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHT.semibold,
    backgroundColor: COLORS.background.card,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xxs,
    borderRadius: BORDER_RADIUS.xs,
    borderWidth: 1,
    borderColor: COLORS.background.cardBorder,
    overflow: 'hidden',
  },
  resetScoresButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.button.ghost,
    borderWidth: 1,
    borderColor: COLORS.button.ghostBorder,
  },
  resetScoresText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHT.semibold,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    alignItems: 'center',
  },
  playAgainButton: {
    backgroundColor: COLORS.button.primary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
  },
  playAgainText: {
    color: COLORS.button.primaryText,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: 0.2,
  },
  homeButton: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.button.ghost,
    borderWidth: 1,
    borderColor: COLORS.button.ghostBorder,
  },
  homeButtonText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  turnHint: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    fontWeight: FONT_WEIGHT.medium,
    letterSpacing: 0.5,
  },
});
