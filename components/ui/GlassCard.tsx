import type { ReactNode } from "react";
import { View } from "react-native";
import type { ViewProps } from "react-native";
import { colors } from "../../constants/colors";

export interface GlassCardProps extends ViewProps { children: ReactNode; elevated?: boolean; padding?: number }
export function GlassCard({ children, elevated = false, padding = 16, style, ...props }: GlassCardProps) {
  return <View {...props} style={[{ padding, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: elevated ? colors.elevated : colors.surface }, style]}>{children}</View>;
}
