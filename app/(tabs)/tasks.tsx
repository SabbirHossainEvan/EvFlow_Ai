import { useMemo, useState } from "react";
import { Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import DateTimePicker, { type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity, type ProductivityTask } from "../../components/productivity/ProductivityContext";
import { TaskCard } from "../../components/tasks/TaskCard";
import type { Priority } from "../../components/tasks/PriorityBadge";
import { colors } from "../../constants/colors";

type Tab = "All" | "Today" | "Upcoming" | "Completed";
type TaskDraft = Omit<ProductivityTask, "id" | "completed">;
const categories = ["Personal", "Work", "Health", "Learning"];
const priorities: Priority[] = ["Low", "Medium", "High"];
const dayKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const dateLabel = (date: Date) => date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

function TaskForm({ visible, task, onClose, onSave }: { visible: boolean; task?: ProductivityTask; onClose: () => void; onSave: (draft: TaskDraft) => void }) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "Medium");
  const [date, setDate] = useState<Date | null>(task?.dueDate ? new Date(`${task.dueDate}T12:00:00`) : null);
  const [category, setCategory] = useState(task?.category ?? categories[0]);
  const [reminder, setReminder] = useState(task?.reminder ?? false);
  const [showDate, setShowDate] = useState(false);
  const [error, setError] = useState("");

  const close = () => { setShowDate(false); onClose(); };
  const save = () => {
    if (!title.trim()) { setError("Add a title for your task."); return; }
    onSave({ title: title.trim(), description: description.trim(), priority, dueDate: date ? dayKey(date) : undefined, dueLabel: date ? dateLabel(date) : "No due date", category, reminder });
    close();
  };
  const onDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === "android") setShowDate(false);
    if (event.type === "set" && selected) setDate(selected);
  };

  return <Modal visible={visible} transparent animationType="slide" onRequestClose={close} statusBarTranslucent>
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(5,5,10,0.72)" }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close task form" onPress={close} style={{ position: "absolute", inset: 0 }} />
      <View style={{ maxHeight: "94%", borderTopLeftRadius: 26, borderTopRightRadius: 26, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 18) }}>
        <View style={{ width: 40, height: 4, borderRadius: 4, backgroundColor: colors.border, alignSelf: "center", marginBottom: 18 }} />
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingBottom: 8 }}>
          <View><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 23, fontWeight: "800" }}>{task ? "Edit task" : "Add a task"}</Text><Text style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}>Plan the next step and keep moving.</Text></View>
          <View style={{ gap: 7 }}><Text style={labelStyle}>Title</Text><TextInput value={title} onChangeText={(v) => { setTitle(v); setError(""); }} placeholder="What needs to get done?" placeholderTextColor={colors.muted} returnKeyType="next" style={inputStyle} /></View>
          <View style={{ gap: 7 }}><Text style={labelStyle}>Description</Text><TextInput value={description} onChangeText={setDescription} placeholder="Add a few helpful details" placeholderTextColor={colors.muted} multiline textAlignVertical="top" style={[inputStyle, { minHeight: 78, paddingTop: 12 }]} /></View>
          <View style={{ gap: 8 }}><Text style={labelStyle}>Priority</Text><View style={{ flexDirection: "row", gap: 8 }}>{priorities.map((item) => <Chip key={item} label={item} selected={priority === item} onPress={() => setPriority(item)} />)}</View></View>
          <View style={{ gap: 8 }}><Text style={labelStyle}>Due date</Text><View style={{ flexDirection: "row", gap: 8 }}><Pressable onPress={() => setShowDate(true)} style={[inputStyle, { flex: 1, minHeight: 48, justifyContent: "center" }]}><Text style={{ color: date ? colors.text : colors.muted, fontSize: 14 }}>{date ? dateLabel(date) : "Choose a date"}</Text></Pressable>{date ? <Pressable accessibilityLabel="Clear due date" onPress={() => setDate(null)} style={{ width: 48, borderRadius: 14, borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.muted, fontSize: 18 }}>×</Text></Pressable> : null}</View>{showDate ? <DateTimePicker value={date ?? new Date()} mode="date" display={Platform.OS === "ios" ? "spinner" : "default"} onChange={onDateChange} minimumDate={new Date(new Date().setHours(0, 0, 0, 0))} /> : null}</View>
          <View style={{ gap: 8 }}><Text style={labelStyle}>Category</Text><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{categories.map((item) => <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />)}</View></View>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: 1, borderColor: colors.border, borderRadius: 15, backgroundColor: colors.surface, paddingHorizontal: 14, minHeight: 54 }}><View><Text style={labelStyle}>Reminder</Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 2 }}>Demo only</Text></View><Switch value={reminder} onValueChange={setReminder} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="white" /></View>
          {error ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 12 }}>{error}</Text> : null}
          <Pressable accessibilityRole="button" onPress={save} style={{ minHeight: 50, borderRadius: 15, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", marginTop: 2 }}><Text style={{ color: "white", fontSize: 14, fontWeight: "800" }}>{task ? "Save changes" : "Add Task"}</Text></Pressable>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  </Modal>;
}

const labelStyle = { color: colors.text, fontSize: 13, fontWeight: "700" as const };
const inputStyle = { minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 14, backgroundColor: colors.surface, color: colors.text, paddingHorizontal: 13, fontSize: 14 };
function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) { return <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }} style={{ minHeight: 40, minWidth: 72, paddingHorizontal: 13, borderRadius: 12, borderWidth: 1, borderColor: selected ? colors.primary : colors.border, backgroundColor: selected ? "#241A3E" : colors.surface, alignItems: "center", justifyContent: "center" }}><Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 12, fontWeight: "700" }}>{label}</Text></Pressable>; }

