import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import { getErrorMessage } from '@/utils/errorMessage';

import { Button } from './Button';

type StateMessageProps = {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  description: string;
  action?: { label: string; onPress: () => void };
};

/** Boş sonuç, hata ve kapanan ilan gibi tam ekran durumlar. */
export function StateMessage({ icon, title, description, action }: StateMessageProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={48} color={colors.textMuted} />
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
      {action && <Button label={action.label} onPress={action.onPress} />}
    </View>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.description}>{label}</Text>
    </View>
  );
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return (
    <StateMessage
      icon="cloud-offline-outline"
      {...getErrorMessage(error)}
      action={{ label: 'Tekrar dene', onPress: onRetry }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  title: { color: colors.text, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  description: { color: colors.textMuted, fontSize: 15, lineHeight: 22, textAlign: 'center' },
});
