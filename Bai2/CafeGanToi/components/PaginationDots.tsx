import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface PaginationDotsProps {
  count: number;
  active: number;
}

// Shows which page of a carousel is on screen
export default function PaginationDots({ count, active }: PaginationDotsProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={[styles.dot, i === active && styles.dotActive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#c7c7cc' },
  dotActive: { width: 22, backgroundColor: colors.brand },
});
