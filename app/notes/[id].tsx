import { useEffect, useMemo, useRef, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { AppButton } from "../../components/ui/AppButton";
import { colors } from "../../constants/colors";

export default function NoteDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id: rawId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const isNew = id === "new";
  const navigation = useNavigation();
  const { notes, createNote, updateNote, deleteNote } = useProductivity();
  const note = notes.find((item) => item.id === id);
  const [title, setTitle] = useState(note?.title ?? "");
  const [body, setBody] = useState(note?.body ?? "");
  const [tagText, setTagText] = useState(note?.tags.join(", ") ?? "");
  const [baseline, setBaseline] = useState(() => JSON.stringify([note?.title ?? "", note?.body ?? "", note?.tags ?? []]));
  const savedRef = useRef(false);
  const tags = useMemo(() => tagText.split(",").map((tag) => tag.trim()).filter(Boolean), [tagText]);
  const isDirty = useMemo(() => JSON.stringify([title, body, tags]) !== baseline, [title, body, tags, baseline]);

  useEffect(() => navigation.addListener("beforeRemove" as never, (event: { preventDefault: () => void; data: { action: Parameters<typeof navigation.dispatch>[0] } }) => {
    if (!isDirty || savedRef.current) return;
    event.preventDefault();
    Alert.alert("Discard unsaved changes?", "Your edits haven’t been saved yet.", [
      { text: "Keep editing", style: "cancel" },
      { text: "Discard", style: "destructive", onPress: () => navigation.dispatch(event.data.action) },
    ]);
  }), [navigation, isDirty]);

  if (!isNew && !note) {
    return <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: "center", alignItems: "center", padding: 24, gap: 12 }}><Text style={{ color: colors.text, fontSize: 18, fontWeight: "800" }}>Note not found</Text><AppButton label="Back to Notes" onPress={() => router.replace("/notes" as import("expo-router").Href)} /></View>;
  }

  const save = () => {
    if (!title.trim() && !body.trim()) { Alert.alert("Add something first", "Write a title or a little note content before saving."); return; }
    const cleanTitle = title.trim() || "Untitled note";
    const cleanBody = body.trim();
    if (isNew) createNote(cleanTitle, cleanBody, tags);
    else updateNote(id!, cleanTitle, cleanBody, tags);
    savedRef.current = true;
    setBaseline(JSON.stringify([cleanTitle, cleanBody, tags]));
    router.replace("/notes" as import("expo-router").Href);
  };
  const remove = () => {
    if (!note) return;
    Alert.alert("Delete note?", `“${note.title}” will be deleted.`, [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: () => { savedRef.current = true; deleteNote(note.id); router.replace("/notes" as import("expo-router").Href); } }]);
  };

  return <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1, backgroundColor: colors.background }}>
    <View style={{ flex: 1, paddingTop: insets.top + 8 }}>
      <View style={{ minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: colors.border }}><Pressable accessibilityRole="button" onPress={() => router.back()} style={{ minWidth: 70, minHeight: 44, justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>‹ Notes</Text></Pressable><Text style={{ color: colors.muted, fontSize: 11 }}>{isNew ? "NEW NOTE" : "EDIT NOTE"}</Text><Pressable accessibilityRole="button" onPress={save} style={{ minWidth: 70, minHeight: 44, alignItems: "flex-end", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "800" }}>Save</Text></Pressable></View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: insets.bottom + 32, gap: 17 }}>
        <TextInput value={title} onChangeText={setTitle} placeholder="Note title" placeholderTextColor={colors.muted} maxLength={100} returnKeyType="next" style={{ color: colors.text, fontSize: 25, lineHeight: 32, fontWeight: "800", paddingVertical: 7 }} />
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 42, borderBottomWidth: 1, borderBottomColor: colors.border, borderTopWidth: 1, borderTopColor: colors.border }}><Text style={{ color: colors.accent, fontSize: 13 }}>#</Text><TextInput value={tagText} onChangeText={setTagText} placeholder="Add tags, separated by commas" placeholderTextColor={colors.muted} style={{ flex: 1, color: colors.text, fontSize: 12, paddingVertical: 10 }} /></View>
        {tags.length ? <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>{tags.map((tag) => <View key={tag} style={{ borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: "#211B35" }}><Text style={{ color: colors.accent, fontSize: 11 }}>#{tag}</Text></View>)}</View> : null}
        <TextInput value={body} onChangeText={setBody} placeholder="Write your thoughts…" placeholderTextColor={colors.muted} multiline textAlignVertical="top" style={{ minHeight: 280, color: colors.text, fontSize: 15, lineHeight: 24, paddingTop: 6 }} />
        {!isNew ? <Text style={{ color: colors.muted, fontSize: 10 }}>Last edited {new Date(note!.updatedAt).toLocaleString()}</Text> : null}
        <AppButton label="Save changes" fullWidth onPress={save} />
        {!isNew ? <AppButton label="Delete note" variant="danger" fullWidth onPress={remove} /> : null}
        {isDirty ? <Text style={{ color: colors.muted, fontSize: 10, textAlign: "center" }}>Unsaved changes</Text> : null}
      </ScrollView>
    </View>
  </KeyboardAvoidingView>;
}
