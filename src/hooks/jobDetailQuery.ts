import { queryOptions } from '@tanstack/react-query';

import { hasErrorKind } from '@/api/client';
import { fetchJob } from '@/api/jobs';
import { useFavorites } from '@/store/favorites';

/**
 * İlan detayını getirir ve ilan favorilerdeyse telefondaki kopyasını günceller.
 * Hem detay ekranı hem favori denetimi bunu kullanır.
 */
export function jobDetailQuery(id: number) {
  return queryOptions({
    queryKey: ['job', id],
    queryFn: async ({ signal }) => {
      const { updateJob, markClosed } = useFavorites.getState();
      try {
        const job = await fetchJob(id, signal);
        updateJob(job);
        return job;
      } catch (error) {
        if (hasErrorKind(error, 'closed')) markClosed(id);
        throw error;
      }
    },
  });
}
