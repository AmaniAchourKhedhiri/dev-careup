import React, { useEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { loadDemandes } from "../../demandes/demandesSlice";
import AppButton from "../../../ui/components/AppButton";
import { Card } from "../../../ui/components/Card";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

export default function HomeScreen({ navigation }: any) {
  const dispatch   = useAppDispatch();
  const { list }   = useAppSelector((s) => s.demandes);
  const { user }   = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(loadDemandes());
  }, [dispatch]);

  const pending   = list.filter((d) => d.status === "Pending").length;
  const completed = list.filter((d) => d.status === "Completed").length;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.base }}>
      {/* Bienvenue */}
      <Text style={styles.greeting}>Bonjour, {user?.name?.split(" ")[0] ?? "Utilisateur"} 👋</Text>
      <Text style={styles.subtitle}>Que pouvons-nous faire pour vous aujourd'hui ?</Text>

      {/* Statistiques */}
      <Card>
        <Text style={styles.cardTitle}>📊 Statistiques</Text>
        <View style={{ flexDirection: "row", gap: spacing.lg, marginTop: spacing.sm }}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{pending}</Text>
            <Text style={styles.statLabel}>En cours</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{completed}</Text>
            <Text style={styles.statLabel}>Terminées</Text>
          </View>
        </View>
      </Card>

      {/* Prochains RDV (mock) */}
      <Card>
        <Text style={styles.cardTitle}>📅 Prochains rendez-vous</Text>
        <Text style={{ color: colors.textMuted, marginTop: spacing.sm }}>
          14:30 — Consultation kinésithérapie
        </Text>
      </Card>

      {/* Notifications (mock) */}
      <Card>
        <Text style={styles.cardTitle}>🔔 Notifications récentes</Text>
        <Text style={{ color: colors.textMuted, marginTop: spacing.sm }}>Nouvelle demande reçue — il y a 5 min</Text>
      </Card>

      {/* Actions rapides */}
      <AppButton
        title="+ Nouvelle demande"
        onPress={() => navigation.getParent()?.navigate("ServicesTab")}
        style={{ marginBottom: spacing.sm }}
      />
      <AppButton
        title="Voir toutes mes demandes"
        onPress={() => navigation.getParent()?.navigate("DemandesTab")}
        variant="outline"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  greeting:   { ...typography.h2, color: colors.navy, marginBottom: 4 },
  subtitle:   { ...typography.body, color: colors.textMuted, marginBottom: spacing.lg },
  cardTitle:  { ...typography.bodyBold, color: colors.navy },
  stat:       { alignItems: "center" },
  statNumber: { fontSize: 28, fontWeight: "900", color: colors.cyan },
  statLabel:  { ...typography.caption, color: colors.textMuted },
});
