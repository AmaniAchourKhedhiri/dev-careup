import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { Card } from "../../../ui/components/Card";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

const MOCK = [
  { id: "h1", date: "2025-01-20", type: "Soins infirmiers",  professional: "Infirmier Ahmed" },
  { id: "h2", date: "2024-12-15", type: "Kinésithérapie",    professional: "Kiné Salma" },
  { id: "h3", date: "2024-11-05", type: "Aide-soignant",     professional: "Dr. Ben Ali" },
];

export function ProfileHistoryTab() {
  return (
    <View style={{ backgroundColor: colors.bg, padding: spacing.base }}>
      <FlatList
        data={MOCK}
        keyExtractor={(i) => i.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Card>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View>
                <Text style={{ ...typography.bodyBold, color: colors.navy }}>{item.type}</Text>
                <Text style={{ ...typography.caption, color: colors.textMuted, marginTop: 2 }}>
                  {item.professional}
                </Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={{ ...typography.caption, color: colors.textMuted }}>{item.date}</Text>
                <TouchableOpacity onPress={() => Alert.alert("Détails", `${item.type} — ${item.date}`)}>
                  <Text style={{ ...typography.label, color: colors.cyan, marginTop: 4 }}>Détails ›</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune consultation</Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default ProfileHistoryTab;

const styles = StyleSheet.create({
  empty: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
