import { createFirebaseStore } from './firebaseAdapter';
import { createLocalStore } from './localAdapter';
import { withOfflineScoring } from './offlineStore';
import type { EventStore } from './types';

export const STORE_MODE: 'local' | 'firebase' = import.meta.env.VITE_STORE_MODE === 'firebase' ? 'firebase' : 'local';

let store: EventStore | undefined;

export function getStore(): EventStore {
  if (!store) store = withOfflineScoring(STORE_MODE === 'firebase' ? createFirebaseStore() : createLocalStore());
  return store;
}

export type { EventStore } from './types';
