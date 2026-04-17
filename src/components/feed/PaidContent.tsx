import { borderRadius, colors, spacing, typography } from "@/theme/tokens";
import React from "react";
import {
	Image as RNImage,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { LockIcon } from "../common/icons";

interface PaidContentProps {
  coverUrl?: string;
  onDonatePress?: () => void;
}

export const PaidContent = ({ coverUrl, onDonatePress }: PaidContentProps) => {
  return (
    <View style={styles.container}>
      {/* Изображение с затемнением */}
      <View style={styles.imageContainer}>
        {coverUrl ? (
          <>
            <RNImage source={{ uri: coverUrl }} style={styles.image} />
            <View style={styles.overlay} />
          </>
        ) : (
          <View style={styles.placeholderImage} />
        )}

        {/* Контент по центру */}
        <View style={styles.centerContent}>
          <LockIcon />
          <Text style={styles.hiddenTitle}>Контент скрыт пользователем.</Text>
          <Text style={styles.hiddenSubtitle}>
            Доступ откроется после доната
          </Text>
          {/* Кнопка доната */}
          <TouchableOpacity style={styles.donateButton} onPress={onDonatePress}>
            <Text style={styles.donateText}>Отправить донат</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Прямоугольник 164x26 */}
      <View style={styles.placeholderSmall} />

      {/* Прямоугольник 361x40 */}
      <View style={styles.placeholderLarge} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.sm,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 1,
    backgroundColor: colors.surfaceDark,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.surfaceDark,
  },
  centerContent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  hiddenTitle: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    fontFamily: typography.fonts.semibold,
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: spacing.base,
  },
  hiddenSubtitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    fontFamily: typography.fonts.regular,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginTop: spacing.xs,
  },
  donateButton: {
    width: 239,
    height: 42,
    backgroundColor: "#6115CD",
    borderRadius: borderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: spacing.base,
  },
  donateText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    fontFamily: typography.fonts.semibold,
    color: "#FFFFFF",
  },
  placeholderSmall: {
    width: 164,
    height: 26,
    backgroundColor: "#EEEFF1",
    opacity: 0.8,
    borderRadius: borderRadius.full,
    marginTop: spacing.base,
    marginHorizontal: spacing.base,
  },
  placeholderLarge: {
    width: "100%",
    maxWidth: 361,
    height: 40,
    backgroundColor: "#EEEFF1",
    opacity: 0.8,
    borderRadius: borderRadius.full,
    marginTop: spacing.sm,
    marginHorizontal: spacing.base,
    marginBottom: spacing.md,
  },
});
