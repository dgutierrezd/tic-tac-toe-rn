import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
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
const MAX_BOARD_WIDTH = 380;

function computeCellSize(boardSize: number, screenWidth: number): number {
  const available = Math.min(screenWidth - SCREEN_PADDING * 2, MAX_BOARD_WIDTH);
  const fixed = BOARD_PADDING * 2 + CELL_GAP * (boardSize - 1);
  return Math.floor((available - fixed) / boardSize);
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
  const isHumanTurn = currentPlayer === HUMAN_PLAYER && !isAIThinking;

  // End-of-game action bar animation
  const endBarOpacity = useSharedValue(0);
  const endBarY = useSharedValue(16);
  useEffect(() => {
    if (isGameOver) {
      endBarOpacity.value = withTiming(1, { duration: ANIMATION.statusFade });
      endBarY.value = withSpring(0, { damping: 16, stiffness: 180 });
    } else {
      endBarOpacity.value = 0;
      endBarY.value = 16;
    }
  }, [isGameOver]);

  const endBarStyle = useAnimatedStyle(() => ({
    opacity: endBarOpacity.value,
    transform: [{ translateY: endBarY.value }],
  }));

  const btnScale = useSharedValue(1);
  const btnStyle = useAnimatedStyle(() => ({ transform: [{ scale: btnScale.value }] }));

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.topBtn}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Text style={styles.topBtnText}>← Back</Text>
        </Pressable>

        <View style={styles.topMeta}>
          <Text style={styles.badge}>{difficulty}</Text>
          <Text style={styles.badge}>{boardSize}×{boardSize}</Text>
        </View>

        <Pressable
          onPress={resetScores}
          style={styles.topBtn}
          accessibilityRole="button"
          accessibilityLabel="Reset scores"
        >
          <Text style={styles.topBtnText}>Reset</Text>
        </Pressable>
      </View>

      {/* Score */}
      <ScoreBoard scores={scores} isHumanTurn={isHumanTurn} />

      {/* Status */}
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
        <Animated.View style={btnStyle}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              resetGame();
            }}
            onPressIn={() => { btnScale.value = withTiming(0.93, { duration: 80 }); }}
            onPressOut={() => { btnScale.value = withSpring(1, { damping: 12, stiffness: 280 }); }}
            style={styles.playAgainBtn}
            accessibilityRole="button"
            accessibilityLabel="Play again"
          >
            <Text style={styles.playAgainText}>Play Again</Text>
          </Pressable>
        </Animated.View>

        <Pressable
          onPress={() => { navigation.goBack(); }}
          style={styles.menuBtn}
          accessibilityRole="button"
          accessibilityLabel="Back to menu"
        >
          <Text style={styles.menuBtnText}>Menu</Text>
        </Pressable>
      </Animated.View>

      {/* Turn hint while playing */}
      {!isGameOver && (
        <Text style={styles.turnHint}>
          {isAIThinking ? 'Computer is thinking…' : 'Your turn — tap a cell'}
        </Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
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
  topBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
    backgroundColor: COLORS.background.card,
  },
  topBtnText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHT.semibold,
  },
  topMeta: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  badge: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHT.semibold,
    backgroundColor: COLORS.background.card,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xxs,
    borderRadius: BORDER_RADIUS.xs,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
    overflow: 'hidden',
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    alignItems: 'center',
  },
  playAgainBtn: {
    backgroundColor: COLORS.button.primary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
  },
  playAgainText: {
    color: COLORS.button.primaryText,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHT.bold,
  },
  menuBtn: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
    backgroundColor: COLORS.background.card,
  },
  menuBtnText: {
    color: COLORS.text.secondary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  turnHint: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    fontWeight: FONT_WEIGHT.medium,
  },
});
