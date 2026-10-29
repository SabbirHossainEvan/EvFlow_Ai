import { useEffect, useMemo, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Switch, Text, TextInput, View, useColorScheme } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity } from "../components/productivity/ProductivityContext";
import { useProfileSettings } from "../components/profile/ProfileSettingsContext";
import { colors } from "../constants/colors";
import { clearMockSession, getMockSession, isValidEmail } from "../services/mockAuth";

type ModalName = "edit" | "appearance" | "reminder" | "about" | null;

type Palette = { background: string; surface: string; elevated: string; border: string; text: string; muted: string };
const darkPalette: Palette = { background: colors.background, surface: colors.surface, elevated: colors.elevated, border: colors.border, text: colors.text, muted: colors.muted };
const lightPalette: Palette = { background: "#F5F3FA", surface: "#FFFFFF", elevated: "#EEEAF6", border: "#DDD7E8", text: "#211A30", muted: "#756D83" };

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "A";
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "800", letterSpacing: 1.1, marginBottom: 10, marginLeft: 3 }}>{children.toUpperCase()}</Text>;
}

function SettingRow({ icon, title, subtitle, trailing, onPress, last = false, textColor = colors.text }: { icon: string; title: string; subtitle?: string; trailing?: React.ReactNode; onPress?: () => void; last?: boolean; textColor?: string }) {
  return <Pressable disabled={!onPress} accessibilityRole={onPress ? "button" : undefined} onPress={onPress} style={{ minHeight: 66, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
    <View style={{ width: 36, height: 36, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: colors.elevated }}><Text style={{ color: colors.accent, fontSize: 16, fontWeight: "700" }}>{icon}</Text></View>
    <View style={{ flex: 1, gap: 3 }}><Text style={{ color: textColor, fontSize: 13, fontWeight: "700" }}>{title}</Text>{subtitle ? <Text style={{ color: colors.muted, fontSize: 11 }}>{subtitle}</Text> : null}</View>
    {trailing ?? (onPress ? <Text style={{ color: colors.muted, fontSize: 20 }}>›</Text> : null)}
  </Pressable>;
}

function OptionModal({ visible, title, description, options, selected, onSelect, onClose, palette }: { visible: boolean; title: string; description: string; options: string[]; selected: string; onSelect: (option: string) => void; onClose: () => void; palette: Palette }) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <Pressable onPress={onClose} style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(4,4,10,0.68)" }}>
      <Pressable onPress={(event) => event.stopPropagation()} style={{ padding: 22, paddingBottom: 34, borderTopLeftRadius: 26, borderTopRightRadius: 26, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface }}>
        <View style={{ width: 38, height: 4, borderRadius: 2, alignSelf: "center", backgroundColor: palette.border, marginBottom: 20 }} />
        <Text style={{ color: palette.text, fontSize: 20, fontWeight: "800" }}>{title}</Text>
        <Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 14 }}>{description}</Text>
        {options.map((option, index) => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: selected === option }} onPress={() => { onSelect(option); onClose(); }} style={{ minHeight: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: index === options.length - 1 ? 0 : 1, borderBottomColor: palette.border }}>
          <Text style={{ color: selected === option ? colors.accent : palette.text, fontSize: 14, fontWeight: selected === option ? "700" : "500" }}>{option}</Text>
          <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: selected === option ? colors.primary : palette.border, alignItems: "center", justifyContent: "center" }}>{selected === option ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary }} /> : null}</View>
        </Pressable>)}
      </Pressable>
    </Pressable>
  </Modal>;
}

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const deviceScheme = useColorScheme();
  const { tasks, habits, completedTasks, focusMinutes } = useProductivity();
  const { name, email, appearance, notificationsEnabled, reminderTime, setProfile, setAppearance, setNotificationsEnabled, setReminderTime } = useProfileSettings();
  const isLight = appearance === "Light" || (appearance === "System" && deviceScheme === "light");
  const palette = isLight ? lightPalette : darkPalette;
  const [activeModal, setActiveModal] = useState<ModalName>(null);
  const [draftName, setDraftName] = useState(name);
  const [draftEmail, setDraftEmail] = useState(email);
  const [formError, setFormError] = useState("");
  const taskTotal = tasks.length;
  const completionRate = taskTotal ? Math.round((completedTasks / taskTotal) * 100) : 0;
  const bestStreak = useMemo(() => Math.max(0, ...habits.map((habit) => habit.streak)), [habits]);

  useEffect(() => {
    const session = getMockSession();
    if (session && email === "alex.morgan@example.com") setProfile(name, session.user.email);
  }, [email, name, setProfile]);

  function openEdit() {
    setDraftName(name);
    setDraftEmail(email);
    setFormError("");
    setActiveModal("edit");
  }

  function saveProfile() {
    if (!draftName.trim()) { setFormError("Please add your name."); return; }
    if (!isValidEmail(draftEmail)) { setFormError("Enter a valid email address."); return; }
    setProfile(draftName.trim(), draftEmail.trim().toLowerCase());
    setActiveModal(null);
  }

  function confirmSignOut() {
    Alert.alert("Sign out?", "You can sign back in any time.", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => { clearMockSession(); router.replace("/(auth)/sign-in"); } },
    ]);
  }

  const groupStyle = { borderWidth: 1, borderColor: palette.border, borderRadius: 19, backgroundColor: palette.surface, overflow: "hidden" as const };

  return <View style={{ flex:  1, backgroundColor: palette.background }}>
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: Math.max(insets.bottom, 24) + 20, paddingHorizontal: 20 }}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={{ width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface }}><Text style={{ color: palette.text, fontSize: 22 }}>‹</Text></Pressable>
        <View style={{ flex: 1, alignItems: "center", marginRight: 42 }}><Text accessibilityRole="header" style={{ color: palette.text, fontSize: 17, fontWeight: "800" }}>Profile & settings</Text><Text style={{ color: palette.muted, fontSize: 10, marginTop: 2 }}>Make EvFlow yours</Text></View>
      </View>

      <View style={{ borderRadius: 23, borderWidth: 1, borderColor: "#493574", backgroundColor: isLight ? "#F0EAFE" : "#191426", padding: 18, marginBottom: 22 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View style={{ width: 60, height: 60, borderRadius: 21, borderWidth: 1, borderColor: "#7959C3", backgroundColor: isLight ? "#DDD0FF" : "#30204F", alignItems: "center", justifyContent: "center" }}><Text style={{ color: colors.accent, fontSize: 20, fontWeight: "800" }}>{initials(name)}</Text></View>
          <View style={{ flex: 1, gap: 4 }}><Text numberOfLines={1} style={{ color: palette.text, fontSize: 17, fontWeight: "800" }}>{name}</Text><Text numberOfLines={1} style={{ color: palette.muted, fontSize: 11 }}>{email}</Text></View>
          <Pressable accessibilityRole="button" onPress={openEdit} style={{ minHeight: 36, paddingHorizontal: 12, borderRadius: 12, justifyContent: "center", backgroundColor: isLight ? "#E4DAFA" : "#30204F" }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>Edit</Text></Pressable>
        </View>
        <View style={{ height: 1, backgroundColor: isLight ? "#DDD3F1" : "#352B49", marginVertical: 16 }} />
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View><Text style={{ color: palette.muted, fontSize: 10, fontWeight: "700", letterSpacing: 0.7 }}>YOUR PLAN</Text><Text style={{ color: palette.text, fontSize: 14, fontWeight: "800", marginTop: 4 }}>Free plan</Text></View>
          <Pressable accessibilityRole="button" onPress={() => Alert.alert("Plans coming soon", "Plan upgrades will be available here soon.")} style={{ minHeight: 36, paddingHorizontal: 13, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary }}><Text style={{ color: "#FFFFFF", fontSize: 11, fontWeight: "800" }}>Explore plans</Text></Pressable>
        </View>
      </View>

      <SectionTitle>Productivity summary</SectionTitle>
      <View style={{ flexDirection: "row", gap: 9, marginBottom: 22 }}>
        {[
          { value: `${completedTasks}/${taskTotal}`, label: "Tasks done", detail: `${completionRate}% today`, icon: "✓" },
          { value: `${Math.floor(focusMinutes / 60)}h ${focusMinutes % 60}m`, label: "Focus time", detail: "total today", icon: "◷" },
          { value: `${bestStreak} days`, label: "Best streak", detail: "across habits", icon: "✦" },
        ].map((metric) => <View key={metric.label} style={{ flex: 1, minHeight: 108, padding: 12, borderRadius: 17, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface }}><Text style={{ color: colors.accent, fontSize: 13 }}>{metric.icon}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{ color: palette.text, fontSize: 15, fontWeight: "800", marginTop: 9 }}>{metric.value}</Text><Text numberOfLines={1} style={{ color: palette.muted, fontSize: 10, fontWeight: "700", marginTop: 3 }}>{metric.label}</Text><Text numberOfLines={1} style={{ color: palette.muted, fontSize: 9, marginTop: 2 }}>{metric.detail}</Text></View>)}
      </View>

      <SectionTitle>Preferences</SectionTitle>
      <View style={{ ...groupStyle, marginBottom: 20 }}>
        <SettingRow icon="◐" title="Appearance" subtitle="Choose how EvFlow looks" trailing={<Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700" }}>{appearance}  ›</Text>} onPress={() => setActiveModal("appearance")} />
        <SettingRow icon="♧" title="Notifications" subtitle={notificationsEnabled ? "Stay updated on your progress" : "Notifications are paused"} trailing={<Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} trackColor={{ false: palette.border, true: colors.primary }} thumbColor="#FFFFFF" accessibilityLabel="Enable notifications" />} />
        <SettingRow icon="◷" title="Daily reminder" subtitle={notificationsEnabled ? `A gentle nudge at ${reminderTime}` : "Turn on notifications to set a reminder"} trailing={<Text style={{ color: notificationsEnabled ? colors.accent : palette.muted, fontSize: 11, fontWeight: "700" }}>{reminderTime}  ›</Text>} onPress={() => notificationsEnabled && setActiveModal("reminder")} last />
      </View>

      <SectionTitle>About</SectionTitle>
      <View style={{ ...groupStyle, marginBottom: 18 }}>
        <SettingRow icon="i" title="About EvFlow" subtitle="Our mission and what’s new" onPress={() => setActiveModal("about")} />
        <SettingRow icon="#" title="App version" subtitle="You’re up to date" trailing={<Text style={{ color: palette.muted, fontSize: 11 }}>1.0.0</Text>} last />
      </View>

      <Pressable accessibilityRole="button" onPress={confirmSignOut} style={{ minHeight: 54, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9, borderRadius: 17, borderWidth: 1, borderColor: isLight ? "#F2C9D1" : "#56303B", backgroundColor: isLight ? "#FFF6F7" : "#21151B" }}><Text style={{ color: colors.danger, fontSize: 15 }}>↗</Text><Text style={{ color: colors.danger, fontSize: 13, fontWeight: "800" }}>Sign out</Text></Pressable>
      <Text style={{ color: palette.muted, fontSize: 10, textAlign: "center", marginTop: 17 }}>Made for a little more flow in every day.</Text>
    </ScrollView>

    <Modal visible={activeModal === "edit"} transparent animationType="fade" onRequestClose={() => setActiveModal(null)}>
      <View style={{ flex: 1, justifyContent: "center", padding: 22, backgroundColor: "rgba(4,4,10,0.72)" }}>
        <View style={{ borderRadius: 23, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, padding: 20 }}>
          <Text style={{ color: palette.text, fontSize: 20, fontWeight: "800" }}>Edit profile</Text>
          <Text style={{ color: palette.muted, fontSize: 12, marginTop: 4, marginBottom: 18 }}>Update the details connected to your account.</Text>
          <Text style={{ color: palette.muted, fontSize: 11, fontWeight: "700", marginBottom: 6 }}>NAME</Text>
          <TextInput value={draftName} onChangeText={setDraftName} placeholder="Your name" placeholderTextColor={palette.muted} accessibilityLabel="Name" style={{ minHeight: 48, paddingHorizontal: 13, borderRadius: 13, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.background, color: palette.text, fontSize: 14, marginBottom: 14 }} />
          <Text style={{ color: palette.muted, fontSize: 11, fontWeight: "700", marginBottom: 6 }}>EMAIL</Text>
          <TextInput value={draftEmail} onChangeText={setDraftEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" placeholderTextColor={palette.muted} accessibilityLabel="Email address" style={{ minHeight: 48, paddingHorizontal: 13, borderRadius: 13, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.background, color: palette.text, fontSize: 14 }} />
          {formError ? <Text accessibilityRole="alert" style={{ color: colors.danger, fontSize: 11, marginTop: 9 }}>{formError}</Text> : null}
          <View style={{ flexDirection: "row", gap: 9, marginTop: 19 }}>
            <Pressable onPress={() => setActiveModal(null)} style={{ flex: 1, minHeight: 46, alignItems: "center", justifyContent: "center", borderRadius: 13, backgroundColor: palette.elevated }}><Text style={{ color: palette.text, fontSize: 12, fontWeight: "700" }}>Cancel</Text></Pressable>
            <Pressable onPress={saveProfile} style={{ flex: 1, minHeight: 46, alignItems: "center", justifyContent: "center", borderRadius: 13, backgroundColor: colors.primary }}><Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "800" }}>Save changes</Text></Pressable>
          </View>
        </View>
      </View>
    </Modal>

    <OptionModal visible={activeModal === "appearance"} title="Appearance" description="Set the look that feels right for you." options={["System", "Light", "Dark"]} selected={appearance} onSelect={(choice) => setAppearance(choice as typeof appearance)} onClose={() => setActiveModal(null)} palette={palette} />
    <OptionModal visible={activeModal === "reminder"} title="Daily reminder" description="Choose a time for a gentle nudge to check in." options={["7:00 AM", "8:30 AM", "12:00 PM", "8:00 PM"]} selected={reminderTime} onSelect={setReminderTime} onClose={() => setActiveModal(null)} palette={palette} />
    <Modal visible={activeModal === "about"} transparent animationType="fade" onRequestClose={() => setActiveModal(null)}>
      <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "rgba(4,4,10,0.72)" }}><View style={{ alignItems: "center", borderRadius: 23, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, padding: 24 }}><View style={{ width: 58, height: 58, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: "#30204F" }}><Text style={{ color: colors.accent, fontSize: 25, fontWeight: "800" }}>e</Text></View><Text style={{ color: palette.text, fontSize: 20, fontWeight: "800", marginTop: 14 }}>EvFlow AI</Text><Text style={{ color: palette.muted, fontSize: 12, lineHeight: 19, textAlign: "center", marginTop: 8 }}>A calmer way to plan your day, build habits, and protect your focus.</Text><Text style={{ color: palette.muted, fontSize: 10, marginTop: 13 }}>Version 1.0.0</Text><Pressable onPress={() => setActiveModal(null)} style={{ minHeight: 44, alignSelf: "stretch", alignItems: "center", justifyContent: "center", borderRadius: 13, backgroundColor: colors.primary, marginTop: 18 }}><Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "800" }}>Done</Text></Pressable></View></View>
    </Modal>
  </View>;
}
