import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { colors } from "../constants/colors";
import { ProductivityProvider } from "../components/productivity/ProductivityContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ProductivityProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: "fade",
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="splash" />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="notes" options={{ headerShown: false }} />
        </Stack>
      </ProductivityProvider>
    </SafeAreaProvider>
  );
}
