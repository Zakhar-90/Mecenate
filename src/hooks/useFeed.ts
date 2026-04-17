import { fetchFeed } from "@/api/endpoints/feed";
import { feedStore } from "@/stores/feedStore";
import { PostsResponse } from "@/types/post";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";

/**
 * Hook for working with the feed
 *
 * Combines:
 * - React Query (queries, caching, pagination)
 * - MobX (state synchronization for the UI)
 */
export const useFeed = () => {
  const query = useInfiniteQuery<PostsResponse>({
    queryKey: ["feed"],
    queryFn: ({ pageParam }) =>
      fetchFeed({ cursor: pageParam as string | undefined }),
    getNextPageParam: (lastPage) => lastPage.data.nextCursor,
    initialPageParam: undefined,
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = query;

  useEffect(() => {
    if (data) {
      const allPosts = data.pages.flatMap((page) => page.data.posts);

      feedStore.setPosts(allPosts);
      feedStore.setPagination(
        data.pages[data.pages.length - 1]?.data.hasMore || false,
        data.pages[data.pages.length - 1]?.data.nextCursor || null,
      );
    }
  }, [data]);

  useEffect(() => {
    feedStore.setLoading(isLoading);
  }, [isLoading]);

  useEffect(() => {
    feedStore.setRefreshing(isFetching && !isFetchingNextPage);
  }, [isFetching, isFetchingNextPage]);

  useEffect(() => {
    feedStore.setLoadingMore(isFetchingNextPage);
  }, [isFetchingNextPage]);

  useEffect(() => {
    feedStore.setError(error?.message || null);
  }, [error]);

  return {
    posts: feedStore.posts,
    isLoading: feedStore.isLoading,
    isRefreshing: feedStore.isRefreshing,
    isLoadingMore: feedStore.isLoadingMore,
    error: feedStore.error,
    hasNextPage: feedStore.hasNextPage,
    fetchNextPage,
    refetch,
  };
};
