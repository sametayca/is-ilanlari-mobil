import { hasErrorKind } from '@/api/client';

/** Hatayı kullanıcının anlayacağı bir başlık ve açıklamaya çevirir. */
export function getErrorMessage(error: unknown): { title: string; description: string } {
  if (hasErrorKind(error, 'network')) {
    return {
      title: 'Bağlantı kurulamadı',
      description: 'İnternet bağlantını kontrol edip tekrar dene.',
    };
  }
  return {
    title: 'Bir şeyler ters gitti',
    description: 'Sunucu şu anda cevap veremiyor. Biraz sonra tekrar dene.',
  };
}
