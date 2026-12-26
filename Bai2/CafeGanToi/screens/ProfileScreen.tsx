import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '../context/BookingsContext';
import { colors, radius, space } from '../theme';

export default function ProfileScreen() {
  const { bookings } = useBookings();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lịch đặt bàn</Text>
      {bookings.length === 0 && <Text style={styles.empty}>Chưa có lịch đặt nào.</Text>}
      {bookings.map((b) => (
        <View key={b.id} style={styles.card}>
          <Text style={styles.name}>{b.cafe.name}</Text>
          <Text style={styles.meta}>
            {new Date(b.when).toLocaleString('vi-VN')} · {b.guests} người
          </Text>
          <Text style={styles.meta}>{b.name} · {b.phone}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, gap: space.md, flexGrow: 1 },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  empty: { color: colors.mute },
  card: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.card, gap: 2 },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  meta: { color: colors.mute },
});
