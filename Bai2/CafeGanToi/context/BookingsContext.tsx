import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Booking } from '../types';

interface BookingsContextValue {
  bookings: Booking[];
  add: (booking: Booking) => void;
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  function add(booking: Booking) {
    setBookings((prev) => [booking, ...prev]);
  }

  return <BookingsContext.Provider value={{ bookings, add }}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const value = useContext(BookingsContext);
  if (!value) throw new Error('useBookings must be used inside <BookingsProvider>');
  return value;
}
