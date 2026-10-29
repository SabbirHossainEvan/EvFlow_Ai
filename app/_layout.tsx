import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { colors } from "../constants/colors";
import { ProductivityProvider } from "../components/productivity/ProductivityContext";
import { ProfileSettingsProvider } from "../components/profile/ProfileSettingsContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ProductivityProvider>
        <ProfileSettingsProvider>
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
            <Stack.Screen name="profile" options={{ headerShown: false, presentation: "card" }} />
            <Stack.Screen name="notes" options={{ headerShown: false }} />
          </Stack>
        </ProfileSettingsProvider>
      </ProductivityProvider>
    </SafeAreaProvider>
  );
}
