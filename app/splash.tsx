import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SplashPreview() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 items-center justify-between bg-[#070912] px-7"
      style={{ paddingTop: Math.max(insets.top, 24), paddingBottom: Math.max(insets.bottom, 24) }}
    >
      <View className="self-end rounded-full border border-white/10 px-4 py-2">
        <Text className="text-xs font-medium text-[#B0B4C7]">PREVIEW</Text>
      </View>

      <View className="w-full items-center">
        <Image
          source={require("../assets/EvFlow AI Neon App Logo.png")}
          className="mb-9 h-64 w-64 rounded-[48px]"
          resizeMode="cover"
          accessibilityLabel="EvFlow AI neon logo"
        />
        <Text className="text-center text-[30px] font-semibold leading-10 text-white">
          Every journey,
        </Text>
        <Text className="text-center text-[30px] font-semibold leading-10 text-[#82F1D1]">
          fully charged.
        </Text>
        <Text className="mt-4 max-w-[300px] text-center text-sm leading-6 text-[#9A9EAF]">
          Find charging stations, plan smarter routes, and get back to the drive.
        </Text>
      </View>

      <View className="w-full">
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace("/")}
          className="h-14 items-center justify-center rounded-2xl bg-[#83F0D0]"
        >
          <Text className="text-[15px] font-bold text-[#07120F]">Explore EvFlow AI  →</Text>
        </Pressable>
        <Text className="mt-4 text-center text-[11px] tracking-wide text-[#73778B]">
          PLAN SMARTER. ACHIEVE MORE.
        </Text>
      </View>
    </View>
  );
}
