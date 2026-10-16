import { useRef, useState } from "react";
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollView as ScrollViewType } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppButton } from "../../components/ui/AppButton";
import { GlassCard } from "../../components/ui/GlassCard";
import { ProgressRing } from "../../components/dashboard/ProgressRing";
import { colors } from "../../constants/colors";

const slides = [
  { eyebrow: "MAKE SPACE FOR WHAT MATTERS", title: "Organize your day", description: "Bring your priorities into focus and turn a busy day into a clear, doable plan.", art: "plan" },
  { eyebrow: "SMALL STEPS, REAL MOMENTUM", title: "Build better habits", description: "Create routines that fit your life, then celebrate every day you show up.", art: "habits" },
  { eyebrow: "A LITTLE CLARITY, RIGHT ON TIME", title: "Get AI-powered guidance", description: "Talk through your goals and get thoughtful help deciding what to do next.", art: "ai" },
] as const;

function SlideArtwork({ kind }: { kind: (typeof slides)[number]["art"] }) {
  if (kind === "plan") return <View style={{ width: "100%", gap: 12 }}>
    <GlassCard elevated padding={18}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}><View><Text style={{ color: colors.muted, fontSize: 12 }}>TODAY&apos;S FOCUS</Text><Text style={{ color: colors.text, fontSize: 19, fontWeight: "700", marginTop: 5 }}>Make it meaningful</Text></View><View style={{ width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: "#332653" }}><Text style={{ color: colors.accent, fontSize: 20 }}>✦</Text></View></View>
      {[{ text: "Review project goals", done: true }, { text: "Finish the first draft", done: false }, { text: "Take a mindful break", done: false }].map((task) => <View key={task.text} style={{ minHeight: 38, flexDirection: "row", alignItems: "center", gap: 10 }}><View style={{ width: 18, height: 18, borderWidth: 1.5, borderColor: task.done ? colors.success : colors.muted, borderRadius: 6, alignItems: "center", justifyContent: "center", backgroundColor: task.done ? colors.success : "transparent" }}>{task.done ? <Text style={{ color: colors.background, fontSize: 11, fontWeight: "900" }}>✓</Text> : null}</View><Text style={{ color: task.done ? colors.muted : colors.text, fontSize: 13, textDecorationLine: task.done ? "line-through" : "none" }}>{task.text}</Text></View>)}
    </GlassCard>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, alignSelf: "flex-end", marginRight: 12, borderWidth: 1, borderColor: "#43316F", backgroundColor: "#211A33", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16 }}><Text style={{ color: colors.accent, fontSize: 15 }}>✧</Text><Text style={{ color: colors.accent, fontSize: 12, fontWeight: "600" }}>One step at a time</Text></View>
  </View>;

  if (kind === "habits") return <GlassCard elevated style={{ width: "100%", minHeight: 250, alignItems: "center", justifyContent: "center", gap: 16 }}>
    <ProgressRing value={5} total={7} size={124} label="day streak" color={colors.success} />
    <View style={{ alignItems: "center", gap: 5 }}><Text style={{ color: colors.text, fontSize: 17, fontWeight: "700" }}>A little better, daily</Text><Text style={{ color: colors.muted, fontSize: 12 }}>Your pace is something to be proud of.</Text></View>
    <View style={{ flexDirection: "row", gap: 8 }}>{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <View key={`${day}-${index}`} style={{ width: 30, height: 34, borderRadius: 11, alignItems: "center", justifyContent: "center", backgroundColor: index < 5 ? "#15342B" : colors.elevated }}><Text style={{ color: index < 5 ? colors.success : colors.muted, fontSize: 10, fontWeight: "700" }}>{index < 5 ? "✓" : day}</Text></View>)}</View>
  </GlassCard>;

  return <View style={{ width: "100%", minHeight: 250, alignItems: "center", justifyContent: "center" }}>
    <View style={{ position: "absolute", width: 210, height: 210, borderRadius: 110, backgroundColor: "#231A38", borderWidth: 1, borderColor: "#3A2A5E" }} />
    <View style={{ width: 102, height: 102, borderRadius: 34, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary, shadowColor: colors.primary, shadowOpacity: 0.45, shadowRadius: 30, elevation: 12 }}><Text style={{ color: "white", fontSize: 44 }}>✦</Text></View>
    <View style={{ position: "absolute", top: 27, right: 8, width: "65%", borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.elevated, padding: 13 }}><Text style={{ color: colors.accent, fontSize: 10, fontWeight: "700" }}>EVFLOW GUIDE</Text><Text style={{ color: colors.text, fontSize: 12, marginTop: 5, lineHeight: 18 }}>Let&apos;s find a first step that feels manageable.</Text></View>
    <View style={{ position: "absolute", bottom: 15, left: 0, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, paddingVertical: 11 }}><Text style={{ color: colors.muted, fontSize: 11 }}>What matters most today?</Text></View>
  </View>;
}

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewType>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function finishOnboarding() { router.replace("/(auth)/sign-in"); }
  function goTo(index: number) {
    setActiveIndex(index);
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
  }
  function onScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    setActiveIndex(Math.min(slides.length - 1, Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width))));
  }

  return <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 12), backgroundColor: colors.background }}>
    <View style={{ height: 58, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}><Image source={require("../../assets/EvFlow AI Neon App Logo.png")} accessibilityLabel="EvFlow AI" resizeMode="cover" style={{ width: 34, height: 34, borderRadius: 11 }} /><Text style={{ color: colors.text, fontSize: 15, fontWeight: "700" }}>EvFlow <Text style={{ color: colors.accent }}>AI</Text></Text></View>
      {activeIndex < slides.length - 1 ? <Pressable accessibilityRole="button" onPress={finishOnboarding} hitSlop={8} style={{ minWidth: 48, minHeight: 44, justifyContent: "center", alignItems: "flex-end" }}><Text style={{ color: colors.muted, fontSize: 14, fontWeight: "600" }}>Skip</Text></Pressable> : <View style={{ width: 48 }} />}
    </View>

    <ScrollView ref={scrollRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScrollEnd} style={{ flex: 1 }}>
      {slides.map((item) => <View key={item.title} style={{ width, flex: 1, paddingHorizontal: 24, paddingTop: 14, paddingBottom: 12, alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ width: "100%", flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 16 }}><SlideArtwork kind={item.art} /></View>
        <View style={{ width: "100%", alignItems: "center", paddingBottom: 12 }}>
          <Text style={{ color: colors.accent, fontSize: 10, fontWeight: "700", letterSpacing: 1.3, textAlign: "center" }}>{item.eyebrow}</Text>
          <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 29, lineHeight: 36, fontWeight: "800", letterSpacing: -0.5, textAlign: "center", marginTop: 12 }}>{item.title}</Text>
          <Text style={{ maxWidth: 330, color: colors.muted, fontSize: 14, lineHeight: 22, textAlign: "center", marginTop: 10 }}>{item.description}</Text>
        </View>
      </View>)}
    </ScrollView>

    <View style={{ paddingHorizontal: 24, paddingTop: 8, gap: 20 }}>
      <View accessibilityLabel={`Onboarding slide ${activeIndex + 1} of ${slides.length}`} style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7 }}>
        {slides.map((item, index) => <View key={item.title} style={{ width: activeIndex === index ? 22 : 7, height: 7, borderRadius: 4, backgroundColor: activeIndex === index ? colors.primary : colors.elevated }} />)}
      </View>
      <AppButton fullWidth label={activeIndex === slides.length - 1 ? "Get Started" : "Next"} onPress={() => activeIndex === slides.length - 1 ? finishOnboarding() : goTo(activeIndex + 1)} />
      <View style={{ height: 2, width: 48, borderRadius: 2, backgroundColor: "#484456", alignSelf: "center", marginTop: -10 }} />
    </View>
  </View>;
}
