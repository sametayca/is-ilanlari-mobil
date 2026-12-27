import { StyleSheet, Text } from 'react-native';

import { colors, spacing } from '@/theme';

/** İçeriği kapatmadan gösterilen kısa uyarı. */
export function Banner({ message }: { message: string }) {
  return (
    <Text accessibilityRole="alert" style={styles.banner}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.warningSoft,
    color: colors.warning,
    fontSize: 14,
    lineHeight: 20,
  },
});
