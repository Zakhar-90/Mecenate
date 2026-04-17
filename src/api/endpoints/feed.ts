import { api } from "@/api/client";
import { config } from "@/constants/config";
import { FeedParams, PostsResponse } from "@/types/post";

/**
 * Load the feed page
 *
 * @param params - pagination and filtering parameters
 * @returns Promise with the API response
 */
export const fetchFeed = async ({
  cursor,
  limit = config.pageSize,
}: FeedParams = {}): Promise<PostsResponse> => {
  const params: Record<string, any> = {
    limit: Math.min(limit, 20),
  };

  if (cursor) params.cursor = cursor;

  console.log("📡 API call to /posts with params:", params);

  const response = await api.get<PostsResponse>("/posts", params);

  console.log("📡 API response:", {
    ok: response.data.ok,
    postsCount: response.data.data?.posts?.length,
    hasMore: response.data.data?.hasMore,
    nextCursor: response.data.data?.nextCursor,
  });

  if (!response.data.ok) {
    console.error("❌ API returned error:", response.data.error);
    throw new Error(response.data.error?.message || "API request failed");
  }

  return response.data;
};

export const toggleLike = async (
  postId: string,
): Promise<{ isLiked: boolean; likesCount: number }> => {
  const response = await api.post<{
    ok: boolean;
    data: {
      isLiked: boolean;
      likesCount: number;
    };
  }>(`/posts/${postId}/like`);

  if (!response.data.ok) {
    throw new Error("Failed to toggle like");
  }

  return response.data.data;
};
