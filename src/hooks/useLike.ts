import { toggleLike } from "@/api/endpoints/feed";
import { feedStore } from "@/stores/feedStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleLike,
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["feed"] });

      const previousPosts = feedStore.posts;

      const post = feedStore.posts.find((p) => p.id === postId);
      if (post) {
        feedStore.toggleLike(
          postId,
          !post.isLiked,
          post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
        );
      }

      return { previousPosts };
    },
    onError: (err, postId, context) => {
      if (context?.previousPosts) {
        feedStore.setPosts(context.previousPosts);
      }
      console.error("Failed to toggle like:", err);
    },
    onSuccess: (data, postId) => {
      feedStore.toggleLike(postId, data.isLiked, data.likesCount);
    },
  });
};
