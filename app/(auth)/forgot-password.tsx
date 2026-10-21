import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AuthField, AuthFlowLayout, AuthNotice, AuthPrimaryButton, AuthTextLink } from "../../components/auth/AuthFlowLayout";
import { isValidEmail } from "../../services/mockAuth";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const emailError = touched && email.trim().length > 0 && !isValidEmail(email) ? "Enter a valid email address." : undefined;
  const canContinue = email.trim().length > 0 && !loading;

  async function submit() {
    setTouched(true);
    setMessage("");
    if (!isValidEmail(email)) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    setLoading(false);
    router.push({ pathname: "/(auth)/otp-verification", params: { email: email.trim().toLowerCase() } });
  }

  return (
    <AuthFlowLayout step={1} title="Forgot password?" description="Enter the email address connected to your account. We’ll guide you through resetting your password.">
      <View className="gap-5">
        <AuthField
          label="Email address"
          value={email}
          onChangeText={(value) => { setEmail(value); setMessage(""); }}
          onBlur={() => setTouched(true)}
          error={emailError}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          onSubmitEditing={submit}
        />
        {message ? <AuthNotice>{message}</AuthNotice> : null}
        <AuthPrimaryButton label="Continue" loading={loading} disabled={!canContinue} onPress={submit} />
        <Text className="text-center text-xs leading-5 text-[#777487]">Demo recovery only. No email will be sent; the next screen shows a sample verification code.</Text>
        <AuthTextLink label="Back to sign in" onPress={() => router.replace("/(auth)/sign-in")} />
      </View>
    </AuthFlowLayout>
  );
}
