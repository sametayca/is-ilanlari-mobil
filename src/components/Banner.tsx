import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';

type Props = { message: string; action?: { label: string; onPress: () => void } };

/** İçeriği kapatmadan gösterilen kısa uyarı. */
export function Banner({ message, action }: Props) {
  return (
    <View accessibilityRole="alert" style={styles.banner}>
      <Text style={styles.message}>{message}</Text>
      {action && (
        <Pressable accessibilityRole="button" hitSlop={spacing.md} onPress={action.onPress}>
          <Text style={styles.action}>{action.label}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.warningSoft,
  },
  message: { flex: 1, color: colors.warning, fontSize: 14, lineHeight: 20 },
  action: { color: colors.warning, fontSize: 14, fontWeight: '700' },
});
