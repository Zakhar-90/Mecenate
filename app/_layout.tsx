import { queryClient } from "@/lib/queryClient";
import { colors } from "@/theme/tokens";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              title: "Mecenate",
              headerStyle: {
                backgroundColor: colors.primary,
              },
              headerTintColor: colors.text.inverse,
              headerTitleStyle: {
                fontWeight: "600",
              },
            }}
          />
        </Stack>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
