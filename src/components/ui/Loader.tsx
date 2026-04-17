import { colors } from "@/theme/tokens";
import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

interface LoaderProps {
  size?: "small" | "large";
  fullScreen?: boolean;
}

/**
 * Loading indicator component
 *
 * @param size - size ('small' for pagination, 'large' for initial loading)
 * @param fullScreen - expand to full screen
 */
export const Loader = ({ size = "large", fullScreen = false }: LoaderProps) => {
  if (fullScreen) {
    return (
      <View style={styles.fullScreen}>
        <ActivityIndicator size={size} color={colors.primary} />
      </View>
    );
  }

  return <ActivityIndicator size={size} color={colors.primary} />;
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});