export default function TasksScreen() {
  const insets = useSafeAreaInsets();
  const { tasks, completedTasks, toggleTask, addTask, updateTask, deleteTask } = useProductivity();
  const [tab, setTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "Any">("Any");
  const [dateFilter, setDateFilter] = useState<"Any date" | "Today" | "Upcoming">("Any date");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ProductivityTask | undefined>();
  const [filterOpen, setFilterOpen] = useState(false);
  const today = dayKey(new Date());
  const visible = useMemo(() => tasks.filter((task) => {
    if (tab === "Completed" ? !task.completed : task.completed) return false;
    if (tab === "Today" && task.dueDate !== today) return false;
    if (tab === "Upcoming" && (!task.dueDate || task.dueDate <= today)) return false;
    if (priorityFilter !== "Any" && task.priority !== priorityFilter) return false;
    if (dateFilter === "Today" && task.dueDate !== today) return false;
    if (dateFilter === "Upcoming" && (!task.dueDate || task.dueDate <= today)) return false;
    const text = `${task.title} ${task.description ?? ""} ${task.category ?? ""}`.toLowerCase();
    return text.includes(query.trim().toLowerCase());
  }), [tasks, tab, today, priorityFilter, dateFilter, query]);

  const openCreate = () => { setEditing(undefined); setFormOpen(true); };
  const openEdit = (task: ProductivityTask) => { setEditing(task); setFormOpen(true); };
  const saveTask = (draft: TaskDraft) => { if (editing) updateTask(editing.id, draft); else addTask(draft); };
  const confirmDelete = (task: ProductivityTask) => Alert.alert("Delete task?", `“${task.title}” will be removed.`, [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: () => deleteTask(task.id) }]);

  return <View style={{ flex:  1, backgroundColor: colors.background }}>
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: 30, paddingHorizontal: 20, gap: 18 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", letterSpacing: 0.8 }}>YOUR DAY, IN FOCUS</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 3 }}>Tasks</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Add task" onPress={openCreate} style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 26, lineHeight: 29 }}>+</Text></Pressable></View>
      <View style={{ borderRadius: 19, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><View><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 0.8 }}>TASK PROGRESS</Text><Text style={{ color: colors.text, fontSize: 19, fontWeight: "800", marginTop: 5 }}>{completedTasks}<Text style={{ color: colors.muted, fontSize: 13, fontWeight: "500" }}> / {tasks.length} completed</Text></Text></View><Text style={{ color: colors.accent, fontSize: 22, fontWeight: "800" }}>{Math.round(completedTasks / Math.max(tasks.length, 1) * 100)}%</Text></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>{(["All", "Today", "Upcoming", "Completed"] as const).map((item) => <Chip key={item} label={`${item}${item === "All" ? ` · ${tasks.length}` : item === "Completed" ? ` · ${completedTasks}` : ""}`} selected={tab === item} onPress={() => setTab(item)} />)}</ScrollView>
      <View style={{ flexDirection: "row", gap: 9 }}><View style={{ flex: 1, minHeight: 46, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.border, borderRadius: 14, backgroundColor: colors.surface, paddingHorizontal: 12, gap: 8 }}><Text style={{ color: colors.muted, fontSize: 17 }}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search tasks" placeholderTextColor={colors.muted} returnKeyType="search" style={{ flex: 1, color: colors.text, fontSize: 13, paddingVertical: 8 }} />{query ? <Pressable onPress={() => setQuery("")}><Text style={{ color: colors.muted }}>×</Text></Pressable> : null}</View><Pressable accessibilityRole="button" accessibilityState={{ expanded: filterOpen }} onPress={() => setFilterOpen((v) => !v)} style={{ width: 48, minHeight: 46, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: filterOpen ? "#241A3E" : colors.surface, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 17 }}>☷</Text></Pressable></View>
      {filterOpen ? <View style={{ gap: 9, padding: 13, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }}><Text style={labelStyle}>Priority</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}><Chip label="Any" selected={priorityFilter === "Any"} onPress={() => setPriorityFilter("Any")} />{priorities.map((p) => <Chip key={p} label={p} selected={priorityFilter === p} onPress={() => setPriorityFilter(p)} />)}</ScrollView><Text style={[labelStyle, { marginTop: 3 }]}>Due date</Text><View style={{ flexDirection: "row", gap: 7 }}>{(["Any date", "Today", "Upcoming"] as const).map((d) => <Chip key={d} label={d} selected={dateFilter === d} onPress={() => setDateFilter(d)} />)}</View></View> : null}
      <View style={{ gap: 10 }}>{visible.map((task) => <View key={task.id} style={{ gap: 6 }}><View style={{ flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 3 }}><Text numberOfLines={1} style={{ color: colors.accent, fontSize: 10, fontWeight: "700", flex: 1 }}>{task.category ?? "Personal"}</Text>{task.reminder ? <Text style={{ color: colors.muted, fontSize: 10 }}>Reminder on</Text> : null}<Pressable accessibilityRole="button" accessibilityLabel={`Edit ${task.title}`} onPress={() => openEdit(task)} hitSlop={8} style={{ minWidth: 40, minHeight: 36, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.muted, fontSize: 12, fontWeight: "700" }}>Edit</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel={`Delete ${task.title}`} onPress={() => confirmDelete(task)} hitSlop={8} style={{ minWidth: 52, minHeight: 36, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.danger, fontSize: 12, fontWeight: "700" }}>Delete</Text></Pressable></View><TaskCard title={task.title} description={task.description} priority={task.priority} dueLabel={task.dueLabel} completed={task.completed} onToggle={() => toggleTask(task.id)} onPress={() => openEdit(task)} /></View>)}
        {visible.length === 0 ? <View style={{ alignItems: "center", borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 26, gap: 8 }}><Text style={{ color: colors.accent, fontSize: 28 }}>{tab === "Completed" ? "✓" : "＋"}</Text><Text style={{ color: colors.text, fontSize: 15, fontWeight: "700" }}>{query || priorityFilter !== "Any" || dateFilter !== "Any date" ? "No matching tasks" : tab === "Completed" ? "Nothing completed yet" : "No tasks here yet"}</Text><Text style={{ color: colors.muted, fontSize: 12, textAlign: "center", lineHeight: 18 }}>{query ? "Try another search or adjust your filters." : "Add a task to give your day a clear next step."}</Text>{tab !== "Completed" ? <Pressable onPress={openCreate} style={{ minHeight: 42, paddingHorizontal: 16, borderRadius: 13, backgroundColor: "#241A3E", justifyContent: "center", marginTop: 4 }}><Text style={{ color: colors.accent, fontSize: 12, fontWeight: "800" }}>Add Task</Text></Pressable> : null}</View> : null}
      </View>
      <Pressable onPress={openCreate} style={{ minHeight: 48, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 13, fontWeight: "700" }}>+  Add a task</Text></Pressable>
    </ScrollView>
    <TaskForm key={`${formOpen}-${editing?.id ?? "new"}`} visible={formOpen} task={editing} onClose={() => setFormOpen(false)} onSave={saveTask} />
  </View>;
}
