import { useState } from "react";
import type { Ref } from "react";
import { Pressable, Text, TextInput, View, type TextInputInstance, type TextInputProps } from "react-native";
import { colors } from "../../constants/colors";

export interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  hint?: string;
  passwordToggle?: boolean;
  inputRef?: Ref<TextInputInstance>;
}

export function AppInput({ label, error, hint, passwordToggle = false, secureTextEntry, accessibilityLabel, inputRef, ...inputProps }: AppInputProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = Boolean(secureTextEntry || passwordToggle);
  const showPassword = isPassword && !passwordVisible;
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: colors.text, fontSize: 14, fontWeight: "600" }}>{label}</Text>
      <View style={{ minHeight: 52, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: error ? colors.danger : colors.border, borderRadius: 14, backgroundColor: colors.surface, paddingHorizontal: 14 }}>
        <TextInput
          {...inputProps}
          ref={inputRef}
          accessibilityLabel={accessibilityLabel ?? label}
          secureTextEntry={showPassword}
          placeholderTextColor={colors.muted}
          selectionColor={colors.accent}
          style={[{ flex: 1, minHeight: 50, color: colors.text, fontSize: 15, paddingVertical: 10 }, inputProps.style]}
        />
        {isPassword ? (
          <Pressable accessibilityRole="button" accessibilityLabel={passwordVisible ? "Hide password" : "Show password"} accessibilityState={{ selected: passwordVisible }} onPress={() => setPasswordVisible((visible) => !visible)} hitSlop={8} style={{ minWidth: 48, minHeight: 44, alignItems: "flex-end", justifyContent: "center" }}>
            <Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>{passwordVisible ? "HIDE" : "SHOW"}</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 12 }}>{error}</Text> : hint ? <Text style={{ color: colors.muted, fontSize: 12 }}>{hint}</Text> : null}
    </View>
  );
}
