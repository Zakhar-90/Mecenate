import { feedStore, FeedStore } from "./feedStore";

/**
 * Root store - unites all app stores
 *
 * Currently we only have feed, but in the future we can add:
 * - userStore (user profile)
 * - authStore (authorization)
 * - uiStore (global UI state)
 */
export class RootStore {
  feed: FeedStore;

  constructor() {
    this.feed = feedStore;
  }
}

export const rootStore = new RootStore();

export type RootStoreType = typeof rootStore;
