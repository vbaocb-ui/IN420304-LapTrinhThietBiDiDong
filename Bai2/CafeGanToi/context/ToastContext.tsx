import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { colors, radius, space } from '../theme';

interface ToastContextValue {
  show: (text: string) => void;
}

// A message that slides in from the top, then hides itself
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const y = useRef(new Animated.Value(-120)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(
    (text: string) => {
      clearTimeout(timer.current);
      setMessage(text);
      Animated.spring(y, { toValue: 0, useNativeDriver: true }).start();
      timer.current = setTimeout(() => {
        Animated.timing(y, { toValue: -120, duration: 250, useNativeDriver: true }).start(() =>
          setMessage(null)
        );
      }, 2200);
    },
    [y]
  );

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {message && (
        <Animated.View style={[styles.toast, { transform: [{ translateY: y }] }]} pointerEvents="none">
          <Text style={styles.text}>{message}</Text>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error('useToast must be used inside <ToastProvider>');
  return value;
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 56,
    left: space.lg,
    right: space.lg,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.ink,
  },
  text: { color: '#fff', fontWeight: '600', textAlign: 'center' },
});
