import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { JobSummary } from '@/api/types';
import JobsScreen from '@/app/(tabs)/index';

type PendingRequest = { url: URL; signal: AbortSignal; respond: (jobs: JobSummary[]) => void };

let requests: PendingRequest[];
let queryClient: QueryClient;

const createJob = (id: number, title: string): JobSummary => ({
  id,
  title,
  company: 'Örnek Yazılım',
  city: 'Ankara',
  workType: 'Staj',
  postedAt: '2026-12-23',
  salaryRange: null,
});

const jsonResponse = (body: unknown) => ({ ok: true, status: 200, json: async () => body });

const findRequest = (search: string | null) =>
  requests.find((request) => request.url.searchParams.get('search') === search)!;

const wait = (ms: number) => act(async () => jest.advanceTimersByTime(ms));

beforeEach(() => {
  jest.useFakeTimers();
  requests = [];
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  // İptal sinyalini bilerek yok sayar: eski cevap yine de gelirse ne olacağını deneriz.
  globalThis.fetch = jest.fn((input: string, init: RequestInit) => {
    const url = new URL(input);
    if (url.pathname === '/api/cities') return Promise.resolve(jsonResponse(['Ankara', 'İzmir']));
    return new Promise((resolve) => {
      requests.push({
        url,
        signal: init.signal!,
        respond: (items) =>
          resolve(
            jsonResponse({ items, page: 1, pageSize: 20, totalCount: items.length, hasNext: false }),
          ),
      });
    });
  }) as unknown as typeof fetch;
});

afterEach(() => {
  queryClient.clear();
  jest.useRealTimers();
});

async function renderScreen() {
  await render(
    <QueryClientProvider client={queryClient}>
      <JobsScreen />
    </QueryClientProvider>,
  );
  await wait(0);
}

test('eski aramanın geç gelen cevabı son aramanın sonucunu ezmez', async () => {
  await renderScreen();
  const input = screen.getByLabelText('İlan ara');

  await fireEvent.changeText(input, 'mo');
  await wait(400);
  await fireEvent.changeText(input, 'mobil');
  await wait(400);

  await act(async () => findRequest('mobil').respond([createJob(1, 'Mobil Geliştirici')]));
  await wait(0);
  await act(async () => findRequest('mo').respond([createJob(2, 'Moda Editörü')]));
  await wait(0);

  expect(screen.getByText('Mobil Geliştirici')).toBeTruthy();
  expect(screen.queryByText('Moda Editörü')).toBeNull();
  expect(findRequest('mo').signal.aborted).toBe(true);
});

test('yazarken her harf için istek atılmaz ve önceki sonuçlar gösterilmez', async () => {
  await renderScreen();
  await act(async () => findRequest(null).respond([createJob(3, 'Satış Uzmanı')]));
  await wait(0);
  expect(screen.getByText('Satış Uzmanı')).toBeTruthy();

  const input = screen.getByLabelText('İlan ara');
  await fireEvent.changeText(input, 'm');
  await wait(100);
  await fireEvent.changeText(input, 'mobil');
  expect(screen.queryByText('Satış Uzmanı')).toBeNull();
  await wait(400);

  expect(requests.map((request) => request.url.searchParams.get('search'))).toEqual([
    null,
    'mobil',
  ]);
});

test('arama ve şehir filtresi API isteğinde birlikte gönderilir', async () => {
  await renderScreen();

  await fireEvent.changeText(screen.getByLabelText('İlan ara'), 'mobil');
  await wait(400);
  await fireEvent.press(screen.getByText('İzmir'));
  await wait(0);

  const { searchParams } = requests.at(-1)!.url;
  expect(searchParams.get('search')).toBe('mobil');
  expect(searchParams.get('city')).toBe('İzmir');
});
