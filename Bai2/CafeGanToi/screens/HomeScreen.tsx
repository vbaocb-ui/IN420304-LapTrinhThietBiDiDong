import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import ActionSheet from '../components/ActionSheet';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CafeCard from '../components/CafeCard';
import Chip from '../components/Chip';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';
import { TAGS } from '../data/cafes';
import { fetchCafesPage } from '../services/api';
import useUserLocation from '../hooks/useUserLocation';
import { distanceKm } from '../utils/distance';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { Cafe, CafeWithDistance, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
type SortBy = 'rating' | 'name' | 'near';

export default function HomeScreen({ navigation }: HomeProps) {
  const { isFavorite, toggle } = useFavorites();
  const { coords } = useUserLocation();

  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true); // true until the first page arrives
  const [progress, setProgress] = useState(0); // 0..1 across all pages
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sheetCafe, setSheetCafe] = useState<CafeWithDistance | null>(null); // cafe whose action sheet is open

  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>('rating'); // 'rating' | 'name' | 'near'

  // Load page by page so the user sees data (and progress) early
  const load = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      setError(null);
      setProgress(0);
      let page = 1;
      let totalPages = 1;
      let all: Cafe[] = [];
      while (page <= totalPages) {
        const res = await fetchCafesPage(page);
        totalPages = res.totalPages;
        all = [...all, ...res.items];
        setCafes(all);
        setProgress(page / totalPages);
        setLoading(false);
        page += 1;
      }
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

  // Add a km field once we know where the user is
  const withDistance = useMemo(
    () => cafes.map((c): CafeWithDistance => ({ ...c, km: coords ? distanceKm(coords, c) : null })),
    [cafes, coords]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = withDistance.filter((c) => c.name.toLowerCase().includes(q));
    if (tag) list = list.filter((c) => c.tags.includes(tag));
    const byRating = (a: CafeWithDistance, b: CafeWithDistance) => b.rating - a.rating;
    const byName = (a: CafeWithDistance, b: CafeWithDistance) => a.name.localeCompare(b.name, 'vi');
    const byNear = (a: CafeWithDistance, b: CafeWithDistance) => (a.km ?? Infinity) - (b.km ?? Infinity);
    const compare = { rating: byRating, name: byName, near: byNear }[sortBy];
    return [...list].sort(compare);
  }, [withDistance, query, tag, sortBy]);

  const featured = useMemo(
    () => [...cafes].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [cafes]
  );

  if (loading) {
    return (
      <View style={[styles.list, { backgroundColor: colors.bg, flex: 1 }]}>
        {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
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
      {progress < 1 && (
        <View style={{ gap: 6 }}>
          <ProgressBar value={progress} />
          <Text style={styles.progressText}>Đang tải {Math.round(progress * 100)}%</Text>
        </View>
      )}
      <FeaturedCarousel items={featured} />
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
        {coords && <Chip label="Gần tôi" active={sortBy === 'near'} onPress={() => setSortBy('near')} />}
      </View>
    </View>
  );

  return (
    <>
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
          onLongPress={() => setSheetCafe(item)}
        />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>Không có quán phù hợp.</Text>}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
      keyboardShouldPersistTaps="handled"
    />
    <ActionSheet
      visible={sheetCafe !== null}
      title={sheetCafe?.name}
      onClose={() => setSheetCafe(null)}
      actions={
        sheetCafe
          ? [
              { label: 'Xem chi tiết', onPress: () => navigation.navigate('Detail', { cafe: sheetCafe }) },
              { label: 'Đặt bàn', onPress: () => navigation.navigate('Booking', { cafe: sheetCafe }) },
              {
                label: isFavorite(sheetCafe.id) ? 'Bỏ yêu thích' : 'Thêm vào yêu thích',
                onPress: () => toggle(sheetCafe.id),
              },
            ]
          : []
      }
    />
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  errorText: { fontSize: 16, color: colors.mute },
  retry: { marginTop: space.md, paddingHorizontal: 20, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: colors.brand },
  retryText: { color: '#fff', fontWeight: '600' },
  list: { padding: space.md, gap: space.md },
  header: { gap: space.md, marginBottom: space.sm },
  progressText: { color: colors.mute, fontSize: 13 },
  search: { padding: 12, borderRadius: radius.card, backgroundColor: colors.card, fontSize: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 40, fontSize: 16 },
});
