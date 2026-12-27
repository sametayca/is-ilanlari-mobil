import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { fetchCities } from '@/api/jobs';
import { colors, minTouchSize, radius, spacing } from '@/theme';

type Props = { value: string | null; onChange: (city: string | null) => void };

export function CityFilter({ value, onChange }: Props) {
  const { data: cities, isError, refetch } = useQuery({
    queryKey: ['cities'],
    queryFn: ({ signal }) => fetchCities(signal),
    staleTime: Infinity,
  });

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      <Chip label="Tüm şehirler" isSelected={value === null} onPress={() => onChange(null)} />
      {cities?.map((city) => (
        <Chip
          key={city}
          label={city}
          isSelected={city === value}
          onPress={() => onChange(city)}
        />
      ))}
      {isError && <Chip label="Şehirler yüklenemedi, tekrar dene" onPress={() => refetch()} />}
    </ScrollView>
  );
}

type ChipProps = { label: string; isSelected?: boolean; onPress: () => void };

function Chip({ label, isSelected = false, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      style={[styles.chip, isSelected && styles.chipSelected]}
    >
      <Text style={[styles.label, isSelected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  content: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  chip: {
    minHeight: minTouchSize,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  label: { color: colors.text, fontSize: 14 },
  labelSelected: { color: colors.surface, fontWeight: '600' },
});
