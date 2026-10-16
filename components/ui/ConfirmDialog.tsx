import { Modal, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { AppButton } from "./AppButton";

export interface ConfirmDialogProps { visible: boolean; title: string; message: string; confirmLabel?: string; cancelLabel?: string; destructive?: boolean; onConfirm: () => void; onCancel: () => void; }
export function ConfirmDialog({ visible, title, message, confirmLabel = "Confirm", cancelLabel = "Cancel", destructive = false, onConfirm, onCancel }: ConfirmDialogProps) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "rgba(5,5,10,0.72)" }}><View accessibilityViewIsModal style={{ width: "100%", maxWidth: 420, padding: 20, gap: 12, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }}>
      <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: "700" }}>{title}</Text><Text style={{ color: colors.muted, fontSize: 14, lineHeight: 21 }}>{message}</Text>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 6 }}><AppButton label={cancelLabel} variant="secondary" onPress={onCancel} /><AppButton label={confirmLabel} variant={destructive ? "danger" : "primary"} onPress={onConfirm} /></View>
    </View></View>
  </Modal>;
}
