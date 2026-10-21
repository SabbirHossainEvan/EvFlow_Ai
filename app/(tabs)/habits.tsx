import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HabitCard } from "../../components/habits/HabitCard";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

export default function HabitsScreen() {
  const insets = useSafeAreaInsets();
  const { habits, toggleHabit } = useProductivity();
  const completed = habits.filter((habit) => habit.completedToday).length;
  const longestStreak = Math.max(0, ...habits.map((habit) => habit.streak));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 30, paddingHorizontal: 20, gap: 20 }}>
      <View><Text style={{ color: colors.muted, fontSize: 12, fontWeight: "600" }}>SMALL STEPS, BIG CHANGE</Text><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 4 }}>Your habits</Text><Text style={{ color: colors.muted, fontSize: 13, marginTop: 6 }}>Show up for the routines that support you.</Text></View>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1, borderRadius: 19, borderWidth: 1, borderColor: "#3B2A5C", backgroundColor: "#171323", padding: 16 }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>TODAY</Text><Text style={{ color: colors.text, fontSize: 24, fontWeight: "800", marginTop: 7 }}>{completed}<Text style={{ color: colors.muted, fontSize: 14, fontWeight: "500" }}> / {habits.length}</Text></Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>habits complete</Text></View>
        <View style={{ flex: 1, borderRadius: 19, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 16 }}><Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700" }}>LONGEST STREAK</Text><Text style={{ color: colors.text, fontSize: 24, fontWeight: "800", marginTop: 7 }}>{longestStreak}<Text style={{ color: colors.muted, fontSize: 14, fontWeight: "500" }}> days</Text></Text><Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>keep it growing</Text></View>
      </View>

      <View style={{ gap: 11 }}>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", marginBottom: 1 }}>Your routine</Text>
        {habits.map((habit) => <HabitCard key={habit.id} name={habit.title} description={habit.detail} streak={habit.streak} completedToday={habit.completedToday} onToggle={() => toggleHabit(habit.id)} />)}
      </View>

      <View style={{ borderRadius: 19, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 16, gap: 7 }}>
        <Text style={{ color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 0.8 }}>A GENTLE REMINDER</Text>
        <Text style={{ color: colors.text, fontSize: 14, fontWeight: "700", lineHeight: 21 }}>Consistency is built one day at a time. If you miss a day, just begin again.</Text>
      </View>
    </ScrollView>
  );
}
