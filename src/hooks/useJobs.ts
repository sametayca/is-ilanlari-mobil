import { useInfiniteQuery, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { useMemo } from 'react';

import { fetchJobs, type JobFilters } from '@/api/jobs';
import type { JobPage } from '@/api/types';

/**
 * Filtreler sorgu anahtarının parçasıdır: her arama kendi sonucunu tutar, bu yüzden
 * geç gelen eski bir cevap yeni aramanın sonucunun yerine geçemez.
 */
export function useJobs(filters: JobFilters) {
  const queryClient = useQueryClient();
  const queryKey = ['jobs', filters];

  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam, signal }) => fetchJobs(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasNext ? lastPage.page + 1 : undefined),
    // Kendiliğinden yenileme, yüklü bütün sayfaları baştan isterdi; yenilemeyi kullanıcı başlatır.
    staleTime: Infinity,
  });

  const jobs = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data]);

  /** Yalnızca ilk sayfayı tutup yeniler; 25 sayfa yüklüyken 25 istek atılmaz. */
  const refresh = () => {
    queryClient.setQueryData<InfiniteData<JobPage, number>>(
      queryKey,
      (data) =>
        data && { pages: data.pages.slice(0, 1), pageParams: data.pageParams.slice(0, 1) },
    );
    return query.refetch();
  };

  const loadMore = () => {
    if (query.hasNextPage && !query.isFetching) query.fetchNextPage();
  };

  return {
    jobs,
    totalCount: query.data?.pages.at(-1)?.totalCount ?? 0,
    error: query.error,
    isLoading: query.isPending,
    isRefreshing: query.isRefetching,
    isRefreshError: query.isRefetchError && !query.isFetchNextPageError,
    isLoadingMore: query.isFetchingNextPage,
    isLoadMoreError: query.isFetchNextPageError,
    refresh,
    loadMore,
  };
}
