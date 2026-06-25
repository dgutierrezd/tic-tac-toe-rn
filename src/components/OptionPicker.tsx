import React from 'react';
import {
  Pressable,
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
import {
  BORDER_RADIUS,
  COLORS,
  FONT_SIZES,
  FONT_WEIGHT,
  SPACING,
} from '../constants/theme';

interface OptionPickerProps<T extends string | number> {
  label: string;
  options: ReadonlyArray<T>;
  selected: T;
  onSelect: (value: T) => void;
  renderLabel?: (value: T) => string;
}

function OptionTab<T extends string | number>({
  option,
  isSelected,
  onSelect,
  renderLabel,
}: {
  option: T;
  isSelected: boolean;
  onSelect: (v: T) => void;
  renderLabel?: (v: T) => string;
}) {
  const scale = useSharedValue(1);
  const bgOpacity = useSharedValue(isSelected ? 1 : 0);

  React.useEffect(() => {
    bgOpacity.value = withTiming(isSelected ? 1 : 0, { duration: 200 });
  }, [isSelected]);

  const bgStyle = useAnimatedStyle(() => ({
    opacity: bgOpacity.value,
  }));

  const label = renderLabel ? renderLabel(option) : String(option);

  return (
    <Pressable
      onPress={() => onSelect(option)}
      onPressIn={() => {
        scale.value = withTiming(0.93, { duration: 80 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15, stiffness: 300 });
      }}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={label}
    >
      <Animated.View
        style={[
          styles.tab,
          { transform: [{ scale }] },
        ]}
      >
        <Animated.View style={[styles.tabBg, bgStyle]} />
        <Text
          style={[
            styles.tabText,
            isSelected ? styles.tabTextSelected : styles.tabTextIdle,
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function OptionPicker<T extends string | number>({
  label,
  options,
  selected,
  onSelect,
  renderLabel,
}: OptionPickerProps<T>) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map((option) => (
          <OptionTab
            key={String(option)}
            option={option}
            isSelected={option === selected}
            onSelect={onSelect}
            renderLabel={renderLabel}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },
  label: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.text.muted,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  tab: {
    position: 'relative',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.background.cardBorder,
    overflow: 'hidden',
  },
  tabBg: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.tab.activeBackground,
  },
  tabText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  tabTextSelected: {
    color: COLORS.tab.active,
  },
  tabTextIdle: {
    color: COLORS.tab.inactive,
  },
});
