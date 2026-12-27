import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, minTouchSize, radius, spacing } from '@/theme';

type Props = { label: string; onPress: () => void };

export function Button({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: minTouchSize,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  pressed: { opacity: 0.8 },
  label: { color: colors.surface, fontSize: 16, fontWeight: '600', textAlign: 'center' },
});
