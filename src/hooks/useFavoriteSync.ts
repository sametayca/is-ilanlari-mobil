import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { hasErrorKind } from '@/api/client';
import { useFavorites } from '@/store/favorites';

import { jobDetailQuery } from './jobDetailQuery';

/**
 * Favoriler ekranı her açıldığında kayıtlı ilanların güncel durumunu API'den sorar.
 * Sonuçlar jobDetailQuery içinde telefondaki kopyaya yazılır.
 */
export function useFavoriteSync() {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const { favorites } = useFavorites.getState();
      const results = await Promise.allSettled(
        favorites.map(({ job }) => queryClient.fetchQuery(jobDetailQuery(job.id))),
      );
      // "Yayından kaldırıldı" bir hata değil, aradığımız cevaptır.
      const failures = results
        .filter((result) => result.status === 'rejected')
        .map((result) => result.reason)
        .filter((reason) => !hasErrorKind(reason, 'closed'));
      if (failures.length > 0) throw failures[0];
    },
  });

  const sync = useCallback(() => mutate(), [mutate]);
  useFocusEffect(sync);

  return { sync, isSyncing: isPending, error };
}
