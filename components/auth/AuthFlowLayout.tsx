import { useState, type ReactNode, type Ref } from "react";
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import type { PressableProps, TextInputInstance, TextInputProps } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AuthFlowLayout({ step, title, description, children }: { step: number; title: string; description: string; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-[#0B0B12]">
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "none"}
        contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 8, paddingBottom: Math.max(insets.bottom, 20) }}
      >
        <View className="mx-auto w-full max-w-[460px] flex-1 px-6 py-3">
          <View className="mb-7 flex-row items-center justify-between">
            <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-2xl border border-[#302E40] bg-[#151520]">
              <Text className="text-xl text-[#F7F6FC]">‹</Text>
            </Pressable>
            <View className="flex-row items-center gap-2">
              <Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI" resizeMode="contain" className="h-7 w-7 rounded-lg" />
              <Text className="text-sm font-semibold italic text-[#F7F6FC]">evflow <Text className="not-italic text-[#C4B5FD]">AI</Text></Text>
            </View>
            <View className="min-w-11 items-end">
              <Text className="rounded-full border border-[#302E40] bg-[#151520] px-3 py-2 text-xs font-semibold text-[#A4A1B5]">0{step} / 03</Text>
            </View>
          </View>

          <View className="flex-1 justify-center pb-6">
            <View className="mb-5 h-1.5 overflow-hidden rounded-full bg-[#202033]">
              <View className="h-full rounded-full bg-[#8B5CF6]" style={{ width: `${(step / 3) * 100}%` }} />
            </View>
            <Text className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#A78BFA]">Account recovery</Text>
            <Text accessibilityRole="header" className="text-3xl font-extrabold tracking-tight text-[#F7F6FC]">{title}</Text>
            <Text className="mb-7 mt-2 text-sm leading-6 text-[#A4A1B5]">{description}</Text>
            {children}
          </View>
          <Text className="pb-2 text-center text-xs text-[#686577]">Secure your focus. Get back to your flow.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type AuthFieldProps = Omit<TextInputProps, "secureTextEntry"> & {
  label: string;
  error?: string;
  secure?: boolean;
  inputRef?: Ref<TextInputInstance>;
  inputClassName?: string;
};

export function AuthField({ label, error, secure = false, inputRef, inputClassName, ...inputProps }: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-[#F7F6FC]">{label}</Text>
      <View className={`min-h-[58px] flex-row items-center rounded-2xl border bg-[#151520] px-4 ${error ? "border-[#FB7185]" : "border-[#302E40]"}`}>
        <TextInput
          {...inputProps}
          ref={inputRef}
          secureTextEntry={secure && !visible}
          placeholderTextColor="#777487"
          selectionColor="#C4B5FD"
          className={`min-h-[56px] flex-1 py-3 text-[15px] text-[#F7F6FC] ${inputClassName ?? ""}`}
        />
        {secure ? (
          <Pressable accessibilityRole="button" accessibilityLabel={visible ? "Hide password" : "Show password"} onPress={() => setVisible((value) => !value)} className="ml-2 min-h-11 min-w-12 items-end justify-center">
            <Text className="text-xs font-bold text-[#C4B5FD]">{visible ? "HIDE" : "SHOW"}</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? <Text accessibilityRole="alert" className="text-xs text-[#FB7185]">{error}</Text> : null}
    </View>
  );
}

export function AuthPrimaryButton({ label, loading = false, disabled = false, ...props }: { label: string; loading?: boolean } & Omit<PressableProps, "children">) {
  const unavailable = Boolean(loading || disabled);
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      className={`mt-2 min-h-[54px] flex-row items-center justify-center rounded-2xl border border-[#6339F1] bg-[#5428E8] px-5 ${unavailable ? "opacity-50" : "active:opacity-80"}`}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text className="text-[15px] font-bold text-white">{label}</Text>}
    </Pressable>
  );
}

export function AuthNotice({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "error" | "success" }) {
  const toneClass = tone === "error" ? "border-[#633044] bg-[#3A202B] text-[#FDA4AF]" : tone === "success" ? "border-[#245C4D] bg-[#112A25] text-[#6EE7B7]" : "border-[#302E40] bg-[#151520] text-[#A4A1B5]";
  return <Text accessibilityRole={tone === "error" ? "alert" : undefined} className={`rounded-2xl border px-4 py-3 text-center text-xs leading-5 ${toneClass}`}>{children}</Text>;
}

export function AuthTextLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="link" onPress={onPress} className="min-h-11 items-center justify-center px-2">
      <Text className="text-sm font-bold text-[#C4B5FD]">{label}</Text>
    </Pressable>
  );
}
