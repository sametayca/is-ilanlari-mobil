import type { SalaryRange } from '@/api/types';

export function formatSalary({ min, max }: SalaryRange): string {
  return `${min.toLocaleString('tr-TR')} – ${max.toLocaleString('tr-TR')} ₺`;
}

/** "2026-12-23" → "23 Aralık 2026". Saat dilimi günü kaydırmasın diye UTC kullanılır. */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
