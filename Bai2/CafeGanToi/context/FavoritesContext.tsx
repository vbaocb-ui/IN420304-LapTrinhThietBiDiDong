import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface FavoritesContextValue {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
  isFavorite: (id: string) => boolean;
}

// Shared state: any screen can read and change the favorites
const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  function toggle(id: string) {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const value = { ids, toggle, clear: () => setIds([]), isFavorite: (id: string) => ids.includes(id) };
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('useFavorites must be used inside <FavoritesProvider>');
  return value;
}
