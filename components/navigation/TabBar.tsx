import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";

export interface TabItem { key: string; label: string; icon: string; accessibilityLabel?: string; }
export interface TabBarProps { items: TabItem[]; activeKey: string; onSelect: (key: string) => void; }
export function TabBar({ items, activeKey, onSelect }: TabBarProps) {
  const insets = useSafeAreaInsets();
  return <View accessibilityRole="tablist" style={{ flexDirection: "row", paddingTop: 8, paddingBottom: Math.max(insets.bottom, 8), paddingHorizontal: 6, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface }}>
    {items.map((item) => { const selected = item.key === activeKey; return <Pressable key={item.key} onPress={() => onSelect(item.key)} accessibilityRole="tab" accessibilityLabel={item.accessibilityLabel ?? item.label} accessibilityState={{ selected }} style={{ minWidth: 48, minHeight: 48, flex: 1, alignItems: "center", justifyContent: "center", gap: 3 }}><Text style={{ fontSize: 18, color: selected ? colors.accent : colors.muted }}>{item.icon}</Text><Text numberOfLines={1} style={{ fontSize: 10, fontWeight: selected ? "700" : "500", color: selected ? colors.accent : colors.muted }}>{item.label}</Text></Pressable>; })}
  </View>;
}
