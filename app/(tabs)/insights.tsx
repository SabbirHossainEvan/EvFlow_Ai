import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { BarChart, type barDataItem } from "react-native-gifted-charts";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

type Period = "Week" | "Month";
type Metric = "trend" | "tasks" | "rate" | "focus" | "habits";
type Bucket = { label: string; tasksDone: number; tasksTotal: number; focusMinutes: number; habitsDone: number; habitsTotal: number; score: number };
const metricLabels: Record<Metric, string> = { trend: "Productivity trend", tasks: "Tasks completed", rate: "Task completion rate", focus: "Focus hours", habits: "Habit consistency" };
const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const mondayStart = (date: Date) => { const start = dayStart(date); start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); return start; };
const shortDate = (date: Date) => date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
const distribute = (count: number, buckets: number, index: number) => Math.floor(count / buckets) + (index < count % buckets ? 1 : 0);

function getBuckets(period: Period, anchor: Date, taskCount: number, completedCount: number, focusMinutes: number, habitCount: number, checkedHabits: number): Bucket[] {
  let dates: Date[];
  if (period === "Week") {
    const start = mondayStart(anchor);
    dates = Array.from({ length: 7 }, (_, i) => { const date = new Date(start); date.setDate(start.getDate() + i); return date; });
  } else {
    const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
    const start = mondayStart(monthStart);
    const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
    const count = Math.ceil((dayStart(last).getTime() - start.getTime()) / 86400000) + 1;
    dates = Array.from({ length: Math.ceil(count / 7) }, (_, i) => { const date = new Date(start); date.setDate(start.getDate() + i * 7); return date; });
  }
  return dates.map((date, index) => {
    const tasksTotal = distribute(taskCount, dates.length, index);
    const tasksDone = distribute(completedCount, dates.length, index);
    const habitsTotal = distribute(habitCount, dates.length, index);
    const habitsDone = distribute(checkedHabits, dates.length, index);
    const taskRate = tasksTotal ? tasksDone / tasksTotal : null;
    const habitRate = habitsTotal ? habitsDone / habitsTotal : null;
    const rates = [taskRate, habitRate].filter((rate): rate is number => rate !== null);
    const score = rates.length ? Math.round(rates.reduce((sum, rate) => sum + rate, 0) / rates.length * 100) : 0;
    return { label: period === "Week" ? date.toLocaleDateString(undefined, { weekday: "short" }) : `W${index + 1}`, tasksDone, tasksTotal, focusMinutes: distribute(focusMinutes, dates.length, index), habitsDone, habitsTotal, score };
  });
}

function formatMetric(metric: Metric, bucket: Bucket) {
  if (metric === "tasks") return `${bucket.tasksDone} task${bucket.tasksDone === 1 ? "" : "s"}`;
  if (metric === "rate") return `${bucket.tasksTotal ? Math.round(bucket.tasksDone / bucket.tasksTotal * 100) : 0}%`;
  if (metric === "focus") { const hours = bucket.focusMinutes / 60; return `${hours.toFixed(hours % 1 ? 1 : 0)}h`; }
  if (metric === "habits") return `${bucket.habitsTotal ? Math.round(bucket.habitsDone / bucket.habitsTotal * 100) : 0}%`;
  return `${bucket.score}%`;
}

function MetricCard({ title, value, subtitle, selected, onPress }: { title: string; value: string; subtitle: string; selected: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={{ width: "48.5%", minHeight: 116, padding: 14, borderRadius: 18, borderWidth: 1, borderColor: selected ? "#7653C7" : colors.border, backgroundColor: selected ? "#211832" : colors.surface }}><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "600" }}>{title}</Text><Text style={{ color: colors.text, fontSize: 23, fontWeight: "800", marginTop: 10 }}>{value}</Text><Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 10, marginTop: 5 }}>{subtitle}</Text></Pressable>;
}

