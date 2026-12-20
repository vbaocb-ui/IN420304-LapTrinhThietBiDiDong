import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Pretend this is a network call. Swap it for fetch('https://...') later.
export async function fetchCafes(): Promise<Cafe[]> {
  await wait(900);
  // Uncomment to test the error state:
  // throw new Error('Mất mạng');
  return CAFES;
}
