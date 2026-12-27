import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CityFilter } from '@/components/CityFilter';
import { JobList } from '@/components/JobList';
import { SearchBar } from '@/components/SearchBar';
import { LoadingState } from '@/components/StateMessage';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useJobs } from '@/hooks/useJobs';
import { colors, spacing } from '@/theme';

const SEARCH_DELAY_MS = 400;

export default function JobsScreen() {
  const [searchText, setSearchText] = useState('');
  const [city, setCity] = useState<string | null>(null);

  const typedSearch = searchText.trim();
  const search = useDebouncedValue(typedSearch, SEARCH_DELAY_MS);
  // Yazma bitene kadar listedeki sonuçlar önceki aramaya aittir; onları göstermeyiz.
  const isTyping = typedSearch !== search;

  const query = useJobs({ search, city });

  return (
    <View style={styles.screen}>
      <View style={styles.filters}>
        <SearchBar value={searchText} onChange={setSearchText} />
        <CityFilter value={city} onChange={setCity} />
      </View>
      {isTyping ? <LoadingState label="Aranıyor…" /> : <JobList query={query} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  filters: {
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
});
