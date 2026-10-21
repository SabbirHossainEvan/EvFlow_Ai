import { Tabs } from "expo-router";
import { Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProductivityProvider } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

const tabIcons: Record<string, string> = {
  index: "⌂",
  tasks: "☷",
  assistant: "✦",
  habits: "↗",
  insights: "▥",
};

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <ProductivityProvider>
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.muted,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            height: 62 + Math.max(insets.bottom, 8),
            paddingTop: 7,
            paddingBottom: Math.max(insets.bottom, 8),
            paddingHorizontal: 4,
            borderTopColor: colors.border,
            backgroundColor: colors.surface,
          },
          tabBarLabelStyle: { fontSize: 10, fontWeight: "600", marginTop: 1 },
          tabBarIcon: ({ color, focused }) => <Text style={{ color, fontSize: focused ? 21 : 19, fontWeight: focused ? "800" : "500" }}>{tabIcons[route.name] ?? "•"}</Text>,
        })}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="tasks" options={{ title: "Tasks" }} />
        <Tabs.Screen name="assistant" options={{ title: "AI Assistant" }} />
        <Tabs.Screen name="habits" options={{ title: "Habits" }} />
        <Tabs.Screen name="insights" options={{ title: "Insights" }} />
      </Tabs>
    </ProductivityProvider>
  );
}
