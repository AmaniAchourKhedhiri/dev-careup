import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

const mockConvos = [
  { id: "c1", name: "Infirmier Ahmed", last: "Bonjour, je confirme le RDV", time: "10:15" },
  { id: "c2", name: "Kiné Salma", last: "Envoyez-moi l’adresse svp", time: "Hier" },
];

export default function DiscussionsScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Mes Discussions
      </Text>

      <FlatList
        data={mockConvos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ backgroundColor: "#f2f2f2", padding: 14, borderRadius: 12, marginBottom: 10 }}
            onPress={() => {
              // plus tard: navigation vers ConversationScreen
            }}
          >
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            <Text style={{ color: "#666", marginTop: 4 }}>{item.last}</Text>
            <Text style={{ marginTop: 4 }}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
