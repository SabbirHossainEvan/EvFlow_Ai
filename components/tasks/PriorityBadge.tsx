import { Text, View } from "react-native";
import { colors } from "../../constants/colors";

export type Priority = "Low" | "Medium" | "High";
const palette: Record<Priority, { text: string; bg: string }> = { Low: { text: colors.success, bg: "#15342B" }, Medium: { text: colors.warning, bg: "#382F1B" }, High: { text: colors.danger, bg: "#3A202B" } };
export function PriorityBadge({ priority }: { priority: Priority }) { const tone = palette[priority]; return <View accessibilityLabel={`${priority} priority`} style={{ alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: tone.bg }}><Text style={{ color: tone.text, fontSize: 11, fontWeight: "700" }}>{priority}</Text></View>; }
