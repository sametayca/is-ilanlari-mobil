import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { JobSummary } from '@/api/types';
import { colors, radius, spacing } from '@/theme';
import { formatSalary } from '@/utils/format';

type Props = { job: JobSummary };

/** memo: yeni sayfa yüklenince ekrandaki eski kartlar yeniden çizilmez. */
export const JobCard = memo(function JobCard({ job }: Props) {
  return (
    <View style={styles.card}>
      <Text numberOfLines={2} style={styles.title}>
        {job.title}
      </Text>
      <Text style={styles.company}>{job.company}</Text>
      <Text style={styles.meta}>
        {job.city} · {job.workType}
      </Text>
      {job.salaryRange && <Text style={styles.salary}>{formatSalary(job.salaryRange)}</Text>}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  title: { color: colors.text, fontSize: 16, fontWeight: '700', lineHeight: 22 },
  company: { color: colors.text, fontSize: 15 },
  meta: { color: colors.textMuted, fontSize: 14 },
  salary: { color: colors.primary, fontSize: 15, fontWeight: '600' },
});
