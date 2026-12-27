import { useQuery } from '@tanstack/react-query';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { hasErrorKind } from '@/api/client';
import { Banner } from '@/components/Banner';
import { FavoriteButton } from '@/components/FavoriteButton';
import { JobDetailContent } from '@/components/JobDetailContent';
import { ErrorState, LoadingState, StateMessage } from '@/components/StateMessage';
import { jobDetailQuery } from '@/hooks/jobDetailQuery';
import { useFavorite } from '@/store/favorites';
import { colors, spacing } from '@/theme';

export default function JobDetailScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string }>();
  const id = Number(idParam);

  const favorite = useFavorite(id);
  const { data, error, isFetching, refetch } = useQuery(jobDetailQuery(id));

  // API'ye ulaşılamazsa favorilerde saklanan kopya gösterilir.
  const job = data ?? favorite?.job;
  const isClosed = hasErrorKind(error, 'closed') || (error !== null && favorite?.isClosed);

  if (hasErrorKind(error, 'notFound')) {
    return (
      <StateMessage
        icon="help-circle-outline"
        title="İlan bulunamadı"
        description="Bu ilan artık mevcut değil."
      />
    );
  }
  if (!job) {
    if (isFetching) return <LoadingState label="İlan yükleniyor…" />;
    if (!isClosed) return <ErrorState error={error} onRetry={refetch} />;
    return (
      <StateMessage
        icon="archive-outline"
        title="Bu ilan yayından kaldırıldı"
        description="İlan artık başvuru kabul etmiyor. Diğer ilanlara göz atabilirsin."
      />
    );
  }

  return (
    <ScrollView>
      <Stack.Screen options={{ headerRight: () => <FavoriteButton job={job} /> }} />
      {isClosed && (
        <Banner message="Bu ilan yayından kaldırıldı. Aşağıda son kaydedilen bilgileri görüyorsun." />
      )}
      {error && !isClosed && (
        <Banner
          message="Güncel bilgiler alınamadı, kayıtlı bilgileri görüyorsun."
          action={{ label: 'Tekrar dene', onPress: refetch }}
        />
      )}
      <JobDetailContent job={job} />
      {error && job.description === undefined && (
        <Text style={styles.missingDetail}>İlanın açıklaması bu telefona kaydedilmemiş.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  missingDetail: { paddingHorizontal: spacing.lg, color: colors.textMuted, fontSize: 15 },
});
