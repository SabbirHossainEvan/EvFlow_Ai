import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import type { ScrollViewProps, ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";

interface BaseProps { children: ReactNode; edges?: ("top" | "bottom")[]; padding?: number; backgroundColor?: string }
type ScreenContainerProps = BaseProps & ({ scroll?: false; contentContainerStyle?: ViewProps["style"] } | { scroll: true; contentContainerStyle?: ScrollViewProps["contentContainerStyle"] });

export function ScreenContainer({ children, edges = ["top", "bottom"], padding = 20, backgroundColor = colors.background, scroll = false, contentContainerStyle }: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  const safeStyle = { flex: 1 as const, backgroundColor, paddingTop: edges.includes("top") ? insets.top : 0, paddingBottom: edges.includes("bottom") ? insets.bottom : 0 };
  if (scroll) return <ScrollView style={safeStyle} contentContainerStyle={[{ padding, flexGrow: 1 }, contentContainerStyle]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>;
  return <View style={[safeStyle, { padding }, contentContainerStyle]}>{children}</View>;
}
