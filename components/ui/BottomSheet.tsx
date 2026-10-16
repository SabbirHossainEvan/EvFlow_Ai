import type { ReactNode } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/colors";

export interface BottomSheetProps { visible: boolean; onClose: () => void; title: string; children: ReactNode; }
export function BottomSheet({ visible, onClose, title, children }: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
    <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(5,5,10,0.68)" }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close sheet" onPress={onClose} style={{ flex: 1 }} />
      <View style={{ maxHeight: "90%", paddingBottom: Math.max(insets.bottom, 16), borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }}>
        <View style={{ alignItems: "center", paddingTop: 10 }}><View style={{ width: 38, height: 4, borderRadius: 3, backgroundColor: colors.muted }} /></View>
        <View style={{ minHeight: 58, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20 }}><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: "700" }}>{title}</Text><Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close sheet" style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.muted, fontSize: 22 }}>×</Text></Pressable></View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 12 }}>{children}</ScrollView>
      </View>
    </View>
  </Modal>;
}
