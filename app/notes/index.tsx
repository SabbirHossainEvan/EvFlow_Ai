import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useProductivity, type ProductivityNote } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

function editedLabel(note: ProductivityNote) {
  const date = new Date(note.updatedAt || note.createdAt);
  const today = new Date();
  const day = (value: Date) => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
  const diff = Math.round((day(today) - day(date)) / 86400000);
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  if (diff === 0) return `Edited today · ${time}`;
  if (diff === 1) return `Edited yesterday · ${time}`;
  return `Edited ${date.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}

function NoteCard({ note, onOpen, onPin, onDelete }: { note: ProductivityNote; onOpen: () => void; onPin: () => void; onDelete: () => void }) {
  return <View style={{ borderRadius: 18, borderWidth: 1, borderColor: note.pinned ? "#59417F" : colors.border, backgroundColor: colors.surface, padding: 15, gap: 10 }}>
    <Pressable onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Open note: ${note.title}`} style={({ pressed }) => ({ flexDirection: "row", alignItems: "flex-start", gap: 10, opacity: pressed ? 0.8 : 1 })}>
      <View style={{ flex: 1, gap: 5 }}><Text numberOfLines={2} style={{ color: colors.text, fontSize: 16, fontWeight: "800", lineHeight: 21 }}>{note.title || "Untitled note"}</Text><Text numberOfLines={3} style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>{note.body || "No note content"}</Text></View>
      <View style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: 11, backgroundColor: note.pinned ? "#30204F" : colors.elevated }}><Text style={{ color: note.pinned ? colors.accent : colors.muted, fontSize: 17 }}>{note.pinned ? "◆" : "◇"}</Text></View>
    </Pressable>
    {note.tags.length ? <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>{note.tags.slice(0, 3).map((tag) => <View key={tag} style={{ borderRadius: 99, paddingHorizontal: 9, paddingVertical: 4, backgroundColor: "#211B35" }}><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "600" }}>#{tag}</Text></View>)}</View> : null}
    <Text style={{ color: "#817E92", fontSize: 10 }}>{editedLabel(note)}</Text>
    <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 12, borderTopWidth: 1, borderTopColor: "#292738", paddingTop: 8 }}><Pressable accessibilityRole="button" accessibilityLabel={note.pinned ? "Unpin note" : "Pin note"} onPress={onPin} hitSlop={8} style={{ minHeight: 32, justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>{note.pinned ? "Unpin" : "Pin"}</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel={`Delete ${note.title}`} onPress={onDelete} hitSlop={8} style={{ minHeight: 32, justifyContent: "center", paddingHorizontal: 3 }}><Text style={{ color: colors.danger, fontSize: 11, fontWeight: "700" }}>Delete</Text></Pressable></View>
  </View>;
}

export default function NotesScreen() {
  const nav = useRouter();
  const { notes, toggleNotePin, deleteNote } = useProductivity();
  const [query, setQuery] = useState("");
  const matching = useMemo(() => notes.filter((note) => `${note.title} ${note.body} ${note.tags.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()), [notes, query]);
  const pinned = matching.filter((note) => note.pinned);
  const others = matching.filter((note) => !note.pinned);
  const removeNote = (note: ProductivityNote) => Alert.alert("Delete note?", `“${note.title || "Untitled note"}” will be deleted.`, [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: () => deleteNote(note.id) }]);
  const openNote = (id: string) => nav.push({ pathname: "/notes/[id]", params: { id } });
  const newNote = () => nav.push({ pathname: "/notes/[id]", params: { id: "new" } });

  return <SafeAreaView edges={["top", "right", "bottom", "left"]} style={{ flex: 1, backgroundColor: colors.background }}>
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 12, paddingBottom: 20, paddingHorizontal: 20, gap: 18 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", letterSpacing: 0.8 }}>CAPTURE WHAT MATTERS</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 3 }}>Notes</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{notes.length} note{notes.length === 1 ? "" : "s"} · ideas, reflections, and plans</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Back to home" onPress={() => router.replace("/(tabs)")} style={{ width: 42, height: 42, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 20 }}>⌂</Text></Pressable></View>
      <View style={{ minHeight: 48, flexDirection: "row", alignItems: "center", gap: 9, borderWidth: 1, borderColor: colors.border, borderRadius: 15, backgroundColor: colors.surface, paddingHorizontal: 13 }}><Text style={{ color: colors.muted, fontSize: 18 }}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search title, content, or tags" placeholderTextColor={colors.muted} returnKeyType="search" style={{ flex: 1, color: colors.text, fontSize: 13, paddingVertical: 10 }} />{query ? <Pressable onPress={() => setQuery("")} hitSlop={8}><Text style={{ color: colors.muted, fontSize: 17 }}>×</Text></Pressable> : null}</View>
      {pinned.length ? <View style={{ gap: 10 }}><View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}><Text style={{ color: colors.accent, fontSize: 13 }}>◆</Text><Text style={{ color: colors.text, fontSize: 15, fontWeight: "800" }}>Pinned</Text></View>{pinned.map((note) => <NoteCard key={note.id} note={note} onOpen={() => openNote(note.id)} onPin={() => toggleNotePin(note.id)} onDelete={() => removeNote(note)} />)}</View> : null}
      <View style={{ gap: 10 }}><Text style={{ color: colors.text, fontSize: 15, fontWeight: "800" }}>{pinned.length ? "Recent notes" : "Your notes"}</Text>{others.map((note) => <NoteCard key={note.id} note={note} onOpen={() => openNote(note.id)} onPin={() => toggleNotePin(note.id)} onDelete={() => removeNote(note)} />)}</View>
      {matching.length === 0 ? <View style={{ minHeight: 220, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 }}><Text style={{ color: colors.accent, fontSize: 30 }}>{query ? "⌕" : "▤"}</Text><Text style={{ color: colors.text, fontSize: 16, fontWeight: "800" }}>{query ? "No matching notes" : "Start with a blank page"}</Text><Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: "center" }}>{query ? "Try a different title, phrase, or tag." : "Save a thought, plan, or reflection. Your notes stay on this device for this demo."}</Text></View> : null}
    </ScrollView>
    <Pressable accessibilityRole="button" accessibilityLabel="Create a new note" onPress={newNote} style={({ pressed }) => ({ width: 220, minHeight: 56, alignSelf: "center", marginBottom: 12, borderRadius: 17, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: pressed ? "#7647E8" : colors.primary, elevation: 4, shadowColor: colors.primary, shadowOpacity: 0.24, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } })}><View style={{ width: 30, height: 30, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.18)" }}><Text style={{ color: "white", fontSize: 20, lineHeight: 23, fontWeight: "500" }}>＋</Text></View><Text style={{ color: "white", fontSize: 14, fontWeight: "800" }}>New note</Text></Pressable>
  </SafeAreaView>;
}
