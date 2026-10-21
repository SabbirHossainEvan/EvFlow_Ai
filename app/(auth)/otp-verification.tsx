import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AuthField, AuthFlowLayout, AuthNotice, AuthPrimaryButton, AuthTextLink } from "../../components/auth/AuthFlowLayout";

const DEMO_CODE = "246810";

export default function OtpVerificationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string | string[] }>();
  const email = Array.isArray(params.email) ? params.email[0] : params.email ?? "your email";
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(30);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  function verify() {
    setError("");
    if (code.length !== 6) {
      setError("Enter all 6 digits to continue.");
      return;
    }
    if (code !== DEMO_CODE) {
      setError("That code doesn’t match. Check the demo code and try again.");
      return;
    }
    router.push({ pathname: "/(auth)/set-new-password", params: { email } });
  }

  function resendCode() {
    if (seconds > 0) return;
    setCode("");
    setError("");
    setResent(true);
    setSeconds(30);
  }

  return (
    <AuthFlowLayout step={2} title="Check your inbox" description={`Enter the 6-digit code sent to ${email}.`}>
      <View className="gap-5">
        <AuthField
          label="Verification code"
          value={code}
          onChangeText={(value) => { setCode(value.replace(/\D/g, "").slice(0, 6)); setError(""); }}
          error={error || undefined}
          placeholder="000000"
          keyboardType="number-pad"
          autoComplete="one-time-code"
          maxLength={6}
          textContentType="oneTimeCode"
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          onSubmitEditing={verify}
          inputClassName="text-center text-2xl font-bold tracking-[10px]"
        />
        <View className="rounded-2xl border border-[#302E40] bg-[#151520] px-4 py-3">
          <Text className="text-center text-xs leading-5 text-[#A4A1B5]">Demo verification code</Text>
          <Text className="mt-1 text-center text-lg font-extrabold tracking-[5px] text-[#C4B5FD]">{DEMO_CODE}</Text>
        </View>
        {resent ? <AuthNotice tone="success">A new demo code is ready: {DEMO_CODE}</AuthNotice> : null}
        <AuthPrimaryButton label="Verify code" disabled={code.length !== 6} onPress={verify} />
        <View className="flex-row flex-wrap items-center justify-center">
          <Text className="text-sm text-[#A4A1B5]">Didn’t receive a code? </Text>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: seconds > 0 }} disabled={seconds > 0} onPress={resendCode} className="min-h-11 justify-center px-1">
            <Text className={`text-sm font-bold ${seconds === 0 ? "text-[#C4B5FD]" : "text-[#777487]"}`}>{seconds > 0 ? `Resend in 0:${String(seconds).padStart(2, "0")}` : "Resend code"}</Text>
          </Pressable>
        </View>
        <AuthTextLink label="Change email address" onPress={() => router.replace("/(auth)/forgot-password")} />
      </View>
    </AuthFlowLayout>
  );
}
