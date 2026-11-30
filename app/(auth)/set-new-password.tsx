import { useRef, useState } from "react";
import type { TextInputInstance } from "react-native";
import { Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AuthField, AuthFlowLayout, AuthNotice, AuthPrimaryButton } from "../../components/auth/AuthFlowLayout";

export default function SetNewPasswordScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string | string[] }>();
  const email = Array.isArray(params.email) ? params.email[0] : params.email;
  const confirmInput = useRef<TextInputInstance>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [error, setError] = useState("");
  const passwordError = touched && password.length > 0 && password.length < 8 ? "Use at least 8 characters." : undefined;
  const confirmError = touched && confirmPassword.length > 0 && confirmPassword !== password ? "Passwords don’t match." : undefined;
  const canSubmit = password.length > 0 && confirmPassword.length > 0;

  function submit() {
    setTouched(true);
    setError("");
    if (!password || !confirmPassword) {
      setError("Complete both password fields to continue.");
      return;
    }
    if (password.length < 8 || password !== confirmPassword) return;
    setUpdated(true);
  }

  return (
    <AuthFlowLayout
      step={3}
      title={updated ? "You’re all set" : "Set a new password"}
      description={updated ? "Your demo recovery flow is complete." : "Choose a strong password you haven’t used before."}
    >
      {updated ? (
        <View className="gap-5">
          <AuthNotice tone="success">Password reset was simulated for {email ?? "your account"}. No password was changed or sent to a server.</AuthNotice>
          <AuthPrimaryButton label="Back to sign in" onPress={() => router.replace("/(auth)/sign-in")} />
        </View>
      ) : (
        <View className="gap-5">
          <AuthField
            label="New password"
            value={password}
            onChangeText={(value) => { setPassword(value); setError(""); }}
            onBlur={() => setTouched(true)}
            error={passwordError}
            placeholder="At least 8 characters"
            secure
            autoCapitalize="none"
            autoComplete="new-password"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => confirmInput.current?.focus()}
          />
          <AuthField
            label="Confirm new password"
            inputRef={confirmInput}
            value={confirmPassword}
            onChangeText={(value) => { setConfirmPassword(value); setError(""); }}
            onBlur={() => setTouched(true)}
            error={confirmError}
            placeholder="Enter your password again"
            secure
            autoCapitalize="none"
            autoComplete="new-password"
            returnKeyType="done"
            submitBehavior="blurAndSubmit"
            onSubmitEditing={submit}
          />
          <Text className="-mt-1 text-xs leading-5 text-[#777487]">Use at least 8 characters. A mix of letters, numbers, and symbols is stronger.</Text>
          {error ? <AuthNotice tone="error">{error}</AuthNotice> : null}
          <AuthPrimaryButton label="Update password" disabled={!canSubmit} onPress={submit} />
        </View>
      )}
      
    </AuthFlowLayout>
  );
}
