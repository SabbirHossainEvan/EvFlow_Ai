import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { colors } from "../../constants/colors";

export interface EmptyStateProps { title: string; description?: string; action?: ReactNode; icon?: ReactNode; }
export function EmptyState({ title, description, action, icon }: EmptyStateProps) { return <View style={{ minHeight: 200, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 }}>
  {icon ?? <Text accessibilityElementsHidden style={{ color: colors.accent, fontSize: 32 }}>✦</Text>}<Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: "700", textAlign: "center" }}>{title}</Text>{description ? <Text style={{ color: colors.muted, fontSize: 14, lineHeight: 21, textAlign: "center" }}>{description}</Text> : null}{action}
</View>; }
