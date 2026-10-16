import { Text, View } from "react-native";
import { GlassCard } from "../ui/GlassCard";
import { colors } from "../../constants/colors";

export interface StatCardProps { label: string; value: string | number; caption?: string; trend?: string; }
export function StatCard({ label, value, caption, trend }: StatCardProps) {
  return <GlassCard style={{ flex: 1, minWidth: 140 }}><Text style={{ color: colors.muted, fontSize: 13 }}>{label}</Text><View style={{ flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 10 }}><Text style={{ color: colors.text, fontSize: 25, fontWeight: "800" }}>{value}</Text>{trend ? <Text style={{ color: colors.success, fontSize: 12, fontWeight: "700" }}>{trend}</Text> : null}</View>{caption ? <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>{caption}</Text> : null}</GlassCard>;
}
