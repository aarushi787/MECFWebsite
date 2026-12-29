import { useSyncExternalStore } from 'react';

/** What a visitor has picked for one enquiry, kept while they move between pages. */
export interface Basket {
  readonly standards: readonly string[];
  /** A line describing the specimen from the fit check, or empty. */
  readonly specimen: string;
}

const EMPTY: Basket = { standards: [], specimen: '' };
let basket: Basket = EMPTY;
const listeners = new Set<() => void>();

function set(next: Basket): void {
  basket = next;
  listeners.forEach((listener) => listener());
}

export const toggleStandard = (code: string): void =>
  set({
    ...basket,
    standards: basket.standards.includes(code) ? basket.standards.filter((c) => c !== code) : [...basket.standards, code],
  });
export const setSpecimen = (specimen: string): void => set({ ...basket, specimen });
export const clearBasket = (): void => set(EMPTY);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const snapshot = () => basket;

export const useBasket = (): Basket => useSyncExternalStore(subscribe, snapshot, snapshot);
