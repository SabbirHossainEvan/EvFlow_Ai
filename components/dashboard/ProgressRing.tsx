import { Text, View } from "react-native";
import { colors } from "../../constants/colors";

export interface ProgressRingProps { value: number; total: number; size?: number; strokeWidth?: number; label?: string; color?: string; }
export function ProgressRing({ value, total, size = 112, strokeWidth = 9, label = "completed", color = colors.primary }: ProgressRingProps) {
  const safeTotal = Math.max(0, total);
  const progress = safeTotal === 0 ? 0 : Math.min(1, Math.max(0, value / safeTotal));
  const count = 24;
  const dotSize = Math.max(4, strokeWidth);
  const radius = (size - dotSize) / 2;
  return <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: safeTotal, now: Math.min(Math.max(value, 0), safeTotal) }} accessibilityLabel={`${value} of ${safeTotal} ${label}`} style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
    {Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
      const active = index / count < progress;
      return <View key={index} style={{ position: "absolute", width: dotSize, height: dotSize, borderRadius: dotSize / 2, left: size / 2 + Math.cos(angle) * radius - dotSize / 2, top: size / 2 + Math.sin(angle) * radius - dotSize / 2, backgroundColor: active ? color : colors.elevated }} />;
    })}
    <Text style={{ color: colors.text, fontSize: Math.max(18, size * 0.22), fontWeight: "800" }}>{Math.round(progress * 100)}%</Text>
    <Text numberOfLines={1} style={{ maxWidth: size - 24, color: colors.muted, fontSize: 11 }}>{label}</Text>
  </View>;
}
