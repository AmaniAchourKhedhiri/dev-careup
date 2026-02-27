import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";
import AppButton from "../../../ui/components/AppButton";
import { Card } from "../../../ui/components/Card";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

const MOCK = [
 { id: "c1", title: "Retard du professionnel", status: "Résolu",     date: "2025-01-10", excerpt: "Le professionnel est arrivé avec 45 min de retard." },
  { id: "c2", title: "Problème de facturation", status: "En attente", date: "2025-02-01", excerpt: "Le montant facturé ne correspond pas au devis." },
];

const STATUS_COLORS: Record<string, string> = {
  "En attente": "#F0A500",
  "Résolu":     "#27AE60",
};

export function ProfileClaimsTab() {
  return (
    <View style={{ backgroundColor: colors.bg, padding: spacing.base }}>
      <AppButton
        label="+ Nouvelle Réclamation"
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
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text
                style={{ ...typography.bodyBold, color: colors.navy, flex: 1, marginRight: 8 }}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <View style={{ backgroundColor: STATUS_COLORS[item.status] ?? "#888", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ color: "#fff", fontSize: 11, fontWeight: "600" }}>{item.status}</Text>
              </View>
            </View>
            <Text style={{ ...typography.caption, color: colors.textMuted, marginTop: 2 }}>{item.date}</Text>
            <Text style={{ ...typography.caption, color: "#444", marginTop: 4 }} numberOfLines={2}>
              {item.excerpt}
            </Text>
            <TouchableOpacity onPress={() => Alert.alert(item.title, item.excerpt)} style={{ marginTop: spacing.sm }}>
              <Text style={{ ...typography.label, color: colors.cyan }}>Voir les détails ›</Text>
            </TouchableOpacity>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune réclamation</Text>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default ProfileClaimsTab;

const styles = StyleSheet.create({
  empty: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
