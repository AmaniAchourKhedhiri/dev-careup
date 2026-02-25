import React from "react";
import { ScrollView, Text } from "react-native";

export function CguScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "900", marginBottom: 12 }}>CGU / Politique de confidentialité</Text>
      <Text>
        Texte légal à fournir par le maître d’ouvrage. (Placeholder)
      </Text>
    </ScrollView>
  );
}
