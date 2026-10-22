import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProgressRing } from "../../components/dashboard/ProgressRing";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { AppButton } from "../../components/ui/AppButton";
import { colors } from "../../constants/colors";

type Filter = "All" | "To do" | "Done";
const groupOptions = ["Personal", "Health", "Learning", "Fitness", "Wellness"];
const groupColors: Record<string, string> = { Personal: "#A78BFA", Health: "#22D3EE", Learning: "#818CF8", Fitness: "#FBBF24", Wellness: "#F472B6" };
const groupIcons: Record<string, string> = { Personal: "◇", Health: "♡", Learning: "⌘", Fitness: "↗", Wellness: "☾" };

function HabitRow({ title, detail, streak, completed, onToggle }: { title: string; detail: string; streak: number; completed: boolean; onToggle: () => void }) {
  const tone = groupColors[detail] ?? colors.accent;
  const icon = groupIcons[detail] ?? "✦";
  return <View style={{ width: "100%", minHeight: 68, flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, borderWidth: 1, borderColor: completed ? "#3C3158" : colors.border, backgroundColor: colors.surface, paddingHorizontal: 12 }}>
    <View style={{ width: 40, height: 40, borderRadius: 13, alignItems: "center", justifyContent: "center", backgroundColor: `${tone}18` }}><Text style={{ color: tone, fontSize: 18, fontWeight: "700" }}>{icon}</Text></View>
    <View style={{ flex: 1, minWidth: 0, gap: 3 }}><Text numberOfLines={1} style={{ color: colors.text, fontSize: 13, fontWeight: "700", textDecorationLine: completed ? "line-through" : "none" }}>{title}</Text><Text numberOfLines={1} style={{ color: colors.muted, fontSize: 10 }}>{detail}{streak > 0 ? `  ·  ${streak} day streak` : ""}</Text></View>
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: completed }} accessibilityLabel={`${completed ? "Mark incomplete" : "Complete"}: ${title}`} onPress={onToggle} hitSlop={6} style={{ width: 40, height: 44, alignItems: "center", justifyContent: "center" }}><View style={{ width: 27, height: 27, borderRadius: 14, borderWidth: 1.5, borderColor: completed ? colors.primary : "#65647A", backgroundColor: completed ? colors.primary : "transparent", alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 14, fontWeight: "900" }}>{completed ? "✓" : ""}</Text></View></Pressable>
  </View>;
}

function HabitComposer({ visible, onClose, onCreate }: { visible: boolean; onClose: () => void; onCreate: (title: string, detail: string) => void }) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState("");
  const [group, setGroup] = useState(groupOptions[0]);
  const [error, setError] = useState("");
  const close = () => { setTitle(""); setGroup(groupOptions[0]); setError(""); onClose(); };
  const create = () => { if (!title.trim()) { setError("Add a name for your habit."); return; } onCreate(title.trim(), group); close(); };
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={close} statusBarTranslucent>
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(5,5,10,0.72)" }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close new habit form" onPress={close} style={{ position: "absolute", inset: 0 }} />
      <View style={{ maxHeight: "86%", borderTopLeftRadius: 26, borderTopRightRadius: 26, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 18) }}>
        <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"} contentContainerStyle={{ gap: 16, paddingBottom: 4 }}>
          <View style={{ width: 40, height: 4, borderRadius: 4, backgroundColor: colors.border, alignSelf: "center", marginBottom: 3 }} />
          <View><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 22, fontWeight: "800" }}>Create a habit</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Start small. You can check in each day.</Text></View>
          <View style={{ gap: 7 }}><Text style={{ color: colors.text, fontSize: 12, fontWeight: "700" }}>Habit name</Text><TextInput value={title} onChangeText={(value) => { setTitle(value); setError(""); }} placeholder="e.g. Take a short walk" placeholderTextColor={colors.muted} maxLength={60} returnKeyType="done" onSubmitEditing={create} style={{ minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 14, backgroundColor: colors.surface, color: colors.text, paddingHorizontal: 13, fontSize: 14 }} /></View>
          <View style={{ gap: 8 }}><Text style={{ color: colors.text, fontSize: 12, fontWeight: "700" }}>Category</Text><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7 }}>{groupOptions.map((item) => { const selected = item === group; return <Pressable key={item} accessibilityRole="radio" accessibilityState={{ selected }} onPress={() => setGroup(item)} style={{ minHeight: 38, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? "#241A3E" : colors.surface, justifyContent: "center" }}><Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 11, fontWeight: "700" }}>{item}</Text></Pressable>; })}</View></View>
          {error ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 12 }}>{error}</Text> : null}
          <AppButton label="Create Habit" fullWidth onPress={create} />
          <AppButton label="Cancel" variant="secondary" fullWidth onPress={close} />
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  </Modal>;
}

