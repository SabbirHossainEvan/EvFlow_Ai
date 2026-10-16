import { useEffect } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "../ui/ScreenContainer";
import { colors } from "../../constants/colors";

export function LaunchScreen() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => router.replace("/(auth)/welcome"), 1700);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <ScreenContainer padding={28}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <View style={{ width: 148, height: 148, borderRadius: 42, alignItems: "center", justifyContent: "center", marginBottom: 28, borderWidth: 1, borderColor: "#49357C", backgroundColor: colors.surface }}>
          <Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI logo" resizeMode="contain" style={{ width: 132, height: 132, borderRadius: 34 }} />
        </View>
        <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 32, fontWeight: "800", letterSpacing: -0.5 }}>EvFlow <Text style={{ color: colors.accent }}>AI</Text></Text>
        <Text style={{ color: colors.muted, fontSize: 15, marginTop: 10, textAlign: "center" }}>Plan smarter. Focus deeper. Achieve more.</Text>
      </View>
      <View accessibilityLiveRegion="polite" style={{ minHeight: 54, alignItems: "center", justifyContent: "center", gap: 9 }}>
        <ActivityIndicator size="small" color={colors.accent} />
        <Text style={{ color: colors.muted, fontSize: 11, letterSpacing: 1.2 }}>PREPARING YOUR DAY</Text>
      </View>
    </ScreenContainer>
  );
}
