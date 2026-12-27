import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import RatingChart from '../components/RatingChart';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailProps) {
  // Read the param sent by navigation.navigate('Detail', { cafe })
  const { cafe } = route.params;
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(cafe.id);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      {/* Remote image with a fallback when offline */}
      {imageFailed ? (
        <View style={[styles.photo, styles.photoFallback]}><Text style={{ fontSize: 48 }}>☕</Text></View>
      ) : (
        <Image
          source={{ uri: `https://picsum.photos/seed/cafe${cafe.id}/800/400` }}
          style={styles.photo}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
        />
      )}

      <Text style={styles.name}>{cafe.name}</Text>
      <Text style={styles.address}>{cafe.address}</Text>
      <Text style={styles.meta}>★ {cafe.rating} · {cafe.price}</Text>
      <Text style={styles.desc}>{cafe.desc}</Text>

      <View style={styles.tags}>
        {cafe.tags.map((t) => (
          <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
        ))}
      </View>

      <Text style={styles.section}>Đánh giá</Text>
      <RatingChart counts={cafe.ratingCounts} />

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
  photo: { width: '100%', height: 200, borderRadius: radius.card, marginBottom: space.sm },
  photoFallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#e8e8ed' },
  section: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: space.md },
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
