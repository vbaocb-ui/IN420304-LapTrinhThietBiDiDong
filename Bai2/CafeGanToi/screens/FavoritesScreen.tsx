import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import CafeCard from '../components/CafeCard';
import SwipeRow from '../components/SwipeRow';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';
import type { TabParamList } from '../types';

type FavoritesProps = BottomTabScreenProps<TabParamList, 'Favorites'>;

export default function FavoritesScreen({ navigation }: FavoritesProps) {
  const { isFavorite, toggle, clear } = useFavorites();
  const favorites = CAFES.filter((c) => isFavorite(c.id));

  // Native confirm dialog before a destructive action
  function confirmClear() {
    Alert.alert('Xóa tất cả?', 'Bạn sẽ bỏ yêu thích toàn bộ quán.', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: clear },
    ]);
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: space.md, gap: space.md, flexGrow: 1 }}
    >
      {favorites.length === 0 && (
        <Text style={styles.empty}>Chưa có quán nào. Bấm ♥ ở màn hình Khám phá nhé.</Text>
      )}
      {favorites.length > 0 && (
        <Pressable onPress={confirmClear}>
          <Text style={styles.clear}>Xóa tất cả</Text>
        </Pressable>
      )}
      {favorites.length > 0 && <Text style={styles.hint}>Vuốt sang trái để xóa</Text>}
      {favorites.map((cafe) => (
        <SwipeRow key={cafe.id} onDelete={() => toggle(cafe.id)}>
          <CafeCard
            cafe={cafe}
            liked
            onToggleLike={() => toggle(cafe.id)}
            onPress={() => navigation.navigate('Explore', { screen: 'Detail', params: { cafe } })}
          />
        </SwipeRow>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  clear: { alignSelf: 'flex-end', color: colors.accent, fontWeight: '600' },
  hint: { color: colors.mute, fontSize: 13 },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 80, fontSize: 16 },
});
