import React, { useState } from "react";
import {
  FlatList, Pressable, Text, TextInput,
  View, StyleSheet, KeyboardAvoidingView, Platform,
} from "react-native";
// ✅ 4 niveaux : screens/ → discussion/ → auth/ → features/ → src/theme/
import { colors } from "../../../../theme/colors";
import { spacing, radius } from "../../../../theme/spacing";

type Msg = { id: number; from: "me" | "other"; text: string; time: string };

export function ConversationScreen({ route }: any) {
  const name = route?.params?.name ?? "Conversation";

  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, from: "other", text: "Bonjour, je suis disponible demain.", time: "10:00" },
    { id: 2, from: "me",    text: "Parfait, merci !",                    time: "10:02" },
  ]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    const now = new Date().toLocaleTimeString("fr-TN", { hour: "2-digit", minute: "2-digit" });
    setMessages((p) => [...p, { id: Date.now(), from: "me", text: t, time: now }]);
    setText("");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      <FlatList
        style={{ flex: 1, padding: spacing.md }}
        data={messages}
        keyExtractor={(m) => String(m.id)}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === "me" ? styles.bubbleMe : styles.bubbleOther,
            ]}
          >
            <Text style={{ color: item.from === "me" ? "#fff" : colors.navy }}>
              {item.text}
            </Text>
            <Text style={[styles.time, { color: item.from === "me" ? "rgba(255,255,255,0.7)" : colors.textMuted }]}>
              {item.time}
            </Text>
          </View>
        )}
      />

      {/* Barre de saisie */}
      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Écrire un message..."
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          onSubmitEditing={send}
          returnKeyType="send"
        />
        <Pressable onPress={send} style={styles.sendBtn}>
          <Text style={{ color: "#fff", fontWeight: "900", fontSize: 16 }}>➤</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "80%",
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
  },
  bubbleMe: {
    alignSelf: "flex-end",
    backgroundColor: colors.blue,
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    alignSelf: "flex-start",
    backgroundColor: "#E8EDF2",
    borderBottomLeftRadius: 4,
  },
  time: {
    fontSize: 10,
    marginTop: 4,
    alignSelf: "flex-end",
  },
  inputRow: {
    flexDirection: "row",
    padding: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
    alignItems: "center",
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: "#F7F9FC",
    color: colors.navy,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
  },
});
