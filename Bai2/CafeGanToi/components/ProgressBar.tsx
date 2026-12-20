import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface ProgressBarProps {
  value: number;
}

// Determinate progress: value goes from 0 to 1
export default function ProgressBar({ value }: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animating width can't use the native driver
    Animated.timing(anim, { toValue: value, duration: 300, useNativeDriver: false }).start();
  }, [value, anim]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { width }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: 3, backgroundColor: '#e0e0e5', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3, backgroundColor: colors.brand },
});
