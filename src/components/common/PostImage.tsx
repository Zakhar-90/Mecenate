import { colors } from "@/theme/tokens";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet } from "react-native";

interface PostImageProps {
  uri?: string;
}

export const PostImage: React.FC<PostImageProps> = ({ uri }) => {
  if (!uri) return null;

  return (
    <Image
      source={{ uri }}
      style={styles.image}
      contentFit="cover"
      transition={200}
      cachePolicy="memory-disk"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: colors.surfaceDark,
    marginTop: 8,
  },
});
