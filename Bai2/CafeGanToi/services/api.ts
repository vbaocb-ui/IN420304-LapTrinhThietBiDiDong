import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

interface CafePage {
  items: Cafe[];
  totalPages: number;
}

export const PAGE_SIZE = 4;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Pretend the server sends the list in pages of PAGE_SIZE items
export async function fetchCafesPage(page: number): Promise<CafePage> {
  await wait(700);
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: CAFES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(CAFES.length / PAGE_SIZE),
  };
}
