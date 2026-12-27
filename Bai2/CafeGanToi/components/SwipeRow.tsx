import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';

const THRESHOLD = -90; // drag further than this to delete

interface SwipeRowProps {
  children: ReactNode;
  onDelete: () => void;
}

// Wrap any row: drag it to the left to reveal "Xóa", release past the threshold to delete
export default function SwipeRow({ children, onDelete }: SwipeRowProps) {
  const x = useRef(new Animated.Value(0)).current;

  // PanResponder is created once, so keep the latest callback in a ref
  const deleteRef = useRef(onDelete);
  deleteRef.current = onDelete;

  const pan = useRef(
    PanResponder.create({
      // Only claim mostly-horizontal drags, so vertical scrolling still works
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => {
        if (g.dx < 0) x.setValue(g.dx);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx < THRESHOLD) {
          Animated.timing(x, { toValue: -500, duration: 180, useNativeDriver: true }).start(() =>
            deleteRef.current()
          );
        } else {
          Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View>
      <View style={styles.bg}>
        <Text style={styles.bgText}>Xóa</Text>
      </View>
      <Animated.View style={{ transform: [{ translateX: x }] }} {...pan.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.card,
    backgroundColor: colors.accent,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 24,
  },
  bgText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
