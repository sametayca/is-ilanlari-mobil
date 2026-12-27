import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';

import type { JobSummary } from '@/api/types';
import FavoritesScreen from '@/app/(tabs)/favoriler';
import { useFavorites } from '@/store/favorites';

// Ekran gezgin olmadan çizildiği için "ekran açıldı" anı ilk çizimdir.
jest.mock('expo-router', () => {
  const { useEffect } = jest.requireActual<typeof import('react')>('react');
  return {
    useFocusEffect: (effect: () => void) => useEffect(effect, [effect]),
    router: { push: jest.fn() },
  };
});

const job: JobSummary = {
  id: 12,
  title: 'Mobil Geliştirici',
  company: 'Örnek Yazılım',
  city: 'Ankara',
  workType: 'Staj',
  postedAt: '2026-12-23',
  salaryRange: null,
};

let queryClient: QueryClient;

beforeEach(() => {
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  useFavorites.setState({ favorites: [{ job, isClosed: false }] });
});

afterEach(() => queryClient.clear());

const renderScreen = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <FavoritesScreen />
    </QueryClientProvider>,
  );

test('bağlantı yokken favoriler uyarıyla birlikte görünmeye devam eder', async () => {
  globalThis.fetch = jest.fn().mockRejectedValue(new TypeError('Network request failed'));

  await renderScreen();

  expect(await screen.findByText(/Bağlantı yok/)).toBeTruthy();
  expect(screen.getByText('Mobil Geliştirici')).toBeTruthy();
  expect(screen.queryByText('Yayından kaldırıldı')).toBeNull();
});

test('bağlantı varken yayından kaldırılan favori işaretlenir', async () => {
  globalThis.fetch = jest.fn().mockResolvedValue({ ok: false, status: 410 });

  await renderScreen();

  expect(await screen.findByText('Yayından kaldırıldı')).toBeTruthy();
  expect(screen.getByText('Mobil Geliştirici')).toBeTruthy();
  expect(screen.queryByText(/Bağlantı yok/)).toBeNull();
});
