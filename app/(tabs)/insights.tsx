import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatCard } from "../../components/dashboard/StatCard";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
const weeklyBaseline = [42, 64, 53, 78, 58, 88];

export default function InsightsScreen() {
  const insets = useSafeAreaInsets();
  const { tasks, completedTasks, focusMinutes, habits, notes } = useProductivity();
  const todayPercent = Math.round((completedTasks / Math.max(tasks.length, 1)) * 100);
  const weeklyValues = [...weeklyBaseline, todayPercent];
  const bestStreak = Math.max(0, ...habits.map((habit) => habit.streak));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 30, paddingHorizontal: 20, gap: 20 }}>
      <View><Text style={{ color: colors.muted, fontSize: 12, fontWeight: "600" }}>NOTICE YOUR MOMENTUM</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 4 }}>Your insights</Text><Text style={{ color: colors.muted, fontSize: 13, marginTop: 6 }}>A little perspective on how your week is going.</Text></View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        <StatCard label="Tasks completed" value={completedTasks} caption={`of ${tasks.length} planned today`} trend={todayPercent ? `${todayPercent}%` : undefined} />
        <StatCard label="Focus time" value={`${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`} caption="focused today" />
        <StatCard label="Best habit streak" value={`${bestStreak} days`} caption={`${habits.filter((habit) => habit.completedToday).length} habits checked in`} />
        <StatCard label="Notes captured" value={notes.length} caption="ideas saved locally" />
      </View>

      <View style={{ borderRadius: 21, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 18 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}><View><Text style={{ color: colors.text, fontSize: 17, fontWeight: "800" }}>Weekly rhythm</Text><Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>Demo activity · today updates live</Text></View><View style={{ borderRadius: 99, backgroundColor: "#241A3E", paddingHorizontal: 10, paddingVertical: 6 }}><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "700" }}>THIS WEEK</Text></View></View>
        <View style={{ height: 158, flexDirection: "row", alignItems: "stretch", justifyContent: "space-between", gap: 10, borderBottomWidth: 1, borderBottomColor: colors.border, paddingBottom: 7 }}>
          {weeklyValues.map((value, index) => <View key={`${dayLabels[index]}-${index}`} style={{ flex: 1, alignItems: "center" }}><View style={{ flex: 1, width: "100%", justifyContent: "flex-end", alignItems: "center" }}><View style={{ width: "100%", maxWidth: 29, height: `${Math.max(value, 8)}%`, minHeight: 8, borderTopLeftRadius: 9, borderTopRightRadius: 9, backgroundColor: index === 6 ? colors.primary : "#47356A" }} /></View><Text style={{ color: index === 6 ? colors.accent : colors.muted, fontSize: 10, fontWeight: index === 6 ? "800" : "500", marginTop: 7 }}>{dayLabels[index]}</Text></View>)}
        </View>
        <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 28 }}>Your most productive day is the one where you make steady progress at your own pace.</Text>
      </View>

      <View style={{ borderRadius: 20, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 17, gap: 8 }}>
        <Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 0.8 }}>YOUR TAKEAWAY</Text>
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: "700", lineHeight: 22 }}>{completedTasks > 0 ? `You’ve finished ${completedTasks} task${completedTasks === 1 ? "" : "s"} today. Take a short reset before your next focus block.` : "Choose one meaningful task to begin building today’s momentum."}</Text>
      </View>
    </ScrollView>
  );
}
