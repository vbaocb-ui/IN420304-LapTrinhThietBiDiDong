import { NavigationContainer } from '@react-navigation/native';
import { BookingsProvider } from './context/BookingsContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BookingsProvider>
    </FavoritesProvider>
  );
}
