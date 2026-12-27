import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, space } from '../theme';
import type { CafeWithDistance } from '../types';

interface CafeCardProps {
  cafe: CafeWithDistance;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

// Now the whole card is pressable (opens the detail screen)
export default function CafeCard({ cafe, liked, onToggleLike, onPress, onLongPress, style }: CafeCardProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      // The style can be a function of the press state
      style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{cafe.name}</Text>
        <Text style={styles.address} numberOfLines={1}>
          {cafe.address}
          {cafe.km != null ? ` · ${cafe.km.toFixed(1)} km` : ''}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike} hitSlop={12}>
        <Ionicons name={liked ? 'heart' : 'heart-outline'} size={28} color={liked ? colors.accent : colors.mute} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  address: { color: colors.mute },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: '#fff4e0',
  },
  badgeText: { color: colors.star, fontWeight: '600', fontSize: 13 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
});
