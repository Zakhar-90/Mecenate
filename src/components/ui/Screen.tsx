import { colors } from "@/theme/tokens";
import {
	StatusBar,
	StyleProp,
	StyleSheet,
	View,
	ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  edges?: Array<"top" | "right" | "bottom" | "left">;
}

/**
 * Base screen component
 *
 * Uses SafeAreaView from react-native-safe-area-context
 *
 * @param edges - which edges to protect (default: all)
 */
export const Screen = ({
  children,
  style,
  backgroundColor = colors.background,
  edges = ["top", "right", "bottom", "left"],
}: ScreenProps) => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor }]}
        edges={edges}
      >
        <View style={[styles.container, style]}>{children}</View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});
