import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CreateItemModal } from "../../components/productivity/CreateItemModal";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { TaskCard } from "../../components/tasks/TaskCard";
import { AppButton } from "../../components/ui/AppButton";
import { colors } from "../../constants/colors";

type Filter = "All" | "To do" | "Done";

export default function TasksScreen() {
  const insets = useSafeAreaInsets();
  const { tasks, completedTasks, toggleTask, addTask, addNote } = useProductivity();
  const [filter, setFilter] = useState<Filter>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const filteredTasks = useMemo(() => tasks.filter((task) => filter === "All" || (filter === "Done" ? task.completed : !task.completed)), [tasks, filter]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 28, paddingHorizontal: 20, gap: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View><Text style={{ color: colors.muted, fontSize: 12, fontWeight: "600" }}>YOUR DAY, IN FOCUS</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 4 }}>Tasks</Text></View>
          <Pressable accessibilityRole="button" onPress={() => setModalOpen(true)} style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 25, lineHeight: 28 }}>+</Text></Pressable>
        </View>

        <View style={{ borderRadius: 20, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 0.8 }}>TODAY’S PROGRESS</Text><Text style={{ color: colors.text, fontSize: 22, fontWeight: "800", marginTop: 7 }}>{completedTasks} <Text style={{ color: colors.muted, fontSize: 15, fontWeight: "500" }}>/ {tasks.length} completed</Text></Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Every small step moves you forward.</Text></View>
          <Text style={{ color: colors.accent, fontSize: 26, fontWeight: "800" }}>{Math.round((completedTasks / Math.max(tasks.length, 1)) * 100)}%</Text>
        </View>

        <View style={{ flexDirection: "row", gap: 8 }}>
          {(["All", "To do", "Done"] as const).map((item) => { const selected = item === filter; return <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected }} onPress={() => setFilter(item)} style={{ minHeight: 42, flex: 1, borderRadius: 13, borderWidth: 1, borderColor: selected ? "#6845B8" : colors.border, backgroundColor: selected ? "#241A3E" : colors.surface, alignItems: "center", justifyContent: "center" }}><Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 12, fontWeight: "700" }}>{item}</Text></Pressable>; })}
        </View>

        <View style={{ gap: 11 }}>
          {filteredTasks.map((task) => <TaskCard key={task.id} title={task.title} priority={task.priority} dueLabel={task.dueLabel} completed={task.completed} onToggle={() => toggleTask(task.id)} />)}
          {filteredTasks.length === 0 ? <View style={{ alignItems: "center", borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 24, gap: 8 }}><Text style={{ color: colors.accent, fontSize: 26 }}>✓</Text><Text style={{ color: colors.text, fontSize: 15, fontWeight: "700" }}>{filter === "Done" ? "Nothing completed yet" : "You’re all clear"}</Text><Text style={{ color: colors.muted, fontSize: 12, textAlign: "center" }}>Tasks you update will appear here.</Text></View> : null}
        </View>

        <AppButton label="Add a task" fullWidth onPress={() => setModalOpen(true)} variant="secondary" />
      </ScrollView>
      <CreateItemModal visible={modalOpen} mode="task" onClose={() => setModalOpen(false)} onCreateTask={addTask} onCreateNote={addNote} />
    </View>
  );
}
