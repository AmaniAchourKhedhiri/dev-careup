import React, { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View, StyleSheet } from "react-native";
// ✅ 4 niveaux : screens/ → discussion/ → auth/ → features/ → src/ui/
import { Card } from "../../../../ui/components/Card";
import { colors } from "../../../../theme/colors";
import { spacing } from "../../../../theme/spacing";

const MOCK = [
  { id: 1, name: "Infirmier Ahmed",  role: "Infirmier",         last: "Je confirme le rendez-vous.",       time: "10:20", unread: 2 },
  { id: 2, name: "Kiné Sara",        role: "Kinésithérapeute",  last: "Pouvez-vous préciser l'adresse ?",  time: "Hier",  unread: 0 },
];

export function DiscussionsScreen({ navigation }: any) {
  const [q, setQ] = useState("");

  const data = useMemo(() => {
    if (!q.trim()) return MOCK;
    const s = q.toLowerCase();
    return MOCK.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.role.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <View style={{ flex: 1, padding: spacing.md }}>
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Rechercher..."
        style={styles.search}
      />

      <FlatList
        data={data}
        keyExtractor={(it) => String(it.id)}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: colors.textMuted, marginTop: 40 }}>
            Aucune discussion trouvée.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate("Conversation", { id: item.id, name: item.name })
            }
          >
            <Card>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={styles.name}>{item.name}</Text>
                {item.unread > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.unread}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.role}>{item.role}</Text>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 4 }}>
                <Text style={styles.last} numberOfLines={1}>{item.last}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search:    { borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 10, marginBottom: 10 },
  name:      { fontWeight: "900", fontSize: 15, color: colors.navy },
  role:      { fontSize: 12, color: colors.cyan, marginTop: 2 },
  last:      { fontSize: 13, color: colors.textMuted, flex: 1, marginRight: 8 },
  time:      { fontSize: 12, color: colors.textMuted },
  badge:     { backgroundColor: colors.cyan, borderRadius: 999, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", paddingHorizontal: 5 },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "900" },
});
