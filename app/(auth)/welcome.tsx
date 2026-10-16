import { useRef, useState } from "react";
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollView as ScrollViewType } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppButton } from "../../components/ui/AppButton";
import { colors } from "../../constants/colors";

const slides = [
  {
    title: "Find your flow,\nfuel your focus",
    description: "Stay consistent, organize your day, and build a rhythm that helps you get things done without burning out.",
    art: "flow",
  },
  {
    title: "Track every focus\nsession",
    description: "Make time for what matters. See your progress and create a routine that works for you.",
    art: "focus",
  },
  {
    title: "Understand your\nenergy patterns",
    description: "Notice when you feel most productive, then plan your tasks around your natural rhythm.",
    art: "energy",
  },
] as const;

function SlideArtwork({ kind }: { kind: (typeof slides)[number]["art"] }) {
  if (kind === "flow") {
    return (
      <View style={{ width: 240, height: 230, alignItems: "center", justifyContent: "center" }}>
        <View style={{ position: "absolute", width: 154, height: 82, borderRadius: 100, borderWidth: 1, borderColor: "#A981FF", transform: [{ rotate: "-24deg" }] }} />
        <View style={{ position: "absolute", width: 162, height: 88, borderRadius: 100, borderWidth: 1, borderColor: "#4F33A0", transform: [{ rotate: "-24deg" }] }} />
        <View style={{ width: 104, height: 104, borderRadius: 56, alignItems: "center", justifyContent: "center", backgroundColor: "#672BFF", borderWidth: 2, borderColor: "#B896FF", shadowColor: "#7C3BFF", shadowOpacity: 0.9, shadowRadius: 30, shadowOffset: { width: 0, height: 0 }, elevation: 18 }}>
          <View style={{ width: 68, height: 68, borderRadius: 36, backgroundColor: "#4129FF", borderWidth: 1, borderColor: "#8C6BFF", opacity: 0.95 }} />
        </View>
      </View>
    );
  }

  if (kind === "focus") {
    return (
      <View style={{ width: 240, height: 230, alignItems: "center", justifyContent: "center" }}>
        <View style={{ position: "absolute", width: 154, height: 154, borderRadius: 80, backgroundColor: "#171125", borderWidth: 1, borderColor: "#21173B", shadowColor: colors.primary, shadowOpacity: 0.45, shadowRadius: 26, elevation: 12 }} />
        <View style={{ width: 102, height: 102, borderRadius: 54, alignItems: "center", justifyContent: "center", backgroundColor: "#5124E8", borderWidth: 1, borderColor: "#754AFF" }}>
          <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600", fontVariant: ["tabular-nums"] }}>25:00</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ width: 240, height: 230, alignItems: "center", justifyContent: "center" }}>
      <View style={{ position: "absolute", width: 154, height: 154, borderRadius: 80, backgroundColor: "#171125", borderWidth: 1, borderColor: "#21173B", shadowColor: colors.primary, shadowOpacity: 0.45, shadowRadius: 26, elevation: 12 }} />
      <View style={{ width: 102, height: 102, borderRadius: 54, alignItems: "center", justifyContent: "center", backgroundColor: "#5124E8", borderWidth: 1, borderColor: "#754AFF" }}>
        <View style={{ width: 40, height: 23, borderWidth: 1.5, borderColor: "#C4B5FD", borderRadius: 4, alignItems: "flex-start", justifyContent: "center", padding: 3 }}><View style={{ height: 13, width: "68%", borderRadius: 1, backgroundColor: "#A78BFA" }} /></View>
        <View style={{ position: "absolute", right: 27, width: 3, height: 8, borderTopRightRadius: 2, borderBottomRightRadius: 2, backgroundColor: "#C4B5FD" }} />
      </View>
    </View>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewType>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function finishOnboarding() {
    router.replace("/(auth)/sign-in");
  }

  function goTo(index: number) {
    setActiveIndex(index);
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
  }

  function onScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(Math.min(slides.length - 1, Math.max(0, nextIndex)));
  }

  return (
    <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 12), backgroundColor: "#08080D" }}>
      <View style={{ height: 62, paddingHorizontal: 22, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Image source={require("../../assets/Neon Flow E-Icon with Sparkle.png")} accessibilityLabel="EvFlow AI app icon" resizeMode="contain" style={{ width: 25, height: 25, borderRadius: 8 }} />
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: "600", fontStyle: "italic", letterSpacing: 0.2 }}>evflow <Text style={{ color: colors.accent, fontStyle: "normal", fontWeight: "700" }}>AI</Text></Text>
        </View>
        {activeIndex < slides.length - 1 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Skip onboarding" onPress={finishOnboarding} hitSlop={8} style={{ minWidth: 48, minHeight: 44, alignItems: "flex-end", justifyContent: "center" }}>
            <Text style={{ color: "#9B98A8", fontSize: 13, fontWeight: "600" }}>Skip</Text>
          </Pressable>
        ) : <View style={{ width: 48 }} />}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        style={{ flex: 1 }}
      >
        {slides.map((slide) => (
          <View key={slide.title} style={{ width, flex: 1, alignItems: "center", paddingHorizontal: 28 }}>
            <View style={{ flex: 1, width: "100%", alignItems: "center", justifyContent: "center", paddingTop: 8 }}>
              <SlideArtwork kind={slide.art} />
            </View>
            <View style={{ width: "100%", minHeight: 150, alignItems: "center", justifyContent: "flex-start", paddingTop: 8 }}>
              <Text accessibilityRole="header" style={{ color: "#F5F4F8", fontSize: 23, lineHeight: 29, fontWeight: "600", letterSpacing: -0.35, textAlign: "center" }}>{slide.title}</Text>
              <Text style={{ maxWidth: 330, color: "#777482", fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 12 }}>{slide.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={{ paddingHorizontal: 22, paddingTop: 8, gap: 24 }}>
        <View accessibilityLabel={`Onboarding slide ${activeIndex + 1} of ${slides.length}`} style={{ height: 10, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7 }}>
          {slides.map((slide, index) => <View key={slide.title} style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: activeIndex === index ? "#F4F1FF" : "#34313D" }} />)}
        </View>
        <AppButton
          fullWidth
          size="compact"
          radius={28}
          label={activeIndex === slides.length - 1 ? "Get Started" : "Continue"}
          onPress={() => activeIndex === slides.length - 1 ? finishOnboarding() : goTo(activeIndex + 1)}
          style={{ backgroundColor: "#5428E8", borderColor: "#6339F1", shadowColor: "#5229E8", shadowOpacity: 0.28, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 6 }}
        />
        <View style={{ height: 2, width: 46, borderRadius: 2, backgroundColor: "#3C3944", alignSelf: "center", marginTop: -14 }} />
      </View>
    </View>
  );
}
