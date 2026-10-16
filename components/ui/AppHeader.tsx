import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export interface AppHeaderProps { title: string; subtitle?: string; onBack?: () => void; leading?: ReactNode; action?: ReactNode; }
export function AppHeader({ title, subtitle, onBack, leading, action }: AppHeaderProps) {
  return <View style={{ minHeight: 56, flexDirection: "row", alignItems: "center", gap: 12 }}>
    {leading ?? (onBack ? <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: colors.surface }}><Text style={{ color: colors.text, fontSize: 24 }}>‹</Text></Pressable> : null)}
    <View style={{ flex: 1 }}><Text accessibilityRole="header" numberOfLines={1} style={{ color: colors.text, fontSize: 20, fontWeight: "700" }}>{title}</Text>{subtitle ? <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{subtitle}</Text> : null}</View>
    {action}
  </View>;
}
