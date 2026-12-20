import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CafeCard from '../components/CafeCard';
import Chip from '../components/Chip';
import { TAGS } from '../data/cafes';
import { fetchCafes } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { Cafe, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
type SortBy = 'rating' | 'name';

export default function HomeScreen({ navigation }: HomeProps) {
  const { isFavorite, toggle } = useFavorites();

  // Four states of a data screen: loading, error, empty, data
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>('rating'); // 'rating' | 'name'

  const load = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      setError(null);
      setCafes(await fetchCafes());
    } catch (e) {
      setError('Không tải được dữ liệu.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Search + filter + sort, recomputed only when an input changes
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = cafes.filter((c) => c.name.toLowerCase().includes(q));
    if (tag) list = list.filter((c) => c.tags.includes(tag));
    const byRating = (a: Cafe, b: Cafe) => b.rating - a.rating;
    const byName = (a: Cafe, b: Cafe) => a.name.localeCompare(b.name, 'vi');
    return [...list].sort(sortBy === 'rating' ? byRating : byName);
  }, [cafes, query, tag, sortBy]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retry} onPress={() => load()}>
          <Text style={styles.retryText}>Thử lại</Text>
        </Pressable>
      </View>
    );
  }

  const header = (
    <View style={styles.header}>
      <TextInput
        style={styles.search}
        placeholder="Tìm quán..."
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
      />
      <View style={styles.row}>
        {TAGS.map((t) => (
          <Chip key={t} label={t} active={tag === t} onPress={() => setTag(tag === t ? null : t)} />
        ))}
      </View>
      <View style={styles.row}>
        <Chip label="Điểm cao" active={sortBy === 'rating'} onPress={() => setSortBy('rating')} />
        <Chip label="Tên A-Z" active={sortBy === 'name'} onPress={() => setSortBy('name')} />
      </View>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.list}
      data={visible}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CafeCard
          cafe={item}
          liked={isFavorite(item.id)}
          onToggleLike={() => toggle(item.id)}
          onPress={() => navigation.navigate('Detail', { cafe: item })}
        />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>Không có quán phù hợp.</Text>}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  errorText: { fontSize: 16, color: colors.mute },
  retry: { marginTop: space.md, paddingHorizontal: 20, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: colors.brand },
  retryText: { color: '#fff', fontWeight: '600' },
  list: { padding: space.md, gap: space.md },
  header: { gap: space.sm, marginBottom: space.sm },
  search: { padding: 12, borderRadius: radius.card, backgroundColor: colors.card, fontSize: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 40, fontSize: 16 },
});
