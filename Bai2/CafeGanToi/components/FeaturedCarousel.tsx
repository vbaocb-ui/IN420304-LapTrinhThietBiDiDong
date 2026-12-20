import { useState } from 'react';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import PaginationDots from './PaginationDots';
import { colors, radius, space } from '../theme';
import type { Cafe } from '../types';

interface FeaturedCarouselProps {
  items: Cafe[];
}

// Horizontal paging list of the best rated cafes
export default function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();
  const itemWidth = width - space.md * 2;
  const [page, setPage] = useState(0);

  if (items.length === 0) return null;

  return (
    <View>
      <FlatList
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / itemWidth))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width: itemWidth }]}>
            <Text style={styles.kicker}>Nổi bật</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>★ {item.rating} · {item.address}</Text>
          </View>
        )}
      />
      <PaginationDots count={items.length} active={page} />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { padding: space.lg, borderRadius: radius.card, backgroundColor: colors.brand, gap: 4 },
  kicker: { color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  name: { color: '#fff', fontSize: 24, fontWeight: '700' },
  meta: { color: 'rgba(255,255,255,0.9)' },
});
