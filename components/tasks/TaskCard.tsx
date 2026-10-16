import { Pressable, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { GlassCard } from "../ui/GlassCard";
import { PriorityBadge, type Priority } from "./PriorityBadge";

export interface TaskCardProps { title: string; description?: string; dueLabel?: string; priority: Priority; completed: boolean; onToggle: () => void; onPress?: () => void; }
export function TaskCard({ title, description, dueLabel, priority, completed, onToggle, onPress }: TaskCardProps) {
  return <GlassCard padding={14} style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
    <Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityLabel={`${completed ? "Mark incomplete" : "Complete"}: ${title}`} accessibilityState={{ checked: completed }} hitSlop={6} style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}><View style={{ width: 22, height: 22, borderRadius: 7, borderWidth: 1.5, borderColor: completed ? colors.success : colors.muted, backgroundColor: completed ? colors.success : "transparent", alignItems: "center", justifyContent: "center" }}>{completed ? <Text style={{ color: colors.background, fontWeight: "900" }}>✓</Text> : null}</View></Pressable>
    <Pressable disabled={!onPress} onPress={onPress} accessibilityRole={onPress ? "button" : undefined} accessibilityLabel={onPress ? `Open task: ${title}` : undefined} style={{ flex: 1, gap: 7, paddingTop: 3 }}>
      <Text style={{ color: completed ? colors.muted : colors.text, fontSize: 15, fontWeight: "700", textDecorationLine: completed ? "line-through" : "none" }}>{title}</Text>
      {description ? <Text numberOfLines={2} style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>{description}</Text> : null}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 3 }}><PriorityBadge priority={priority} />{dueLabel ? <Text style={{ color: colors.muted, fontSize: 11 }}>{dueLabel}</Text> : null}</View>
    </Pressable>
  </GlassCard>;
}
