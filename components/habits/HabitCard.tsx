import { Pressable, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { GlassCard } from "../ui/GlassCard";

export interface HabitCardProps { name: string; description?: string; streak: number; completedToday: boolean; onToggle: () => void; }
export function HabitCard({ name, description, streak, completedToday, onToggle }: HabitCardProps) {
  return <GlassCard padding={14} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
    <View style={{ flex: 1, gap: 5 }}><Text style={{ color: colors.text, fontSize: 15, fontWeight: "700" }}>{name}</Text>{description ? <Text style={{ color: colors.muted, fontSize: 12 }}>{description}</Text> : null}<Text style={{ color: colors.accent, fontSize: 12 }}>🔥 {streak} day streak</Text></View>
    <Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityLabel={`${completedToday ? "Undo" : "Mark"} ${name} for today`} accessibilityState={{ checked: completedToday }} style={{ minWidth: 64, minHeight: 48, borderRadius: 14, paddingHorizontal: 12, alignItems: "center", justifyContent: "center", backgroundColor: completedToday ? "#15342B" : colors.elevated }}><Text style={{ color: completedToday ? colors.success : colors.muted, fontSize: 12, fontWeight: "700" }}>{completedToday ? "DONE ✓" : "TODAY"}</Text></Pressable>
  </GlassCard>;
}
