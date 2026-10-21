import { useRef, useState } from "react";
import { KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import type { ScrollView as ScrollViewRef } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { colors } from "../../constants/colors";

type Message = { id: string; role: "assistant" | "user"; text: string };

const suggestions = ["Help me prioritize", "Plan a focused day", "Break down a task"];

export default function AssistantScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewRef>(null);
  const { tasks, completedTasks } = useProductivity();
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: "welcome", role: "assistant", text: "Hi Alex! I’m here to help you make a little more room for what matters. What would you like to work through?" }]);

  function sendMessage(value = draft) {
    const text = value.trim();
    if (!text || thinking) return;
    setDraft("");
    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: "user", text }]);
    setThinking(true);
    const reply = text.toLowerCase().includes("priorit")
      ? `You have ${tasks.length - completedTasks} tasks left. Start with “${tasks.find((task) => !task.completed)?.title ?? "your most important task"}”, then tackle one smaller item.`
      : text.toLowerCase().includes("break")
        ? "Try turning it into three steps: define the first small action, give it a 20-minute focus block, then review what’s next."
        : "A good plan leaves a little breathing room. Pick one important task, one quick win, and one short break to start.";
    setTimeout(() => {
      setMessages((current) => [...current, { id: `assistant-${Date.now()}`, role: "assistant", text: reply }]);
      setThinking(false);
    }, 450);
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + 8 }}>
        <View style={{ paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ width: 42, height: 42, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: "#30204F" }}><Text style={{ color: colors.accent, fontSize: 20 }}>✦</Text></View>
          <View style={{ flex: 1 }}><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 19, fontWeight: "800" }}>AI Assistant</Text><Text style={{ color: colors.success, fontSize: 11, marginTop: 3 }}>Here to help you find your flow</Text></View>
          <View style={{ borderRadius: 999, backgroundColor: "#15342B", paddingHorizontal: 9, paddingVertical: 6 }}><Text style={{ color: colors.success, fontSize: 10, fontWeight: "700" }}>DEMO</Text></View>
        </View>

        <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 16, gap: 14 }} onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
          {messages.map((message) => {
            const user = message.role === "user";
            return <View key={message.id} style={{ maxWidth: "88%", alignSelf: user ? "flex-end" : "flex-start", borderRadius: 18, borderBottomRightRadius: user ? 5 : 18, borderBottomLeftRadius: user ? 18 : 5, borderWidth: user ? 0 : 1, borderColor: colors.border, backgroundColor: user ? "#5428E8" : colors.surface, paddingHorizontal: 15, paddingVertical: 12 }}><Text style={{ color: colors.text, fontSize: 14, lineHeight: 21 }}>{message.text}</Text></View>;
          })}
          {thinking ? <View style={{ alignSelf: "flex-start", borderRadius: 16, backgroundColor: colors.surface, paddingHorizontal: 15, paddingVertical: 12 }}><Text style={{ color: colors.muted, fontSize: 13 }}>Thinking through it…</Text></View> : null}
          <Text style={{ color: "#777487", fontSize: 10, textAlign: "center", marginTop: 4 }}>AI responses are simulated in this demo.</Text>
        </ScrollView>

        <View style={{ borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background, paddingHorizontal: 16, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 12) }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 10 }} keyboardShouldPersistTaps="handled">
            {suggestions.map((suggestion) => <Pressable key={suggestion} disabled={thinking} onPress={() => sendMessage(suggestion)} style={{ minHeight: 34, justifyContent: "center", borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 12, opacity: thinking ? 0.5 : 1 }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "600" }}>{suggestion}</Text></Pressable>)}
          </ScrollView>
          <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 9, borderRadius: 17, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingLeft: 14, paddingRight: 6 }}>
            <TextInput value={draft} onChangeText={setDraft} placeholder="Ask about your day…" placeholderTextColor={colors.muted} multiline maxLength={500} returnKeyType="send" submitBehavior="submit" onSubmitEditing={() => sendMessage()} style={{ flex: 1, maxHeight: 96, minHeight: 46, paddingTop: 13, paddingBottom: 11, color: colors.text, fontSize: 14 }} />
            <Pressable accessibilityRole="button" accessibilityLabel="Send message" disabled={!draft.trim() || thinking} onPress={() => sendMessage()} style={{ width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center", marginBottom: 4, backgroundColor: draft.trim() && !thinking ? colors.primary : colors.elevated }}><Text style={{ color: colors.text, fontSize: 18, fontWeight: "800" }}>↑</Text></Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
