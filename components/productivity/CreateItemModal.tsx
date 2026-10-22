import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppButton } from "../ui/AppButton";
import { AppInput } from "../ui/AppInput";
import { colors } from "../../constants/colors";
import type { Priority } from "../tasks/PriorityBadge";

type CreateItemModalProps = {
  visible: boolean;
  mode: "task" | "note";
  onClose: () => void;
  onCreateTask: (task: { title: string; priority: Priority; dueLabel: string }) => void;
  onCreateNote: (title: string, body: string) => void;
};

export function CreateItemModal({ visible, mode, onClose, onCreateTask, onCreateNote }: CreateItemModalProps) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [error, setError] = useState("");
  const isTask = mode === "task";

  function close() {
    setTitle("");
    setBody("");
    setPriority("Medium");
    setError("");
    onClose();
  }

  function save() {
    if (!title.trim()) {
      setError(isTask ? "Give your task a name first." : "Add a title for your note.");
      return;
    }
    if (isTask) onCreateTask({ title: title.trim(), priority, dueLabel: "Today" });
    else onCreateNote(title.trim(), body.trim());
    close();
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={close} statusBarTranslucent>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(5, 5, 10, 0.72)" }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close dialog" onPress={close} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} />
        <View style={{ maxHeight: "92%", borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, paddingHorizontal: 22, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 20) }}>
          <View style={{ width: 42, height: 4, borderRadius: 3, alignSelf: "center", backgroundColor: colors.border, marginBottom: 22 }} />
          <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "none"} contentContainerStyle={{ gap: 18, paddingBottom: 10 }}>
            <View style={{ gap: 6 }}>
              <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 23, fontWeight: "800" }}>{isTask ? "Add a task" : "New note"}</Text>
              <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 19 }}>{isTask ? "Keep it clear and focused. You can refine the details later." : "Capture a thought before it slips away."}</Text>
            </View>
            <AppInput label={isTask ? "Task name" : "Note title"} value={title} onChangeText={(value) => { setTitle(value); setError(""); }} placeholder={isTask ? "What needs to get done?" : "Give this note a title"} returnKeyType={isTask ? "done" : "next"} />
            {isTask ? (
              <View style={{ gap: 10 }}>
                <Text style={{ color: colors.text, fontSize: 14, fontWeight: "600" }}>Priority</Text>
                <View style={{ flexDirection: "row", gap: 9 }}>
                  {(["Low", "Medium", "High"] as const).map((item) => {
                    const selected = priority === item;
                    return <Pressable key={item} onPress={() => setPriority(item)} accessibilityRole="radio" accessibilityState={{ selected }} style={{ flex: 1, minHeight: 44, borderWidth: 1, borderColor: selected ? colors.primary : colors.border, borderRadius: 13, alignItems: "center", justifyContent: "center", backgroundColor: selected ? "#241A3E" : colors.surface }}><Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 12, fontWeight: "700" }}>{item}</Text></Pressable>;
                  })}
                </View>
              </View>
            ) : (
              <View style={{ gap: 8 }}>
                <Text style={{ color: colors.text, fontSize: 14, fontWeight: "600" }}>Note</Text>
                <TextInput value={body} onChangeText={setBody} placeholder="Write a few thoughts…" placeholderTextColor={colors.muted} multiline textAlignVertical="top" style={{ minHeight: 112, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14, color: colors.text, backgroundColor: colors.surface, fontSize: 14, lineHeight: 21 }} />
              </View>
            )}
            {error ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 12 }}>{error}</Text> : null}
            <View style={{ gap: 10, marginTop: 2 }}>
              <AppButton label={isTask ? "Add Task" : "Save Note"} fullWidth onPress={save} />
              <AppButton label="Cancel" fullWidth variant="secondary" onPress={close} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
