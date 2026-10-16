import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppButton, AppInput, ScreenContainer } from "../../components";
import { colors } from "../../constants/colors";

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState<string | null>(null);
  return <ScreenContainer scroll padding={24}>
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, justifyContent: "center", paddingTop: 24, paddingBottom: Math.max(insets.bottom, 24) }}>
      <View style={{ alignItems: "center", marginBottom: 38 }}>
        <Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI logo" resizeMode="cover" style={{ width: 72, height: 72, borderRadius: 22, marginBottom: 20 }} />
        <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 28, fontWeight: "800" }}>Welcome back</Text>
        <Text style={{ color: colors.muted, fontSize: 14, marginTop: 8, textAlign: "center" }}>Sign in to make today count.</Text>
      </View>
      <View style={{ gap: 18 }}>
        <AppInput label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        <AppInput label="Password" placeholder="Enter your password" secureTextEntry passwordToggle autoCapitalize="none" />
        <AppButton label="Sign In" fullWidth onPress={() => setMessage("Sign-in is a preview and is not connected yet.")} />
        {message ? <Text accessibilityRole="alert" style={{ color: colors.accent, fontSize: 12, textAlign: "center" }}>{message}</Text> : null}
        <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 2 }}>Demo sign-in UI · Your account experience will be connected later.</Text>
      </View>
      <Text style={{ color: colors.muted, fontSize: 13, textAlign: "center", marginTop: 28 }}>New to EvFlow AI? <Text style={{ color: colors.accent, fontWeight: "700" }}>Create an account</Text></Text>
    </KeyboardAvoidingView>
  </ScreenContainer>;
}
