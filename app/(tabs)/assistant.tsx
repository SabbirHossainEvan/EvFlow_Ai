import { useRef, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import type { ScrollViewInstance } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProductivity } from "../../components/productivity/ProductivityContext";
import { assistantService } from "../../components/assistant/assistantService";
import { colors } from "../../constants/colors";

type Message = { id: string; role: "assistant" | "user"; text: string };
const suggestions = ["Help me prioritize", "I feel overwhelmed", "Improve my focus", "Build a better habit", "Plan my week", "How do I get started?"];
const welcome: Message = { id: "welcome", role: "assistant", text: "Hi Alex! I can help you think through your tasks, focus, or plans. What would you like to work on?" };

function TypingIndicator() {
  return <View accessibilityLabel="Assistant is typing" accessibilityLiveRegion="polite" style={{ alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 5, borderWidth: 1, borderColor: colors.border, borderRadius: 17, borderBottomLeftRadius: 5, backgroundColor: colors.surface, paddingHorizontal: 15, paddingVertical: 13 }}>
    {[0, 1, 2].map((dot) => <View key={dot} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent, opacity: 0.55 + dot * 0.15 }} />)}
    <Text style={{ color: colors.muted, fontSize: 11, marginLeft: 4 }}>Typing</Text>
  </View>;
}

export default function AssistantScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const requestId = useRef(0);
  const { tasks, completedTasks } = useProductivity();
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);

  function startNewConversation() {
    requestId.current += 1;
    setThinking(false);
    setDraft("");
    setMessages([{ ...welcome, id: `welcome-${requestId.current}` }]);
  }

  async function sendMessage() {
    const text = draft.trim();
    if (!text || thinking) return;
    const currentRequest = ++requestId.current;
    setDraft("");
    setMessages((current) => [...current, { id: `user-${currentRequest}`, role: "user", text }]);
    setThinking(true);
    try {
      const reply = await assistantService.replyTo(text, {
        openTasks: tasks.filter((task) => !task.completed).map((task) => task.title),
        completedCount: completedTasks,
      });
      if (requestId.current !== currentRequest) return;
      setMessages((current) => [...current, { id: `assistant-${currentRequest}`, role: "assistant", text: reply }]);
    } catch {
      if (requestId.current === currentRequest) setMessages((current) => [...current, { id: `assistant-error-${currentRequest}`, role: "assistant", text: "I couldn’t prepare a demo response just now. Please try again." }]);
    } finally {
      if (requestId.current === currentRequest) setThinking(false);
    }
  }

  return <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex:  1, backgroundColor: colors.background }}>
    <View style={{ flex: 1, paddingTop: insets.top + 6 }}>
      <View style={{ paddingHorizontal: 18, paddingBottom: 13, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: "row", alignItems: "center", gap: 11 }}>
        <View style={{ width: 42, height: 42, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: "#30204F" }}><Text style={{ color: colors.accent, fontSize: 21 }}>✦</Text></View>
        <View style={{ flex: 1 }}><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: "800" }}>AI Assistant</Text><Text style={{ color: colors.muted, fontSize: 10, marginTop: 3 }}>A planning companion · demo replies</Text></View>
        <Pressable accessibilityRole="button" onPress={startNewConversation} style={{ minHeight: 40, paddingHorizontal: 11, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: "row", alignItems: "center", gap: 5 }}><Text style={{ color: colors.accent, fontSize: 15 }}>＋</Text><Text style={{ color: colors.text, fontSize: 11, fontWeight: "700" }}>New chat</Text></Pressable>
      </View>

      <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 17, paddingTop: 18, paddingBottom: 16, gap: 13 }} onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        {messages.map((message) => {
          const user = message.role === "user";
          return <View key={message.id} style={{ maxWidth: "88%", alignSelf: user ? "flex-end" : "flex-start", borderRadius: 18, borderBottomRightRadius: user ? 5 : 18, borderBottomLeftRadius: user ? 18 : 5, borderWidth: user ? 0 : 1, borderColor: colors.border, backgroundColor: user ? "#5428E8" : colors.surface, paddingHorizontal: 14, paddingVertical: 11 }}><Text style={{ color: colors.text, fontSize: 14, lineHeight: 21 }}>{message.text}</Text></View>;
        })}
        {thinking ? <TypingIndicator /> : null}
        <Text style={{ color: "#777487", fontSize: 10, textAlign: "center", marginTop: 3 }}>Demo assistant · responses are prewritten examples, not AI-generated.</Text>
      </ScrollView>

      <View style={{ borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background, paddingLeft: 15, paddingRight: 15, paddingTop: 11, paddingBottom: Math.max(insets.bottom, 10) }}>
        <Text style={{ color: colors.muted, fontSize: 10, fontWeight: "700", marginBottom: 8 }}>TRY ASKING</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7, paddingBottom: 10 }} keyboardShouldPersistTaps="handled">
          {suggestions.map((suggestion) => <Pressable key={suggestion} onPress={() => setDraft(suggestion)} style={{ minHeight: 35, justifyContent: "center", borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 11 }}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: "600" }}>{suggestion}</Text></Pressable>)}
        </ScrollView>
        <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8, borderRadius: 17, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingLeft: 13, paddingRight: 6 }}>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Write a message…" placeholderTextColor={colors.muted} multiline maxLength={500} returnKeyType="send" submitBehavior="submit" onSubmitEditing={sendMessage} style={{ flex: 1, maxHeight: 100, minHeight: 46, paddingTop: 13, paddingBottom: 11, color: colors.text, fontSize: 14 }} />
          <Pressable accessibilityRole="button" accessibilityLabel="Send message" disabled={!draft.trim() || thinking} onPress={sendMessage} style={{ width: 39, height: 39, borderRadius: 13, alignItems: "center", justifyContent: "center", marginBottom: 4, backgroundColor: draft.trim() && !thinking ? colors.primary : colors.elevated }}><Text style={{ color: colors.text, fontSize: 18, fontWeight: "800" }}>↑</Text></Pressable>
        </View>
      </View>
    </View>
  </KeyboardAvoidingView>;
}
