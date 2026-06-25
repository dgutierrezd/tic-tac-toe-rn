import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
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
import OptionPicker from '../components/OptionPicker';
import { BoardSize, Difficulty } from '../types';
import { RootStackParamList } from './types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [boardSize, setBoardSize] = useState<BoardSize>(DEFAULT_BOARD_SIZE);
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  // Staggered entrance animations
  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(30);
  const cardOpacity = useSharedValue(0);
  const cardY = useSharedValue(20);
  const buttonScale = useSharedValue(0.85);
  const buttonOpacity = useSharedValue(0);

  React.useEffect(() => {
    titleOpacity.value = withDelay(100, withTiming(1, { duration: 500 }));
    titleY.value = withDelay(100, withSpring(0, { damping: 16, stiffness: 160 }));

    cardOpacity.value = withDelay(280, withTiming(1, { duration: 400 }));
    cardY.value = withDelay(280, withSpring(0, { damping: 18, stiffness: 180 }));

    buttonScale.value = withDelay(500, withSpring(1, { damping: 12, stiffness: 180 }));
    buttonOpacity.value = withDelay(500, withTiming(1, { duration: 300 }));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardY.value }],
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const buttonPressScale = useSharedValue(1);
  const buttonPressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonPressScale.value }],
  }));

  function handlePlay() {
    navigation.navigate('Game', { boardSize, difficulty });
  }

  return (
    <LinearGradient
      colors={COLORS.gradient}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.3, y: 1 }}
    >
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <Animated.View style={[styles.header, titleStyle]}>
          <View style={styles.iconRow}>
            <Text style={[styles.playerIcon, { color: COLORS.player.X }]}>✕</Text>
            <Text style={styles.vsText}>vs</Text>
            <Text style={[styles.playerIcon, { color: COLORS.player.O }]}>◯</Text>
          </View>
          <Text style={styles.title}>Tic Tac Toe</Text>
          <Text style={styles.subtitle}>You vs. the machine 🎮</Text>
        </Animated.View>

        {/* Settings card */}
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
        <Animated.View style={[buttonStyle, buttonPressStyle]}>
          <Pressable
            onPress={handlePlay}
            onPressIn={() => {
              buttonPressScale.value = withTiming(0.95, { duration: 80 });
            }}
            onPressOut={() => {
              buttonPressScale.value = withSpring(1, { damping: 12, stiffness: 280 });
            }}
            style={styles.playButton}
            accessibilityRole="button"
            accessibilityLabel={`Play ${difficulty} mode on a ${boardSize}×${boardSize} board`}
          >
            <Text style={styles.playButtonText}>Let's Play! 🚀</Text>
          </Pressable>
        </Animated.View>

        <Animated.Text style={[styles.hint, cardStyle]}>
          You are{' '}
          <Text style={{ color: COLORS.player.X, fontWeight: FONT_WEIGHT.bold }}>
            ✕
          </Text>{' '}
          — the Computer is{' '}
          <Text style={{ color: COLORS.player.O, fontWeight: FONT_WEIGHT.bold }}>
            ◯
          </Text>{' '}
          · good luck!
        </Animated.Text>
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
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
    alignItems: 'center',
  },
  playerIcon: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: FONT_WEIGHT.extrabold,
  },
  vsText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text.muted,
    marginHorizontal: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZES.display,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.text.primary,
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    fontWeight: FONT_WEIGHT.medium,
    letterSpacing: 0.2,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.background.card,
    borderRadius: BORDER_RADIUS.xl,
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
    minWidth: 200,
    alignItems: 'center',
  },
  playButtonText: {
    color: COLORS.button.primaryText,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHT.extrabold,
    letterSpacing: 0.3,
  },
  hint: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    textAlign: 'center',
    fontWeight: FONT_WEIGHT.medium,
  },
});
