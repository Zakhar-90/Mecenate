import { useLike } from "@/hooks/useLike";
import { borderRadius, typography } from "@/theme/tokens";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CommentIcon, LikeIcon } from "../common/icons";

interface PostStatsProps {
  postId: string;
  likes: number;
  comments: number;
  isLiked: boolean;
}

const formatCount = (count: number): string => {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
};

export const PostStats: React.FC<PostStatsProps> = ({
  postId,
  likes,
  comments,
  isLiked,
}) => {
  const { mutate: toggleLike } = useLike();

  const handleLikePress = () => {
    toggleLike(postId);
  };

  return (
    <View style={styles.container}>
      {/* Лайки */}
      <TouchableOpacity
        style={[styles.statBox, isLiked && styles.statBoxLiked]}
        onPress={handleLikePress}
        activeOpacity={0.7}
      >
        <LikeIcon color={isLiked ? "#FFEAF1" : "#57626F"} filled={isLiked} />
        <Text style={[styles.statText, isLiked && styles.statTextLiked]}>
          {formatCount(likes)}
        </Text>
      </TouchableOpacity>

      {/* Комментарии */}
      <View style={styles.statBox}>
        <CommentIcon />
        <Text style={styles.statText}>{formatCount(comments)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  statBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: 63,
    height: 36,
    backgroundColor: "#EFF2F7",
    borderRadius: borderRadius.full,
    gap: 6,
  },
  statBoxLiked: {
    backgroundColor: "#FF2B75",
  },
  statText: {
    fontSize: 18,
    fontWeight: typography.weights.bold,
    fontFamily: typography.fonts.bold,
    color: "#57626F",
  },
  statTextLiked: {
    color: "#FFEAF1",
  },
});
