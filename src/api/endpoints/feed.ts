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
  tier,
  simulate_error = false,
}: FeedParams = {}): Promise<PostsResponse> => {
  const params: Record<string, any> = {
    limit: Math.min(limit, 20),
  };

  if (cursor) params.cursor = cursor;
  if (tier) params.tier = tier;
  if (simulate_error) params.simulate_error = true;

  const response = await api.get<PostsResponse>("/posts", params);

  if (!response.data.ok) {
    throw new Error(response.data.error?.message || "API request failed");
  }

  return response.data;
};
