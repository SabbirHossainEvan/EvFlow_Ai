import { ActivityIndicator, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export function LoadingState({ label = "Loading…" }: { label?: string }) { return <View accessibilityRole="progressbar" accessibilityLabel={label} style={{ minHeight: 120, alignItems: "center", justifyContent: "center", gap: 12 }}><ActivityIndicator size="small" color={colors.accent} /><Text style={{ color: colors.muted, fontSize: 13 }}>{label}</Text></View>; }
