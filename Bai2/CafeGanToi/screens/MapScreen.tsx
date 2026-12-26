import { StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import MapView, { Callout, Marker } from 'react-native-maps';
import { CAFES } from '../data/cafes';
import useUserLocation from '../hooks/useUserLocation';
import { colors, radius, space } from '../theme';
import type { TabParamList } from '../types';

type MapProps = BottomTabScreenProps<TabParamList, 'Map'>;

// Used when we don't know where the user is
const FALLBACK = { latitude: 10.4602, longitude: 105.6331 };

export default function MapScreen({ navigation }: MapProps) {
  const { coords, status } = useUserLocation();
  const center = coords ?? FALLBACK;

  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={{ ...center, latitudeDelta: 0.04, longitudeDelta: 0.04 }}
        showsUserLocation
      >
        {CAFES.map((cafe) => (
          <Marker key={cafe.id} coordinate={{ latitude: cafe.lat, longitude: cafe.lng }}>
            <Callout onPress={() => navigation.navigate('Explore', { screen: 'Detail', params: { cafe } })}>
              <View style={{ maxWidth: 180 }}>
                <Text style={{ fontWeight: '700' }}>{cafe.name}</Text>
                <Text>★ {cafe.rating} · bấm để xem</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {status === 'denied' && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Chưa có quyền vị trí. Bản đồ đang hiển thị khu vực mặc định.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  banner: { position: 'absolute', top: space.md, left: space.md, right: space.md, padding: space.md, borderRadius: radius.card, backgroundColor: colors.card },
  bannerText: { color: colors.ink },
});
