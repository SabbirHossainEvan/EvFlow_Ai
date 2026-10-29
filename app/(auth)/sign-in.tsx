import { useRef, useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import type { TextInputInstance } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppInput } from "../../components";
import { AuthPrimaryButton } from "../../components/auth/AuthFlowLayout";
import { colors } from "../../constants/colors";
import { createMockSession, isValidEmail } from "../../services/mockAuth";

export default function SignInScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const passwordInput = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const emailError = touched && email.trim().length > 0 && !isValidEmail(email) ? "Enter a valid email address." : undefined;
  const canSubmit = email.trim().length > 0 && password.length > 0 && !loading;

  async function submit() {
    setTouched(true);
    setMessage("");
    if (!email.trim() || !password || !isValidEmail(email)) return;
    setLoading(true);
    try {
      await createMockSession(email, remember);
      router.replace("/(tabs)");
    } catch {
      setMessage("We couldn’t sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "none"} contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingTop: insets.top + 24, paddingBottom: Math.max(insets.bottom, 24) }}>
        <View style={{ width: "100%", maxWidth: 430, alignSelf: "center" }}>
          <View style={{ alignItems: "center", marginBottom: 32 }}>
            <Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI logo" resizeMode="contain" style={{ width: 60, height: 60, borderRadius: 18, marginBottom: 20 }} />
            <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 28, fontWeight: "800", letterSpacing: -0.5 }}>Welcome back</Text>
            <Text style={{ color: colors.muted, fontSize: 14, marginTop: 8 }}>Sign in and get back into your flow.</Text>
          </View>
          <View style={{ gap: 18 }}>
            <AppInput label="Email" value={email} onChangeText={(value) => { setEmail(value); setMessage(""); }} onBlur={() => setTouched(true)} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" error={emailError} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => passwordInput.current?.focus()} />
            <AppInput inputRef={passwordInput} label="Password" value={password} onChangeText={(value) => { setPassword(value); setMessage(""); }} placeholder="Enter your password" secureTextEntry passwordToggle autoCapitalize="none" autoComplete="current-password" returnKeyType="done" submitBehavior="blurAndSubmit" onSubmitEditing={submit} />
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: -3 }}>
              <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: remember }} onPress={() => setRemember((value) => !value)} style={{ minHeight: 44, flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={{ width: 20, height: 20, borderRadius: 6, borderWidth: 1, borderColor: remember ? colors.primary : colors.border, backgroundColor: remember ? colors.primary : colors.surface, alignItems: "center", justifyContent: "center" }}>{remember ? <Text style={{ color: "white", fontSize: 13, fontWeight: "800" }}>✓</Text> : null}</View>
                <Text style={{ color: colors.muted, fontSize: 13 }}>Remember me</Text>
              </Pressable>
              <Pressable accessibilityRole="link" onPress={() => router.push("/(auth)/forgot-password")} hitSlop={8} style={{ minHeight: 44, justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>Forgot password?</Text></Pressable>
            </View>
            {message ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 13, textAlign: "center" }}>{message}</Text> : null}
            <AuthPrimaryButton label="Sign In" loading={loading} disabled={!canSubmit} onPress={submit} />
            <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center" }}>Demo mode · Any valid email and non-empty password will work.</Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 28, gap: 4 }}>
            <Text style={{ color: colors.muted, fontSize: 13 }}>New to EvFlow AI?</Text>
            <Pressable accessibilityRole="link" onPress={() => router.push("/(auth)/sign-up")} hitSlop={8} style={{ minHeight: 44, justifyContent: "center", paddingHorizontal: 4 }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>Create an account</Text></Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