export default function InsightsScreen() {
  const insets = useSafeAreaInsets();
  const { tasks, completedTasks, focusMinutes, habits } = useProductivity();
  const [period, setPeriod] = useState<Period>("Week");
  const [anchor, setAnchor] = useState(() => new Date());
  const [metric, setMetric] = useState<Metric>("trend");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const checkedHabits = habits.filter((habit) => habit.completedToday).length;
  const completionRate = tasks.length ? Math.round(completedTasks / tasks.length * 100) : 0;
  const habitRate = habits.length ? Math.round(checkedHabits / habits.length * 100) : 0;
  const buckets = useMemo(() => getBuckets(period, anchor, tasks.length, completedTasks, focusMinutes, habits.length, checkedHabits), [period, anchor, tasks.length, completedTasks, focusMinutes, habits.length, checkedHabits]);
  const chartData: barDataItem[] = buckets.map((bucket, index) => {
    const value = metric === "tasks" ? bucket.tasksDone : metric === "rate" ? (bucket.tasksTotal ? bucket.tasksDone / bucket.tasksTotal * 100 : 0) : metric === "focus" ? bucket.focusMinutes / 60 : metric === "habits" ? (bucket.habitsTotal ? bucket.habitsDone / bucket.habitsTotal * 100 : 0) : bucket.score;
    return { value, label: bucket.label, frontColor: selectedIndex === index ? colors.primary : "#62439B", onPress: () => setSelectedIndex(index) };
  });
  const completedLabel = period === "Week"
    ? `${shortDate(mondayStart(anchor))} – ${shortDate(new Date(mondayStart(anchor).getFullYear(), mondayStart(anchor).getMonth(), mondayStart(anchor).getDate() + 6))}`
    : anchor.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const moveRange = (direction: -1 | 1) => {
    setAnchor((current) => { const next = new Date(current); if (period === "Week") next.setDate(next.getDate() + direction * 7); else { next.setDate(1); next.setMonth(next.getMonth() + direction); } return next; });
    setSelectedIndex(null);
  };
  const selectPeriod = (value: Period) => { setPeriod(value); setSelectedIndex(null); };
  const selectedBucket = selectedIndex === null ? undefined : buckets[selectedIndex];

  return <ScrollView style={{ flex: 1, backgroundColor: colors.background }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 30, paddingHorizontal: 20, gap: 18 }}>
    <View><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", letterSpacing: 0.8 }}>NOTICE YOUR MOMENTUM</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 4 }}>Your insights</Text><Text style={{ color: colors.muted, fontSize: 13, marginTop: 6 }}>A clear view of your tasks, focus, and habits.</Text></View>

    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 10 }}>
      <MetricCard title="Tasks completed" value={`${completedTasks}`} subtitle={`of ${tasks.length} tasks · tap to chart`} selected={metric === "tasks"} onPress={() => { setMetric("tasks"); setSelectedIndex(null); }} />
      <MetricCard title="Completion rate" value={`${completionRate}%`} subtitle="completed / all tasks · tap to chart" selected={metric === "rate"} onPress={() => { setMetric("rate"); setSelectedIndex(null); }} />
      <MetricCard title="Focus hours" value={`${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`} subtitle="recorded in demo state · tap to chart" selected={metric === "focus"} onPress={() => { setMetric("focus"); setSelectedIndex(null); }} />
      <MetricCard title="Habit consistency" value={`${habitRate}%`} subtitle={`${checkedHabits} of ${habits.length} habits today · tap to chart`} selected={metric === "habits"} onPress={() => { setMetric("habits"); setSelectedIndex(null); }} />
    </View>

    <View style={{ borderRadius: 21, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 13 }}><View style={{ flex: 1, paddingRight: 8 }}><Text style={{ color: colors.text, fontSize: 16, fontWeight: "800" }}>{metricLabels[metric]}</Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>{completedLabel}</Text></View><View style={{ flexDirection: "row", padding: 3, borderRadius: 12, backgroundColor: colors.background }}>{(["Week", "Month"] as const).map((item) => <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected: period === item }} onPress={() => selectPeriod(item)} style={{ minHeight: 34, minWidth: 52, borderRadius: 9, alignItems: "center", justifyContent: "center", backgroundColor: period === item ? "#30204F" : "transparent" }}><Text style={{ color: period === item ? colors.accent : colors.muted, fontSize: 11, fontWeight: "700" }}>{item}</Text></Pressable>)}</View></View>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}><Pressable accessibilityRole="button" accessibilityLabel="Previous date range" onPress={() => moveRange(-1)} hitSlop={8} style={{ minWidth: 40, minHeight: 35, justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 22 }}>‹</Text></Pressable><Text style={{ color: colors.muted, fontSize: 10 }}>Tap a bar for its value</Text><Pressable accessibilityRole="button" accessibilityLabel="Next date range" onPress={() => moveRange(1)} hitSlop={8} style={{ minWidth: 40, minHeight: 35, alignItems: "flex-end", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 22 }}>›</Text></Pressable></View>
      <View style={{ alignItems: "center", minHeight: 195, justifyContent: "center" }}><BarChart data={chartData} height={150} barWidth={period === "Week" ? 19 : 28} spacing={period === "Week" ? 20 : 26} initialSpacing={10} endSpacing={10} roundedTop isAnimated={false} yAxisThickness={0} xAxisThickness={1} xAxisColor={colors.border} yAxisTextStyle={{ color: colors.muted, fontSize: 9 }} xAxisLabelTextStyle={{ color: colors.muted, fontSize: 10 }} noOfSections={3} maxValue={metric === "tasks" ? Math.max(...buckets.map((b) => b.tasksDone), 1) : metric === "focus" ? Math.max(...buckets.map((b) => b.focusMinutes / 60), 0.5) : 100} hideRules={false} rulesColor="#292638" rulesType="dashed" disableScroll /></View>
      <View accessibilityLiveRegion="polite" style={{ minHeight: 34, marginTop: 8, borderRadius: 10, backgroundColor: "#211832", justifyContent: "center", paddingHorizontal: 11 }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>{selectedBucket ? `${selectedBucket.label} · ${formatMetric(metric, selectedBucket)}` : `${metricLabels[metric]} · ${metric === "trend" || metric === "habits" ? "score in %" : metric === "focus" ? "hours" : "tasks"}`}</Text></View>
      <Text style={{ color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 10 }}>Demo trend distribution uses your current mock task, habit, and focus totals. Summary metrics above show the live app state.</Text>
    </View>

    <View style={{ borderRadius: 20, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 17, gap: 8 }}><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 0.8 }}>YOUR TAKEAWAY</Text><Text style={{ color: colors.text, fontSize: 14, fontWeight: "700", lineHeight: 22 }}>{completedTasks ? `You’ve finished ${completedTasks} of ${tasks.length} tasks and checked in on ${checkedHabits} of ${habits.length} habits. Keep building from that real progress.` : "Complete a task or check in on a habit to see your progress update here."}</Text></View>
  </ScrollView>;
}
