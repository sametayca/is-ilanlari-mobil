import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import type { JobSummary } from '@/api/types';
import type { useJobs } from '@/hooks/useJobs';
import { colors, spacing } from '@/theme';

import { Banner } from './Banner';
import { Button } from './Button';
import { JobCard } from './JobCard';
import { ErrorState, LoadingState, StateMessage } from './StateMessage';

const renderJob = ({ item }: { item: JobSummary }) => <JobCard job={item} />;
const getJobKey = (job: JobSummary) => String(job.id);

type Props = { query: ReturnType<typeof useJobs> };

export function JobList({ query }: Props) {
  const { jobs } = query;

  if (query.isLoading) return <LoadingState label="İlanlar yükleniyor…" />;
  if (query.error && jobs.length === 0) {
    return <ErrorState error={query.error} onRetry={query.refresh} />;
  }

  return (
    <>
      {query.isRefreshError && (
        <Banner message="Liste yenilenemedi, son yüklenen ilanları görüyorsun. Yenilemek için aşağı çek." />
      )}
      <FlatList
        data={jobs}
        renderItem={renderJob}
        keyExtractor={getJobKey}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshing={query.isRefreshing}
        onRefresh={query.refresh}
        onEndReachedThreshold={1}
        // Hata sonrası kendiliğinden tekrar istemez; kullanıcı alttaki düğmeyle dener.
        onEndReached={query.isLoadMoreError ? undefined : query.loadMore}
        ListHeaderComponent={
          jobs.length > 0 ? <Text style={styles.count}>{query.totalCount} ilan</Text> : undefined
        }
        ListEmptyComponent={
          <StateMessage
            icon="search-outline"
            title="İlan bulunamadı"
            description="Farklı bir kelime veya şehir deneyebilirsin."
          />
        }
        ListFooterComponent={
          <ListFooter
            isLoading={query.isLoadingMore}
            isError={query.isLoadMoreError}
            onRetry={query.loadMore}
          />
        }
      />
    </>
  );
}

type FooterProps = { isLoading: boolean; isError: boolean; onRetry: () => void };

function ListFooter({ isLoading, isError, onRetry }: FooterProps) {
  if (isLoading) return <ActivityIndicator color={colors.primary} style={styles.footer} />;
  if (!isError) return null;
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Devamı yüklenemedi.</Text>
      <Button label="Tekrar dene" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: spacing.md, padding: spacing.lg },
  count: { color: colors.textMuted, fontSize: 14 },
  footer: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  footerText: { color: colors.textMuted, fontSize: 14 },
});
