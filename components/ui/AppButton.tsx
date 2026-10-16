import { ActivityIndicator, Pressable, Text } from "react-native";
import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import { colors } from "../../constants/colors";

export type AppButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export interface AppButtonProps extends Omit<PressableProps, "children" | "style"> {
  label: string;
  variant?: AppButtonVariant;
  size?: "regular" | "compact";
  loading?: boolean;
  fullWidth?: boolean;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

const variants: Record<AppButtonVariant, { background: string; foreground: string; border: string }> = {
  primary: { background: colors.primary, foreground: colors.text, border: colors.primary },
  secondary: { background: colors.elevated, foreground: colors.text, border: colors.border },
  ghost: { background: "transparent", foreground: colors.accent, border: "transparent" },
  danger: { background: "#3A202B", foreground: colors.danger, border: "#633044" },
};

export function AppButton({ label, variant = "primary", size = "regular", loading = false, disabled = false, fullWidth = false, radius = 14, accessibilityLabel, style, ...props }: AppButtonProps) {
  const palette = variants[variant];
  const unavailable = disabled || loading;
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      style={({ pressed }) => [{
        minHeight: size === "compact" ? 44 : 48,
        minWidth: 48,
        alignSelf: fullWidth ? "stretch" : "flex-start",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        paddingHorizontal: size === "compact" ? 14 : 18,
        borderRadius: radius,
        borderWidth: 1,
        borderColor: palette.border,
        backgroundColor: unavailable ? colors.elevated : palette.background,
        opacity: unavailable ? 0.58 : pressed ? 0.82 : 1,
      }, style]}
    >
      {loading ? <ActivityIndicator color={palette.foreground} /> : <Text style={{ color: unavailable ? colors.muted : palette.foreground, fontSize: size === "compact" ? 12 : 15, fontWeight: "700" }}>{label}</Text>}
    </Pressable>
  );
}
