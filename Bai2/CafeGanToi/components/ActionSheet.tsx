import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

interface ActionSheetAction {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

interface ActionSheetProps {
  visible: boolean;
  title?: string;
  actions: ActionSheetAction[];
  onClose: () => void;
}

// Bottom sheet with a list of actions: [{ label, onPress, destructive? }]
export default function ActionSheet({ visible, title, actions, onClose }: ActionSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />
          {!!title && <Text style={styles.title}>{title}</Text>}
          {actions.map((a) => (
            <Pressable
              key={a.label}
              style={styles.action}
              onPress={() => {
                onClose();
                a.onPress();
              }}
            >
              <Text style={[styles.actionText, a.destructive && { color: colors.accent }]}>{a.label}</Text>
            </Pressable>
          ))}
          <Pressable style={[styles.action, styles.close]} onPress={onClose}>
            <Text style={styles.actionText}>Đóng</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: { padding: space.lg, paddingBottom: 40, gap: space.sm, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: colors.card },
  handle: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: '#d1d1d6', marginBottom: space.sm },
  title: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: space.sm },
  action: { padding: 14, borderRadius: radius.card, backgroundColor: '#f2f2f7', alignItems: 'center' },
  close: { marginTop: space.sm },
  actionText: { fontSize: 16, fontWeight: '600', color: colors.ink },
});
