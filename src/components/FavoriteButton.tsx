import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet } from 'react-native';

import { type SavedJob, useFavorite, useFavorites } from '@/store/favorites';
import { colors, minTouchSize } from '@/theme';

export function FavoriteButton({ job }: { job: SavedJob }) {
  const isFavorite = useFavorite(job.id) !== undefined;
  const toggle = useFavorites((state) => state.toggle);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      onPress={() => toggle(job)}
      style={styles.button}
    >
      <Ionicons
        name={isFavorite ? 'heart' : 'heart-outline'}
        size={24}
        color={isFavorite ? colors.favorite : colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: minTouchSize,
    height: minTouchSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