export default function HabitsScreen() {
  const insets = useSafeAreaInsets();
  const { habits, toggleHabit, addHabit } = useProductivity();
  const [filter, setFilter] = useState<Filter>("All");
  const [composerOpen, setComposerOpen] = useState(false);
  const completed = habits.filter((habit) => habit.completedToday).length;
  const bestStreak = Math.max(0, ...habits.map((habit) => habit.streak));
  const filteredHabits = habits.filter((habit) => filter === "All" || (filter === "Done" ? habit.completedToday : !habit.completedToday));
  const todayLabel = new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });

  return <View style={{ flex: 1, backgroundColor: colors.background }}>
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 24, paddingHorizontal: 17, gap: 17 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 23, fontWeight: "800", letterSpacing: -0.3 }}>Your Habits</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Small steps. Big progress.</Text></View><View accessibilityLabel={`Today, ${todayLabel}`} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: "#241A3E", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 20 }}>▦</Text></View></View>

      <View style={{ borderRadius: 19, borderWidth: 1, borderColor: "#302747", backgroundColor: "#171629", padding: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View style={{ flex: 1, paddingRight: 8 }}><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "700" }}>TODAY’S PROGRESS</Text><Text style={{ color: colors.text, fontSize: 20, fontWeight: "800", marginTop: 6 }}>{completed} <Text style={{ color: colors.muted, fontSize: 14, fontWeight: "500" }}>of {habits.length}</Text></Text><Text style={{ color: colors.muted, fontSize: 10, marginTop: 3 }}>{completed === habits.length && habits.length > 0 ? "All done for today. Great work!" : "Keep your momentum going."}</Text></View><ProgressRing value={completed} total={habits.length} size={58} strokeWidth={5} label="" color={colors.accent} /></View>
        <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: habits.length, now: completed }} accessibilityLabel={`${completed} of ${habits.length} habits completed`} style={{ height: 5, borderRadius: 4, backgroundColor: "#343247", marginTop: 12, overflow: "hidden" }}><View style={{ width: `${habits.length ? completed / habits.length * 100 : 0}%`, height: "100%", borderRadius: 4, backgroundColor: colors.accent }} /></View>
      </View>

      <View style={{ flexDirection: "row", gap: 9 }}>
        <View style={{ flex: 1, minHeight: 73, borderRadius: 16, padding: 12, backgroundColor: "#211B3A", justifyContent: "center" }}><Text style={{ color: "#F59E0B", fontSize: 16 }}>♨</Text><Text style={{ color: colors.text, fontSize: 17, fontWeight: "800", marginTop: 2 }}>{bestStreak} days</Text><Text style={{ color: colors.muted, fontSize: 9, marginTop: 3 }}>Best habit streak</Text></View>
        <View style={{ flex: 1, minHeight: 73, borderRadius: 16, padding: 12, backgroundColor: "#172531", justifyContent: "center" }}><Text style={{ color: "#22D3EE", fontSize: 16 }}>✓</Text><Text style={{ color: colors.text, fontSize: 17, fontWeight: "800", marginTop: 2 }}>{completed}/{habits.length}</Text><Text style={{ color: colors.muted, fontSize: 9, marginTop: 3 }}>Checked in today</Text></View>
      </View>

      <View style={{ gap: 10 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View><Text style={{ color: colors.text, fontSize: 15, fontWeight: "800" }}>Daily habits</Text><Text style={{ color: colors.muted, fontSize: 10, marginTop: 3 }}>{todayLabel}</Text></View><View style={{ flexDirection: "row", gap: 5 }}>{(["All", "To do", "Done"] as const).map((item) => <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected: filter === item }} onPress={() => setFilter(item)} style={{ minHeight: 32, paddingHorizontal: 9, borderRadius: 10, justifyContent: "center", backgroundColor: filter === item ? "#241A3E" : "transparent" }}><Text style={{ color: filter === item ? colors.accent : colors.muted, fontSize: 10, fontWeight: "700" }}>{item}</Text></Pressable>)}</View></View>
        {filteredHabits.map((habit) => <HabitRow key={habit.id} title={habit.title} detail={habit.detail} streak={habit.streak} completed={habit.completedToday} onToggle={() => toggleHabit(habit.id)} />)}
        {filteredHabits.length === 0 ? <View style={{ alignItems: "center", borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 22, gap: 5 }}><Text style={{ color: colors.text, fontSize: 13, fontWeight: "700" }}>{filter === "Done" ? "No check-ins yet" : "You’re all caught up"}</Text><Text style={{ color: colors.muted, fontSize: 11, textAlign: "center" }}>{filter === "Done" ? "Check off a habit when you complete it." : "You’ve completed all your habits for today."}</Text></View> : null}
      </View>

      <View style={{ borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 13, flexDirection: "row", gap: 10 }}><Text style={{ color: colors.accent, fontSize: 16 }}>✦</Text><View style={{ flex: 1, gap: 3 }}><Text style={{ color: colors.text, fontSize: 11, fontWeight: "700" }}>A gentle reminder</Text><Text style={{ color: colors.muted, fontSize: 10, lineHeight: 15 }}>Consistency grows one day at a time. Missed a day? You can always begin again.</Text></View></View>
      <AppButton label="⊕  Create New Habit" fullWidth onPress={() => setComposerOpen(true)} style={{ minHeight: 50, borderRadius: 15 }} />
    </ScrollView>
    <HabitComposer visible={composerOpen} onClose={() => setComposerOpen(false)} onCreate={addHabit} />
  </View>;
}
