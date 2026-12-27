import { router } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import type { SavedJob } from '@/store/favorites';
import { formatSalary } from '@/utils/format';

import { ClosedBadge } from './ClosedBadge';
import { FavoriteButton } from './FavoriteButton';

type Props = { job: SavedJob; isClosed?: boolean };

/**
 * memo: yeni sayfa yüklenince ekrandaki eski kartlar yeniden çizilmez.
 * Favori düğmesi dokunma alanının dışında durur; iç içe olsalardı ekran okuyucu düğmeyi bulamazdı.
 */
export const JobCard = memo(function JobCard({ job, isClosed = false }: Props) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/ilan/[id]', params: { id: job.id } })}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        {isClosed && <ClosedBadge />}
        <Text numberOfLines={2} style={styles.title}>
          {job.title}
        </Text>
        <Text style={styles.company}>{job.company}</Text>
        <Text style={styles.meta}>
          {job.city} · {job.workType}
        </Text>
        {job.salaryRange && <Text style={styles.salary}>{formatSalary(job.salaryRange)}</Text>}
      </Pressable>
      <FavoriteButton job={job} />
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  content: { flex: 1, gap: spacing.xs, padding: spacing.lg, paddingRight: 0 },
  pressed: { opacity: 0.6 },
  title: { color: colors.text, fontSize: 16, fontWeight: '700', lineHeight: 22 },
  company: { color: colors.text, fontSize: 15 },
  meta: { color: colors.textMuted, fontSize: 14 },
  salary: { color: colors.primary, fontSize: 15, fontWeight: '600' },
});
