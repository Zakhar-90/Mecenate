import { Post } from "@/types/post";
import { makeAutoObservable } from "mobx";

/**
 * Store for managing feed state
 *
 * makeAutoObservable - automatically makes all properties observable,
 * and methods actions. No need to write @observable and @action decorators.
 */
export class FeedStore {
  posts: Post[] = [];
  isLoading = false;
  isRefreshing = false;
  isLoadingMore = false;
  error: string | null = null;
  hasNextPage = true;
  nextCursor: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setPosts = (posts: Post[]) => {
    this.posts = posts;
  };

  appendPosts = (newPosts: Post[]) => {
    this.posts = [...this.posts, ...newPosts];
  };

  toggleLike = (postId: string, isLiked: boolean, likesCount: number) => {
    const postIndex = this.posts.findIndex((p) => p.id === postId);
    if (postIndex !== -1) {
      this.posts[postIndex] = {
        ...this.posts[postIndex],
        isLiked,
        likesCount,
      };
    }
  };

  setPagination = (hasNext: boolean, cursor: string | null) => {
    this.hasNextPage = hasNext;
    this.nextCursor = cursor;
  };

  setLoading = (loading: boolean) => {
    this.isLoading = loading;
  };

  setRefreshing = (refreshing: boolean) => {
    this.isRefreshing = refreshing;
  };

  setLoadingMore = (loading: boolean) => {
    this.isLoadingMore = loading;
  };

  setError = (error: string | null) => {
    this.error = error;
  };

  clearError = () => {
    this.error = null;
  };

  reset = () => {
    this.posts = [];
    this.isLoading = false;
    this.isRefreshing = false;
    this.isLoadingMore = false;
    this.error = null;
    this.hasNextPage = true;
    this.nextCursor = null;
  };
}

export const feedStore = new FeedStore();
