import React, { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { Card } from "../../../ui/components/Card";

const MOCK = [
  { id: 1, name: "Infirmier Ahmed", role: "Infirmier", last: "Je confirme le rendez-vous.", time: "10:20", unread: 2 },
  { id: 2, name: "Kiné Sara", role: "Kinésithérapeute", last: "Pouvez-vous préciser l’adresse ?", time: "Hier", unread: 0 },
];

export function DiscussionsScreen({ navigation }: any) {
  const [q, setQ] = useState("");

  const data = useMemo(() => {
    if (!q.trim()) return MOCK;
    const s = q.toLowerCase();
    return MOCK.filter((c) => c.name.toLowerCase().includes(s) || c.role.toLowerCase().includes(s));
  }, [q]);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <TextInput value={q} onChangeText={setQ} placeholder="Rechercher..." style={{ borderWidth: 1, borderRadius: 12, padding: 10, marginBottom: 10 }} />

      <FlatList
        data={data}
        keyExtractor={(it) => String(it.id)}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate("Conversation", { id: item.id, name: item.name })}>
            <Card>
              <Text style={{ fontWeight: "900" }}>{item.name}</Text>
              <Text>{item.role}</Text>
              <Text numberOfLines={1}>{item.last}</Text>
              <Text style={{ marginTop: 6 }}>{item.time} {item.unread ? `• ${item.unread} non lu` : ""}</Text>
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}