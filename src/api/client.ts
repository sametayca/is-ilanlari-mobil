import { API_URL } from './config';

const TIMEOUT_MS = 10_000;

/**
 * network: sunucuya hiç ulaşılamadı · server: sunucu hata döndü
 * closed: ilan yayından kaldırıldı (410) · notFound: kayıt yok (404)
 */
export type ApiErrorKind = 'network' | 'server' | 'closed' | 'notFound';

export class ApiError extends Error {
  constructor(readonly kind: ApiErrorKind) {
    super(kind);
    this.name = 'ApiError';
  }
}

export function hasErrorKind(error: unknown, kind: ApiErrorKind): boolean {
  return error instanceof ApiError && error.kind === kind;
}

function kindFromStatus(status: number): ApiErrorKind {
  if (status === 410) return 'closed';
  if (status === 404) return 'notFound';
  return 'server';
}

/** signal, artık gerekmeyen isteği (ör. eski arama) iptal etmek için kullanılır. */
export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  signal?.addEventListener('abort', abort);

  try {
    const response = await fetch(`${API_URL}${path}`, { signal: controller.signal });
    if (!response.ok) throw new ApiError(kindFromStatus(response.status));
    return (await response.json()) as T;
  } catch (error) {
    throw error instanceof ApiError ? error : new ApiError('network');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
