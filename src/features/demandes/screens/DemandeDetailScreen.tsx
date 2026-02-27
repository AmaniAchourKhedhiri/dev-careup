import React from "react";
import { Text, View, ScrollView, StyleSheet } from "react-native";
import { useAppSelector } from "../../../app/hooks";
import { Card } from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";

export function DemandeDetailScreen({ route }: any) {
  const { id } = route.params;
  const demande = useAppSelector((s) =>
    s.demandes.list.find((d) => String(d.id) === String(id))
  );

  if (!demande) {
    return (
      <View style={{ flex: 1, padding: 20, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: colors.textMuted }}>Demande introuvable.</Text>
      </View>
    );
  }

  const serviceName =
    typeof demande.serviceType === "string"
      ? demande.serviceType
      : demande.serviceType?.name ?? "Service";

  const statusColor =
    demande.status === "Pending"   ? "#F0A500" :
    demande.status === "Approved"  ? "#27AE60" : "#888";

  return (
    <ScrollView contentContainerStyle={{ padding: spacing.base }}>
      <Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <Text style={{ fontSize: 18, fontWeight: "900", color: colors.navy, flex: 1 }}>
            {serviceName}
          </Text>
          <View style={{ backgroundColor: statusColor, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>{demande.status}</Text>
          </View>
        </View>

        {demande.isUrgent && (
          <Text style={{ color: "red", fontWeight: "900", marginBottom: 8 }}>⚡ URGENT</Text>
        )}

        {!!demande.scheduled_date && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>📅 Date :</Text>
            <Text style={styles.rowValue}>{formatDateShort(demande.scheduled_date)}</Text>
          </View>
        )}

        {!!demande.address && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>📍 Adresse :</Text>
            <Text style={styles.rowValue}>{demande.address}</Text>
          </View>
        )}

        {!!demande.note && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>📝 Note :</Text>
            <Text style={styles.rowValue}>{demande.note}</Text>
          </View>
        )}

        {!!demande.professional?.name && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>👨‍⚕️ Professionnel :</Text>
            <Text style={styles.rowValue}>{demande.professional.name}</Text>
          </View>
        )}

        {(demande.serviceNeeds?.length ?? 0) > 0 && (
          <View style={{ marginTop: 8 }}>
            <Text style={styles.rowLabel}>🩺 Besoins :</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {demande.serviceNeeds!.map((n) => (
                <View key={String(n.id)} style={styles.badge}>
                  <Text style={{ fontSize: 12, color: colors.navy }}>{n.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </Card>
    </ScrollView>
  );
}

export default DemandeDetailScreen;

const styles = StyleSheet.create({
  row:       { flexDirection: "row", marginTop: 6, gap: 6 },
  rowLabel:  { fontWeight: "700", color: colors.navy },
  rowValue:  { color: "#444", flex: 1 },
  badge:     { backgroundColor: "#E8F4FD", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
});
