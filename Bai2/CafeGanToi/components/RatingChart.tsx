import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

interface RatingChartProps {
  counts: number[];
}

// Bar chart built from plain Views: counts[0] is 1 star ... counts[4] is 5 stars
export default function RatingChart({ counts }: RatingChartProps) {
  const max = Math.max(...counts, 1);

  return (
    <View style={styles.wrap}>
      {[5, 4, 3, 2, 1].map((star) => {
        const n = counts[star - 1];
        return (
          <View key={star} style={styles.row}>
            <Text style={styles.label}>{star}★</Text>
            <View style={styles.track}>
              <View style={[styles.bar, { width: `${(n / max) * 100}%` }]} />
            </View>
            <Text style={styles.count}>{n}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { width: 32, color: colors.mute, fontWeight: '600' },
  track: { flex: 1, height: 10, borderRadius: 5, backgroundColor: '#e0e0e5', overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 5, backgroundColor: colors.star },
  count: { width: 28, textAlign: 'right', color: colors.mute },
});
