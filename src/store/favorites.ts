import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { JobDetail, JobSummary } from '@/api/types';

/** Listeden eklenen ilanda açıklama ve gereksinimler, detay ilk kez alınana kadar bulunmaz. */
export type SavedJob = JobSummary & Partial<JobDetail>;

export type Favorite = {
  job: SavedJob;
  /** API'nin ilan için en son "yayından kaldırıldı" deyip demediği. */
  isClosed: boolean;
};

type FavoritesState = {
  /** En son eklenen en başta. */
  favorites: Favorite[];
  /** Telefondaki kayıt okununca true olur. */
  isReady: boolean;
  toggle: (job: SavedJob) => void;
  /** Favorideki ilanın kopyasını API'den gelen güncel bilgiyle değiştirir. */
  updateJob: (job: JobDetail) => void;
  markClosed: (id: number) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      isReady: false,
      toggle: (job) =>
        set(({ favorites }) => {
          const others = favorites.filter((favorite) => favorite.job.id !== job.id);
          const wasFavorite = others.length < favorites.length;
          return { favorites: wasFavorite ? others : [{ job, isClosed: false }, ...others] };
        }),
      updateJob: (job) =>
        set(({ favorites }) => ({
          favorites: favorites.map((favorite) =>
            favorite.job.id === job.id ? { job, isClosed: false } : favorite,
          ),
        })),
      markClosed: (id) =>
        set(({ favorites }) => ({
          favorites: favorites.map((favorite) =>
            favorite.job.id === id ? { ...favorite, isClosed: true } : favorite,
          ),
        })),
    }),
    {
      name: 'favorites',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ favorites }) => ({ favorites }),
      // Kayıt okunamasa bile çağrılır; uygulama açılış ekranında takılı kalmaz.
      onRehydrateStorage: () => () => useFavorites.setState({ isReady: true }),
    },
  ),
);

export function useFavorite(id: number): Favorite | undefined {
  return useFavorites((state) => state.favorites.find((favorite) => favorite.job.id === id));
}
