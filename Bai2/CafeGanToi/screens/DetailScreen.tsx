import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailProps) {
  // Read the param sent by navigation.navigate('Detail', { cafe })
  const { cafe } = route.params;
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(cafe.id);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.name}>{cafe.name}</Text>
      <Text style={styles.address}>{cafe.address}</Text>
      <Text style={styles.meta}>★ {cafe.rating} · {cafe.price}</Text>
      <Text style={styles.desc}>{cafe.desc}</Text>

      <View style={styles.tags}>
        {cafe.tags.map((t) => (
          <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
        ))}
      </View>

      <Pressable style={styles.btn} onPress={() => navigation.navigate('Booking', { cafe })}>
        <Text style={styles.btnText}>Đặt bàn</Text>
      </Pressable>

      <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => toggle(cafe.id)}>
        <Text style={[styles.btnText, styles.btnGhostText]}>{liked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, gap: space.sm },
  name: { fontSize: 30, fontWeight: '700', color: colors.ink },
  address: { fontSize: 16, color: colors.mute },
  meta: { fontSize: 16, color: colors.star, fontWeight: '600' },
  desc: { fontSize: 16, lineHeight: 24, color: colors.ink, marginTop: space.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill, backgroundColor: '#e8f1ff' },
  tagText: { color: colors.brand, fontWeight: '600' },
  btn: { marginTop: space.lg, padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnGhost: { marginTop: space.sm, backgroundColor: '#e8f1ff' },
  btnGhostText: { color: colors.brand },
});
