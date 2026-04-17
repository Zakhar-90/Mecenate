/**
 * Post types are based on Swagger
 * https://k8s.mectest.ru/test-app/openapi.json
 */

export interface Author {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  subscribersCount: number;
  isVerified: boolean;
}

export interface Post {
  id: string;
  author: Author;
  title: string;
  body: string;
  preview: string;
  coverUrl?: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  tier: "free" | "paid";
  createdAt: string;
}

export interface PostsResponse {
  ok: boolean;
  data: {
    posts: Post[];
    nextCursor: string | null;
    hasMore: boolean;
  };
  error?: {
    code: string;
    message: string;
  };
}

export interface FeedParams {
  limit?: number;
  cursor?: string;
  tier?: "free" | "paid";
  simulate_error?: boolean;
}
