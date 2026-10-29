import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProgressRing } from "../../components/dashboard/ProgressRing";
import { HabitCard } from "../../components/habits/HabitCard";
import { TaskCard } from "../../components/tasks/TaskCard";
import { AppButton } from "../../components/ui/AppButton";
import { CreateItemModal } from "../../components/productivity/CreateItemModal";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { useProfileSettings } from "../../components/profile/ProfileSettingsContext";
import { colors } from "../../constants/colors";

function SectionHeading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}><Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", letterSpacing: -0.2 }}>{title}</Text>{action && onAction ? <Pressable accessibilityRole="link" onPress={onAction} hitSlop={8} style={{ minHeight: 40, justifyContent: "center", paddingHorizontal: 4 }}><Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>{action}</Text></Pressable> : null}</View>;
}

function NotificationBell() {
  return <View style={{ width: 25, height: 25, alignItems: "center", justifyContent: "center" }}><View style={{ width: 15, height: 17, borderWidth: 1.7, borderColor: colors.text, borderRadius: 8, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }} /><View style={{ position: "absolute", bottom: 3, width: 20, height: 2, borderRadius: 2, backgroundColor: colors.text }} /><View style={{ position: "absolute", bottom: 1, width: 4, height: 3, borderRadius: 2, backgroundColor: colors.text }} /></View>;
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { tasks, habits, notes, completedTasks, focusMinutes, focusSecondsLeft, focusActive, toggleTask, toggleHabit, toggleFocus, addTask, addNote } = useProductivity();
  const { name } = useProfileSettings();
  const [createMode, setCreateMode] = useState<"task" | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const taskCount = tasks.length;
  const focusTime = `${String(Math.floor(focusSecondsLeft / 60)).padStart(2, "0")}:${String(focusSecondsLeft % 60).padStart(2, "0")}`;
  const dateLabel = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: 28, paddingHorizontal: 20, gap: 22 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "600" }}>{dateLabel}</Text>
            <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 24, fontWeight: "800", letterSpacing: -0.55, marginTop: 4 }}>Good morning, Alex</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => setNotificationsOpen(true)} style={{ width: 44, height: 44, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" }}><NotificationBell /><View style={{ position: "absolute", top: 9, right: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary }} /></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Open profile and settings" onPress={() => router.push("/profile")} style={{ width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "#6845B8", backgroundColor: "#281D43", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 14, fontWeight: "800" }}>{name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "A"}</Text></Pressable>
          </View>
        </View>

        <View style={{ borderRadius: 22, borderWidth: 1, borderColor: "#3C2B61", backgroundColor: "#171323", padding: 18 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
            <ProgressRing value={completedTasks} total={taskCount} size={112} strokeWidth={8} label="tasks done" color={colors.primary} />
            <View style={{ flex: 1, gap: 8 }}>
              <Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 1 }}>DAILY PROGRESS</Text>
              <Text style={{ color: colors.text, fontSize: 20, fontWeight: "800" }}>{completedTasks === taskCount && taskCount > 0 ? "All done!" : "You’re on your way"}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>{completedTasks} of {taskCount} tasks completed today. Keep your momentum going.</Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: "#352B49", marginVertical: 16 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View><Text style={{ color: colors.text, fontSize: 15, fontWeight: "800" }}>{taskCount - completedTasks}</Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>left to do</Text></View>
            <View style={{ alignItems: "flex-end" }}><Text style={{ color: colors.success, fontSize: 15, fontWeight: "800" }}>{Math.round((completedTasks / Math.max(taskCount, 1)) * 100)}%</Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>daily goal</Text></View>
          </View>
        </View>

        <View>
          <SectionHeading title="Today’s tasks" action="View all" onAction={() => router.push("/(tabs)/tasks")} />
          <View style={{ gap: 10 }}>
            {tasks.slice(0, 3).map((task) => <TaskCard key={task.id} title={task.title} priority={task.priority} dueLabel={task.dueLabel} completed={task.completed} onToggle={() => toggleTask(task.id)} />)}
            {tasks.length === 0 ? <Text style={{ color: colors.muted, fontSize: 13 }}>Your day is clear. Add a task when you’re ready.</Text> : null}
          </View>
        </View>

        <View style={{ borderRadius: 20, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}><View style={{ width: 30, height: 30, borderRadius: 10, backgroundColor: "#30204F", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 16 }}>✦</Text></View><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 0.8 }}>AI DAILY INSIGHT</Text><Text style={{ color: colors.muted, fontSize: 10, marginLeft: "auto" }}>JUST FOR YOU</Text></View>
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: "700", lineHeight: 22, marginTop: 13 }}>{completedTasks > 1 ? "You’re building great momentum. Protect a little focus time for your highest-priority work." : "Try starting with one high-priority task. A small win can make the rest of your day feel easier."}</Text>
          <Pressable accessibilityRole="link" onPress={() => router.push("/(tabs)/assistant")} style={{ flexDirection: "row", alignItems: "center", gap: 6, minHeight: 42, alignSelf: "flex-start", marginTop: 4 }}><Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>Plan with AI</Text><Text style={{ color: colors.accent, fontSize: 14 }}>→</Text></Pressable>
        </View>

        <View>
          <SectionHeading title="Quick actions" />
          <View style={{ flexDirection: "row", gap: 9 }}>
            {([
              { label: "Add Task", icon: "+", onPress: () => setCreateMode("task"), accent: true },
              { label: "Notes", icon: "▤", onPress: () => router.push("/notes" as import("expo-router").Href), accent: false },
              { label: "Ask AI", icon: "✦", onPress: () => router.push("/(tabs)/assistant"), accent: false },
            ] as const).map((action) => <Pressable key={action.label} accessibilityRole="button" onPress={action.onPress} style={{ flex: 1, minHeight: 76, alignItems: "center", justifyContent: "center", gap: 5, borderRadius: 17, borderWidth: 1, borderColor: action.accent ? "#5A3CA0" : colors.border, backgroundColor: action.accent ? "#21183A" : colors.surface }}><Text style={{ color: colors.accent, fontSize: 20, fontWeight: "600" }}>{action.icon}</Text><Text numberOfLines={1} style={{ color: colors.text, fontSize: 10, fontWeight: "700" }}>{action.label}</Text></Pressable>)}
          </View>
          {notes.length > 0 ? <Text style={{ color: colors.muted, fontSize: 11, marginTop: 9 }}>{notes.length} note{notes.length === 1 ? "" : "s"} saved for later</Text> : null}
        </View>

        <View style={{ borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 17 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", letterSpacing: 0.8 }}>FOCUS TIME</Text><Text style={{ color: colors.text, fontSize: 24, fontWeight: "800", marginTop: 5 }}>{Math.floor(focusMinutes / 60)}h {focusMinutes % 60}m</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>focused today</Text></View>
            <View style={{ width: 64, height: 64, borderRadius: 32, borderWidth: 5, borderColor: focusActive ? colors.accent : "#3B2B5B", alignItems: "center", justifyContent: "center", backgroundColor: "#211832" }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800" }}>{focusActive ? focusTime : "25:00"}</Text></View>
          </View>
          <AppButton label={focusActive ? "Pause focus" : "Start a focus session"} variant="secondary" fullWidth onPress={toggleFocus} style={{ marginTop: 14, minHeight: 44, backgroundColor: focusActive ? "#30204F" : colors.elevated }} />
        </View>

        <View>
          <SectionHeading title="Habits & streaks" action="All habits" onAction={() => router.push("/(tabs)/habits")} />
          <View style={{ gap: 10 }}>
            {habits.slice(0, 2).map((habit) => <HabitCard key={habit.id} name={habit.title} description={habit.detail} streak={habit.streak} completedToday={habit.completedToday} onToggle={() => toggleHabit(habit.id)} />)}
          </View>
        </View>
      </ScrollView>

      <CreateItemModal visible={createMode !== null} mode={createMode ?? "task"} onClose={() => setCreateMode(null)} onCreateTask={addTask} onCreateNote={addNote} />
      <Modal visible={notificationsOpen} transparent animationType="fade" onRequestClose={() => setNotificationsOpen(false)}>
        <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "rgba(5,5,10,0.72)" }}>
          <View style={{ borderRadius: 22, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 20, gap: 13 }}>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: "800" }}>Notifications</Text>
            <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 20 }}>You’re all caught up. We’ll let you know when there’s something new.</Text>
            <AppButton label="Done" fullWidth onPress={() => setNotificationsOpen(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
