import { StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/theme';

export function ClosedBadge() {
  return <Text style={styles.badge}>Yayından kaldırıldı</Text>;
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.warningSoft,
    color: colors.warning,
    fontSize: 13,
    fontWeight: '600',
  },
});
