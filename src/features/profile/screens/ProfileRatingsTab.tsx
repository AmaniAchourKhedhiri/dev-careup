import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";
import AppButton from "../../../ui/components/AppButton";
import { Card } from "../../../ui/components/Card";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

const MOCK = [
  { id: "r1", proName: "Infirmier Ahmed", specialty: "Infirmier",        date: "2025-01-15", stars: 5, comment: "Très professionnel et ponctuel." },
  { id: "r2", proName: "Kiné Salma",      specialty: "Kinésithérapeute", date: "2024-12-20", stars: 4, comment: "Bon suivi, je recommande." },
];

export function ProfileRatingsTab() {
  return (
    <View style={{ backgroundColor: colors.bg, padding: spacing.base }}>
      <AppButton
        label="+ Nouvelle Évaluation"
        onPress={() => Alert.alert("Info", "À venir.")}
        variant="outline"
        style={{ marginBottom: spacing.base }}
      />
      <FlatList
        data={MOCK}
        keyExtractor={(i) => i.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Card>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
              <View>
                <Text style={{ ...typography.bodyBold, color: colors.navy }}>{item.proName}</Text>
                <Text style={{ ...typography.caption, color: colors.cyan }}>{item.specialty}</Text>
              </View>
              <Text style={{ ...typography.caption, color: colors.textMuted }}>{item.date}</Text>
            </View>
            <Text style={{ color: "#F0A500", fontSize: 16 }}>
              {"★".repeat(item.stars)}{"☆".repeat(5 - item.stars)}
            </Text>
            <Text style={{ ...typography.body, color: "#444", marginTop: 4 }}>{item.comment}</Text>
            <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.sm }}>
              <TouchableOpacity onPress={() => Alert.alert("Modifier")}>
                <Text style={{ ...typography.label, color: colors.navy }}>Modifier</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert("Supprimer")}>
                <Text style={{ ...typography.label, color: "#D9534F" }}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune évaluation</Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default ProfileRatingsTab;

const styles = StyleSheet.create({
  empty: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
