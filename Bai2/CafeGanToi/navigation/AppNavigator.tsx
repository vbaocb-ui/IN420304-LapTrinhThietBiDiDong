import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import BookingScreen from '../screens/BookingScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import type { RootStackParamList, TabParamList } from '../types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Stack inside the first tab: list -> detail
function ExploreStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Cà phê gần tôi' }} />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.cafe.name })}
      />
      <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt bàn' }} />
    </Stack.Navigator>
  );
}

const icon = (emoji: string) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

export default function AppNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Explore"
        component={ExploreStack}
        options={{ title: 'Khám phá', headerShown: false, tabBarIcon: icon('🧭') }}
      />
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ title: 'Bản đồ', headerShown: false, tabBarIcon: icon('📍') }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Yêu thích', tabBarIcon: icon('♥') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Tôi', tabBarIcon: icon('👤') }}
      />
    </Tab.Navigator>
  );
}
