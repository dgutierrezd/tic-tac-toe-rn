import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import OptionPicker from '../components/OptionPicker';
import {
  BOARD_SIZES,
  DEFAULT_BOARD_SIZE,
  DEFAULT_DIFFICULTY,
  DIFFICULTY_LEVELS,
} from '../constants/game';
import {
  BORDER_RADIUS,
  COLORS,
  FONT_SIZES,
  FONT_WEIGHT,
  SPACING,
} from '../constants/theme';
import { BoardSize, Difficulty } from '../types';
import { RootStackParamList } from './types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [boardSize, setBoardSize] = useState<BoardSize>(DEFAULT_BOARD_SIZE);
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  const headerY = useSharedValue(24);
  const headerOpacity = useSharedValue(0);
  const cardY = useSharedValue(16);
  const cardOpacity = useSharedValue(0);
  const btnScale = useSharedValue(0.88);
  const btnOpacity = useSharedValue(0);

  React.useEffect(() => {
    headerOpacity.value = withDelay(80, withTiming(1, { duration: 420 }));
    headerY.value = withDelay(80, withSpring(0, { damping: 18, stiffness: 160 }));
    cardOpacity.value = withDelay(240, withTiming(1, { duration: 350 }));
    cardY.value = withDelay(240, withSpring(0, { damping: 18, stiffness: 180 }));
    btnScale.value = withDelay(440, withSpring(1, { damping: 12, stiffness: 180 }));
    btnOpacity.value = withDelay(440, withTiming(1, { duration: 280 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerY.value }],
  }));
  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardY.value }],
  }));
  const btnStyle = useAnimatedStyle(() => ({
    opacity: btnOpacity.value,
    transform: [{ scale: btnScale.value }],
  }));

  const pressScale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <Animated.View style={[styles.header, headerStyle]}>
        <View style={styles.iconRow}>
          <Text style={[styles.playerIcon, { color: COLORS.player.X }]}>✕</Text>
          <Text style={styles.vsText}>vs</Text>
          <Text style={[styles.playerIcon, { color: COLORS.player.O }]}>○</Text>
        </View>
        <Text style={styles.title}>Tic Tac Toe</Text>
        <Text style={styles.subtitle}>You vs. the Computer</Text>
      </Animated.View>

      {/* Settings */}
      <Animated.View style={[styles.card, cardStyle]}>
        <OptionPicker
          label="Difficulty"
          options={DIFFICULTY_LEVELS}
          selected={difficulty}
          onSelect={setDifficulty}
        />
        <View style={styles.divider} />
        <OptionPicker
          label="Board Size"
          options={BOARD_SIZES}
          selected={boardSize}
          onSelect={setBoardSize}
          renderLabel={(v) => `${v}×${v}`}
        />
      </Animated.View>

      {/* Play button */}
      <Animated.View style={[btnStyle, pressStyle]}>
        <Pressable
          onPress={() => navigation.navigate('Game', { boardSize, difficulty })}
          onPressIn={() => {
            pressScale.value = withTiming(0.95, { duration: 80 });
          }}
          onPressOut={() => {
            pressScale.value = withSpring(1, { damping: 12, stiffness: 280 });
          }}
          style={styles.playButton}
          accessibilityRole="button"
          accessibilityLabel={`Play ${difficulty} on ${boardSize}×${boardSize}`}
        >
          <Text style={styles.playButtonText}>Play</Text>
        </Pressable>
      </Animated.View>

      <Animated.Text style={[styles.hint, cardStyle]}>
        You play as{' '}
        <Text style={{ color: COLORS.player.X, fontWeight: FONT_WEIGHT.bold }}>✕</Text>
        {'  '}·{'  '}
        Computer plays as{' '}
        <Text style={{ color: COLORS.player.O, fontWeight: FONT_WEIGHT.bold }}>○</Text>
      </Animated.Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  playerIcon: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: FONT_WEIGHT.extrabold,
  },
  vsText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text.muted,
  },
  title: {
    fontSize: FONT_SIZES.display,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.text.primary,
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.background.card,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.background.cardBorder,
    padding: SPACING.xl,
    gap: SPACING.xl,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.background.cardBorder,
  },
  playButton: {
    backgroundColor: COLORS.button.primary,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
    minWidth: 180,
    alignItems: 'center',
  },
  playButtonText: {
    color: COLORS.button.primaryText,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: 0.5,
  },
  hint: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    textAlign: 'center',
    fontWeight: FONT_WEIGHT.medium,
  },
});
