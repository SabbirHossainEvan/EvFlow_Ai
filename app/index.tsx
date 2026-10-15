import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const stations = [
  {
    name: "Voltway Central",
    address: "Gulshan Avenue · 1.2 km",
    power: "150 kW",
    price: "৳ 18 / kWh",
    available: "3 of 6 available",
    accent: "#86F7D0",
  },
  {
    name: "ChargePoint Banani",
    address: "Road 11, Banani · 2.4 km",
    power: "60 kW",
    price: "৳ 16 / kWh",
    available: "2 of 4 available",
    accent: "#B7A0FF",
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState("Explore");
  const [saved, setSaved] = useState<string[]>([]);

  function toggleSaved(name: string) {
    setSaved((current) =>
      current.includes(name)
        ? current.filter((station) => station !== name)
        : [...current, name],
    );
  }

  return (
    <View className="flex-1 bg-[#070912]" style={{ paddingTop: insets.top }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pt-3">
          <View className="mb-7 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <Image
                source={require("../assets/EvFlow AI Neon App Logo.png")}
                className="h-11 w-11 rounded-2xl"
                resizeMode="cover"
                accessibilityLabel="EvFlow AI logo"
              />
              <View>
                <Text className="text-[17px] font-bold tracking-wide text-white">
                  evFlow <Text className="text-[#65DFF6]">AI</Text>
                </Text>
                <Text className="mt-0.5 text-[11px] text-[#8D91A6]">
                  YOUR CHARGING COMPANION
                </Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              className="h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
            >
              <Text className="text-lg text-white">♧</Text>
              <View className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-[#74F3C8]" />
            </Pressable>
          </View>

          <View className="mb-5">
            <Text className="text-sm text-[#9296AB]">Today · Dhaka</Text>
            <Text className="mt-1 text-[27px] font-semibold leading-9 text-white">
              Good morning, Alex <Text className="text-xl">✦</Text>
            </Text>
          </View>

          <Pressable
            accessibilityRole="search"
            className="mb-5 h-[54px] flex-row items-center rounded-2xl border border-white/[0.08] bg-[#111422] px-4"
          >
            <Text className="mr-3 text-lg text-[#81F0D0]">⌕</Text>
            <Text className="flex-1 text-sm text-[#85899D]">
              Search stations or destinations
            </Text>
            <View className="h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06]">
              <Text className="text-sm text-white">⌖</Text>
            </View>
          </Pressable>

          <View className="mb-6 flex-row items-center justify-between">
            <View>
              <Text className="text-xs font-semibold tracking-[2px] text-[#85899D]">
                YOUR VEHICLE
              </Text>
              <Text className="mt-1.5 text-base font-semibold text-white">
                Tesla Model 3
              </Text>
            </View>
            <View className="flex-row items-center rounded-full border border-[#79F0C7]/20 bg-[#79F0C7]/[0.08] px-3 py-2">
              <View className="mr-2 h-2 w-2 rounded-full bg-[#79F0C7]" />
              <Text className="text-xs font-medium text-[#8CF3D3]">Ready to charge</Text>
            </View>
          </View>

          <View className="mb-7 overflow-hidden rounded-[28px] border border-white/10 bg-[#111522] p-4">
            <View className="mb-3 flex-row items-center justify-between">
              <View>
                <Text className="text-base font-semibold text-white">
                  Charging around you
                </Text>
                <Text className="mt-1 text-xs text-[#8D91A6]">
                  Gulshan, Dhaka · Updated just now
                </Text>
              </View>
              <Pressable className="rounded-full bg-white/[0.07] px-3 py-2">
                <Text className="text-xs font-medium text-white">Map ↗</Text>
              </Pressable>
            </View>

            <View className="h-[166px] overflow-hidden rounded-[20px] bg-[#171C2A]">
              <View className="absolute -left-8 top-14 h-5 w-[130%] rotate-[-16deg] rounded-full bg-[#242A3A]" />
              <View className="absolute -left-5 top-[105px] h-4 w-[120%] rotate-[18deg] rounded-full bg-[#242A3A]" />
              <View className="absolute left-[28%] top-[-28px] h-[230px] w-4 rotate-[34deg] rounded-full bg-[#242A3A]" />
              <View className="absolute left-[60%] top-[-28px] h-[230px] w-3 rotate-[-38deg] rounded-full bg-[#242A3A]" />
              <View className="absolute left-[17%] top-[26%] h-10 w-10 items-center justify-center rounded-full border-2 border-[#79F0C7]/30 bg-[#79F0C7]/15">
                <Text className="text-lg text-[#91F8D8]">⚡</Text>
              </View>
              <View className="absolute right-[22%] top-[51%] h-9 w-9 items-center justify-center rounded-full border-2 border-[#B49AFF]/30 bg-[#B49AFF]/15">
                <Text className="text-sm text-[#C9B7FF]">⚡</Text>
              </View>
              <View className="absolute left-[54%] top-[39%] h-3 w-3 rounded-full border-[3px] border-white bg-[#63DDF2]" />
              <View className="absolute bottom-3 left-3 flex-row items-center rounded-full border border-white/10 bg-[#090C16]/90 px-3 py-2">
                <View className="mr-2 h-2 w-2 rounded-full bg-[#79F0C7]" />
                <Text className="text-[11px] text-white">12 stations nearby</Text>
              </View>
            </View>
          </View>

          <View className="mb-4 flex-row items-end justify-between">
            <View>
              <Text className="text-xl font-semibold text-white">Nearby stations</Text>
              <Text className="mt-1 text-xs text-[#8D91A6]">
                Fast charging, ready when you are
              </Text>
            </View>
            <Pressable>
              <Text className="pb-1 text-xs font-semibold text-[#7EEFD0]">See all</Text>
            </Pressable>
          </View>

          {stations.map((station) => {
            const isSaved = saved.includes(station.name);

            return (
              <View
                key={station.name}
                className="mb-3 rounded-[22px] border border-white/[0.08] bg-[#111422] p-4"
              >
                <View className="flex-row items-start justify-between">
                  <View className="mr-3 flex-1 flex-row items-center">
                    <View
                      className="mr-3 h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${station.accent}18` }}
                    >
                      <Text style={{ color: station.accent }} className="text-lg">
                        ⚡
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-[15px] font-semibold text-white">
                        {station.name}
                      </Text>
                      <Text className="mt-1 text-xs text-[#8D91A6]">
                        {station.address}
                      </Text>
                    </View>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={isSaved ? "Remove saved station" : "Save station"}
                    onPress={() => toggleSaved(station.name)}
                    className="h-9 w-9 items-center justify-center rounded-full bg-white/[0.05]"
                  >
                    <Text className={isSaved ? "text-lg text-[#FF8EAC]" : "text-lg text-[#8D91A6]"}>
                      {isSaved ? "♥" : "♡"}
                    </Text>
                  </Pressable>
                </View>
                <View className="mt-4 flex-row items-center justify-between border-t border-white/[0.07] pt-3">
                  <View>
                    <Text className="text-xs font-medium text-[#91F8D8]">
                      {station.available}
                    </Text>
                    <Text className="mt-1 text-[11px] text-[#8D91A6]">
                      {station.power} · {station.price}
                    </Text>
                  </View>
                  <Pressable className="rounded-xl bg-[#7DF0D0] px-4 py-2.5">
                    <Text className="text-xs font-bold text-[#07120F]">Navigate</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}

          <View className="mt-2 rounded-[22px] border border-[#9E8BFF]/20 bg-[#9E8BFF]/[0.08] p-4">
            <View className="flex-row items-center">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-2xl bg-[#9E8BFF]/15">
                <Text className="text-lg text-[#C1B2FF]">✦</Text>
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-white">A smarter route awaits</Text>
                <Text className="mt-1 text-xs leading-5 text-[#A5A3BB]">
                  AI can plan charging stops around your trip.
                </Text>
              </View>
              <Text className="text-lg text-[#C1B2FF]">›</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        className="flex-row border-t border-white/[0.08] bg-[#0B0D17] px-3 pt-3"
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      >
        {[
          ["Explore", "⌖"],
          ["Trips", "↗"],
          ["Activity", "◷"],
          ["Profile", "◉"],
        ].map(([label, icon]) => {
          const selected = activeTab === label;

          return (
            <Pressable
              key={label}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => setActiveTab(label)}
              className="flex-1 items-center gap-1.5 pb-1"
            >
              <Text className={selected ? "text-xl text-[#85F4D3]" : "text-xl text-[#73778B]"}>
                {icon}
              </Text>
              <Text className={selected ? "text-[10px] font-semibold text-[#85F4D3]" : "text-[10px] text-[#73778B]"}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
