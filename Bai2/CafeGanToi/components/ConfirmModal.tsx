import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Custom confirm dialog: dimmed backdrop + centered box
export default function ConfirmModal({ visible, title, message, confirmLabel = 'Xác nhận', onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      {/* Tap outside the box to close */}
      <Pressable style={styles.backdrop} onPress={onCancel}>
        {/* The inner Pressable swallows taps so they don't reach the backdrop */}
        <Pressable style={styles.box} onPress={() => {}}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.row}>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text style={styles.cancelText}>Hủy</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.confirm]} onPress={onConfirm}>
              <Text style={styles.confirmText}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.lg, backgroundColor: 'rgba(0,0,0,0.45)' },
  box: { width: '100%', padding: space.lg, borderRadius: radius.card, backgroundColor: colors.card, gap: space.sm },
  title: { fontSize: 20, fontWeight: '700', color: colors.ink },
  message: { fontSize: 16, color: colors.mute, lineHeight: 22 },
  row: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  btn: { flex: 1, padding: 14, borderRadius: radius.card, alignItems: 'center' },
  cancel: { backgroundColor: '#e8e8ed' },
  confirm: { backgroundColor: colors.brand },
  cancelText: { fontWeight: '600', color: colors.ink },
  confirmText: { fontWeight: '600', color: '#fff' },
});
