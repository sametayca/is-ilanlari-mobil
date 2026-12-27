import { QueryClient } from '@tanstack/react-query';

import { hasErrorKind } from './client';

const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // API ara sıra 500 döndüğü için yalnızca sunucu hatasını sessizce yeniden deneriz.
      // Bağlantı yoksa beklemeden mesaj gösteririz; 404 ve 410 ise kesin cevaptır.
      retry: (failureCount, error) => failureCount < MAX_RETRIES && hasErrorKind(error, 'server'),
      retryDelay: 500,
    },
  },
});
