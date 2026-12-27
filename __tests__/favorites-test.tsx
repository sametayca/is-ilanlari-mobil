import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen } from '@testing-library/react-native';

import type { JobDetail } from '@/api/types';
import { FavoriteButton } from '@/components/FavoriteButton';
import { useFavorites } from '@/store/favorites';

const job: JobDetail = {
  id: 12,
  title: 'Mobil Geliştirici',
  company: 'Örnek Yazılım',
  city: 'Ankara',
  workType: 'Staj',
  postedAt: '2026-12-23',
  salaryRange: null,
  description: 'Açıklama',
  requirements: [],
};

const { toggle, updateJob, markClosed } = useFavorites.getState();

beforeEach(async () => {
  useFavorites.setState({ favorites: [] });
  await AsyncStorage.clear();
});

test('favori düğmesi ilanı ekler, ikinci dokunuşta çıkarır', async () => {
  await render(<FavoriteButton job={job} />);

  await fireEvent.press(screen.getByLabelText('Favorilere ekle'));
  expect(useFavorites.getState().favorites).toEqual([{ job, isClosed: false }]);

  await fireEvent.press(screen.getByLabelText('Favorilerden çıkar'));
  expect(useFavorites.getState().favorites).toEqual([]);
});

test('favoriler uygulama yeniden açıldığında telefondaki kayıttan geri gelir', async () => {
  toggle(job);
  const stored = (await AsyncStorage.getItem('favorites'))!;

  // Uygulamanın kapanması: bellek boşalır, telefondaki kayıt kalır.
  useFavorites.setState({ favorites: [] });
  await AsyncStorage.setItem('favorites', stored);
  await useFavorites.persist.rehydrate();

  expect(useFavorites.getState().favorites).toEqual([{ job, isClosed: false }]);
});

test('yayından kaldırılan favori silinmez, işaretlenir', () => {
  toggle(job);
  markClosed(job.id);

  expect(useFavorites.getState().favorites).toEqual([{ job, isClosed: true }]);
});

test('detay görüntülemek favoride olmayan ilanı favorilere eklemez', () => {
  updateJob(job);

  expect(useFavorites.getState().favorites).toEqual([]);
});
