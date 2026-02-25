import React from "react";
import { Text, View } from "react-native";
import Card from "../../../ui/components/Card";


export function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Card>
        <Text style={{ fontSize: 18, fontWeight: "900", marginBottom: 8 }}>À propos de CareUp</Text>
        <Text>
          CareUp est une plateforme de mise en relation entre patients et professionnels de santé à domicile.
        </Text>
        <Text style={{ marginTop: 10, fontWeight: "800" }}>Partenaires :</Text>
        <Text>• Connect</Text>
        <Text>• Honoris</Text>
        <Text>• UPSAT</Text>
      </Card>
    </View>
  );
}
