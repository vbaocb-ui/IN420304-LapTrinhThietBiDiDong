import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Chip from '../components/Chip';
import { useBookings } from '../context/BookingsContext';
import { validateBooking } from '../utils/validate';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

const GUESTS = [1, 2, 4, 6];

// Label + input + error message in one block
function Field({ label, error, children }: FieldProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export default function BookingScreen({ route, navigation }: BookingProps) {
  const { cafe } = route.params;
  const { add } = useBookings();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [when, setWhen] = useState(new Date(Date.now() + 60 * 60 * 1000));
  const [pickerMode, setPickerMode] = useState<'date' | 'time' | null>(null); // null | 'date' | 'time'
  const [note, setNote] = useState('');
  const [remind, setRemind] = useState(true);
  const [submitted, setSubmitted] = useState(false); // show errors only after the first try

  const errors = validateBooking({ name, phone, when });
  const shown = submitted ? errors : {};

  function onSubmit() {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    add({
      id: String(Date.now()),
      cafe,
      name: name.trim(),
      phone,
      guests,
      when: when.toISOString(),
      note,
      remind,
    });
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>

        <Field label="Họ và tên" error={shown.name}>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nguyễn Văn A" />
        </Field>

        <Field label="Số điện thoại" error={shown.phone}>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="09xxxxxxxx"
            keyboardType="phone-pad"
            maxLength={10}
          />
        </Field>

        <Field label="Số người">
          <View style={styles.row}>
            {GUESTS.map((g) => (
              <Chip key={g} label={`${g}`} active={guests === g} onPress={() => setGuests(g)} />
            ))}
          </View>
        </Field>

        <Field label="Ngày giờ" error={shown.when}>
          <View style={styles.row}>
            <Chip label={when.toLocaleDateString('vi-VN')} onPress={() => setPickerMode('date')} />
            <Chip
              label={when.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
              onPress={() => setPickerMode('time')}
            />
          </View>
        </Field>
        {pickerMode && (
          <DateTimePicker
            value={when}
            mode={pickerMode}
            onChange={(event, picked) => {
              // Android closes its dialog itself; iOS keeps the picker open until "Xong"
              if (Platform.OS === 'android') setPickerMode(null);
              if (picked) setWhen(picked);
            }}
          />
        )}
        {pickerMode && Platform.OS === 'ios' && (
          <Chip label="Xong" active onPress={() => setPickerMode(null)} />
        )}

        <Field label="Ghi chú">
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
            value={note}
            onChangeText={setNote}
            placeholder="Ví dụ: cần ổ cắm, chỗ yên tĩnh"
            multiline
          />
        </Field>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Nhắc lịch trước 30 phút</Text>
          <Switch value={remind} onValueChange={setRemind} />
        </View>

        <Pressable style={styles.btn} onPress={onSubmit}>
          <Text style={styles.btnText}>Đặt bàn</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  form: { padding: space.lg, gap: space.md },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  label: { fontWeight: '600', color: colors.ink },
  input: { padding: 12, borderRadius: radius.card, backgroundColor: colors.card, fontSize: 16 },
  error: { color: colors.accent },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btn: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
