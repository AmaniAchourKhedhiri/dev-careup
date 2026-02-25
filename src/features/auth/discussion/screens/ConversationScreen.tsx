import React, { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";

type Msg = { id: number; from: "me" | "other"; text: string; time: string };

export function ConversationScreen() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, from: "other", text: "Bonjour, je suis disponible demain.", time: "10:00" },
    { id: 2, from: "me", text: "Parfait, merci !", time: "10:02" },
  ]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    setMessages((p) => [...p, { id: Date.now(), from: "me", text: t, time: "now" }]);
    setText("");
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        style={{ flex: 1, padding: 12 }}
        data={messages}
        keyExtractor={(m) => String(m.id)}
        renderItem={({ item }) => (
          <View
            style={{
              alignSelf: item.from === "me" ? "flex-end" : "flex-start",
              backgroundColor: item.from === "me" ? "#1B76FF" : "#E2E8F0",
              padding: 10,
              borderRadius: 14,
              marginBottom: 8,
              maxWidth: "80%",
            }}
          >
            <Text style={{ color: item.from === "me" ? "white" : "#0F172A" }}>{item.text}</Text>
            <Text style={{ marginTop: 4, fontSize: 11, opacity: 0.7, color: item.from === "me" ? "white" : "#0F172A" }}>
              {item.time}
            </Text>
          </View>
        )}
      />

      <View style={{ flexDirection: "row", padding: 10, borderTopWidth: 1 }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Écrire un message..."
          style={{ flex: 1, borderWidth: 1, borderRadius: 12, paddingHorizontal: 10 }}
        />
        <Pressable onPress={send} style={{ padding: 12 }}>
          <Text style={{ fontWeight: "900" }}>Envoyer</Text>
        </Pressable>
      </View>
    </View>
  );
}