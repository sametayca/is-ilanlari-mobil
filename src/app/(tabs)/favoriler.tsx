import { FlatList, StyleSheet } from 'react-native';

import { hasErrorKind } from '@/api/client';
import { Banner } from '@/components/Banner';
import { JobCard } from '@/components/JobCard';
import { StateMessage } from '@/components/StateMessage';
import { useFavoriteSync } from '@/hooks/useFavoriteSync';
import { type Favorite, useFavorites } from '@/store/favorites';
import { spacing } from '@/theme';

const renderFavorite = ({ item }: { item: Favorite }) => (
  <JobCard job={item.job} isClosed={item.isClosed} />
);
const getFavoriteKey = (favorite: Favorite) => String(favorite.job.id);

export default function FavoritesScreen() {
  const favorites = useFavorites((state) => state.favorites);
  const { sync, isSyncing, error } = useFavoriteSync();

  if (favorites.length === 0) {
    return (
      <StateMessage
        icon="heart-outline"
        title="Henüz favorin yok"
        description="Beğendiğin ilanları kalp simgesine dokunarak buraya ekleyebilirsin."
      />
    );
  }

  return (
    <>
      {error && (
        <Banner
          message={
            hasErrorKind(error, 'network')
              ? 'Bağlantı yok. Kayıtlı favorilerini görüyorsun; ilanların durumu değişmiş olabilir.'
              : 'Bazı ilanların güncel durumu alınamadı.'
          }
          action={{ label: 'Tekrar dene', onPress: sync }}
        />
      )}
      <FlatList
        data={favorites}
        renderItem={renderFavorite}
        keyExtractor={getFavoriteKey}
        contentContainerStyle={styles.content}
        refreshing={isSyncing}
        onRefresh={sync}
      />
    </>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.lg },
});
