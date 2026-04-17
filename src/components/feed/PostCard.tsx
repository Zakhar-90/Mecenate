import { borderRadius, colors, spacing, typography } from "@/theme/tokens";
import { Post } from "@/types/post";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { PostImage } from "../common/PostImage";
import { PaidContent } from "./PaidContent";
import { PostStats } from "./PostStats";

interface PostCardProps {
  post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
  const { author, title, preview, coverUrl, tier, likesCount, commentsCount } =
    post;
  const isPaid = tier === "paid";

  const handleDonatePress = () => {
    console.log("Donate pressed for post:", post.id);
    // TODO: Реализовать логику доната
  };

  return (
    <View style={styles.container}>
      {/* Автор */}
      <View style={styles.header}>
        <Image
          source={{ uri: author.avatarUrl }}
          style={styles.avatar}
          contentFit="cover"
          transition={100}
        />
        <Text style={styles.authorName}>{author.displayName}</Text>
      </View>

      {/* Контент */}
      <View style={styles.content}>
        {isPaid ? (
          <PaidContent coverUrl={coverUrl} onDonatePress={handleDonatePress} />
        ) : (
          <>
            {coverUrl && <PostImage uri={coverUrl} />}
            <Text style={styles.title}>{title}</Text>
            {preview && (
              <Text style={styles.preview} numberOfLines={2}>
                {preview}
              </Text>
            )}
          </>
        )}
      </View>

      {/* Статистика */}
      {isPaid ? (
        <></>
      ) : (
        <View style={styles.stats}>
          <PostStats
            postId={post.id}
            likes={likesCount}
            comments={commentsCount}
            isLiked={post.isLiked || false}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.base,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    backgroundColor: colors.surfaceDark,
  },
  authorName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
  },
  content: {
    marginBottom: spacing.base,
  },
  title: {
    paddingHorizontal: spacing.base,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    fontFamily: typography.fonts.semibold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  preview: {
    paddingHorizontal: spacing.base,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    fontFamily: typography.fonts.regular,
    color: colors.text.secondary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  stats: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
  },
});
