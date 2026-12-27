import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { SavedJob } from '@/store/favorites';
import { colors, radius, spacing } from '@/theme';
import { formatDate, formatSalary } from '@/utils/format';

export function JobDetailContent({ job }: { job: SavedJob }) {
  return (
    <View style={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>
        {job.title}
      </Text>
      <Text style={styles.company}>{job.company}</Text>

      <View style={styles.box}>
        <InfoRow label="Şehir" value={job.city} />
        <InfoRow label="Çalışma şekli" value={job.workType} />
        <InfoRow
          label="Maaş"
          value={job.salaryRange ? formatSalary(job.salaryRange) : 'Belirtilmemiş'}
        />
        <InfoRow label="Yayın tarihi" value={formatDate(job.postedAt)} />
      </View>

      {job.description !== undefined && (
        <Section title="İlan açıklaması">
          <Text style={styles.body}>{job.description}</Text>
        </Section>
      )}
      {job.requirements && job.requirements.length > 0 && (
        <Section title="Aranan nitelikler">
          {job.requirements.map((requirement) => (
            <Text key={requirement} style={styles.body}>
              • {requirement}
            </Text>
          ))}
        </Section>
      )}
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, padding: spacing.lg },
  title: { color: colors.text, fontSize: 22, fontWeight: '700', lineHeight: 30 },
  company: { color: colors.textMuted, fontSize: 17 },
  box: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.lg },
  rowLabel: { color: colors.textMuted, fontSize: 15 },
  rowValue: {
    flexShrink: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'right',
  },
  section: { gap: spacing.sm },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  body: { color: colors.text, fontSize: 16, lineHeight: 24 },
});
