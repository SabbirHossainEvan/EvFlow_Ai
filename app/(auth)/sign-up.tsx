import { useRef, useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import type { TextInputInstance } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppInput } from "../../components";
import { AuthPrimaryButton } from "../../components/auth/AuthFlowLayout";
import { colors } from "../../constants/colors";
import { createMockSession, isValidEmail } from "../../services/mockAuth";

export default function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const passwordInput = useRef<TextInputInstance>(null);
  const confirmPasswordInput = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const emailError = touched && email.trim().length > 0 && !isValidEmail(email) ? "Enter a valid email address." : undefined;
  const passwordError = touched && password.length > 0 && password.length < 8 ? "Use at least 8 characters." : undefined;
  const confirmError = touched && confirmPassword.length > 0 && confirmPassword !== password ? "Passwords don’t match." : undefined;
  const canSubmit = email.trim().length > 0 && password.length > 0 && confirmPassword.length > 0 && !loading;

  async function submit() {
    setTouched(true);
    setMessage("");
    if (!email.trim() || !password || !confirmPassword || !isValidEmail(email) || password.length < 8 || password !== confirmPassword) return;
    setLoading(true);
    try {
      await createMockSession(email, true);
      router.replace("/(tabs)");
    } catch {
      setMessage("We couldn’t create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "none"} contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingTop: insets.top + 24, paddingBottom: Math.max(insets.bottom, 24) }}>
        <View style={{ width: "100%", maxWidth: 430, alignSelf: "center" }}>
          <View style={{ alignItems: "center", marginBottom: 28 }}>
            <Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI logo" resizeMode="contain" style={{ width: 56, height: 56, borderRadius: 17, marginBottom: 18 }} />
            <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 27, fontWeight: "800", letterSpacing: -0.5 }}>Create your account</Text>
            <Text style={{ color: colors.muted, fontSize: 14, marginTop: 8, textAlign: "center" }}>A calmer, more focused day starts here.</Text>
          </View>
          <View style={{ gap: 16 }}>
            <AppInput label="Email" value={email} onChangeText={(value) => { setEmail(value); setMessage(""); }} onBlur={() => setTouched(true)} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" error={emailError} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => passwordInput.current?.focus()} />
            <AppInput inputRef={passwordInput} label="Password" value={password} onChangeText={(value) => { setPassword(value); setMessage(""); }} placeholder="At least 8 characters" secureTextEntry passwordToggle autoCapitalize="none" autoComplete="new-password" error={passwordError} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => confirmPasswordInput.current?.focus()} />
            <AppInput inputRef={confirmPasswordInput} label="Confirm password" value={confirmPassword} onChangeText={(value) => { setConfirmPassword(value); setMessage(""); }} placeholder="Enter your password again" secureTextEntry passwordToggle autoCapitalize="none" autoComplete="new-password" error={confirmError} returnKeyType="done" submitBehavior="blurAndSubmit" onSubmitEditing={submit} />
            {message ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 13, textAlign: "center" }}>{message}</Text> : null}
            <AuthPrimaryButton label="Create Account" loading={loading} disabled={!canSubmit} onPress={submit} />
            <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center" }}>Demo mode · No account or password is sent to a server.</Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 24, gap: 4 }}>
            <Text style={{ color: colors.muted, fontSize: 13 }}>Already have an account?</Text>
            <Pressable accessibilityRole="link" onPress={() => router.replace("/(auth)/sign-in")} hitSlop={8} style={{ minHeight: 44, justifyContent: "center", paddingHorizontal: 4 }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>Sign in</Text></Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
