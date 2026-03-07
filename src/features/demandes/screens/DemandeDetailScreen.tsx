import React from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useAppSelector } from "../../../app/hooks";
import { Card, Avatar } from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";
import { C, FONT } from "../../../theme/colors";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function statusConfig(status: string) {
  switch (status) {
    case "Approved":  return { label: "Approuvé",   bg: C.successBg, color: C.success };
    case "Pending":   return { label: "En attente", bg: "#FFF8E1",   color: "#F59E0B" };
    case "Completed": return { label: "Terminé",    bg: C.bgMuted,   color: C.muted   };
    default:          return { label: status,        bg: C.bgMuted,   color: C.muted   };
  }
}

// ─── Composant ───────────────────────────────────────────────────────────────

export function DemandeDetailScreen({ route, navigation }: any) {
  const { id } = route.params;
  const demande = useAppSelector((s) =>
    s.demandes.list.find((d) => String(d.id) === String(id))
  );

  if (!demande) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 40, marginBottom: 12 }}>🔍</Text>
        <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: C.text }}>Demande introuvable</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backLink}>
          <Text style={{ fontFamily: FONT.bold, color: C.primary }}>← Retour</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const serviceName =
    typeof demande.serviceType === "string"
      ? demande.serviceType
      : demande.serviceType?.name ?? "Service";

  const st = statusConfig(demande.status);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Header ── */}
      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>

        <View style={s.headerContent}>
          <Text style={s.headerSub}>Détail de la demande</Text>
          <Text style={s.headerTitle}>{serviceName}</Text>
          <View style={s.headerRow}>
            <View style={[s.statusBadge, { backgroundColor: "rgba(255,255,255,0.18)" }]}>
              <Text style={s.statusText}>{st.label}</Text>
            </View>
            {demande.isUrgent && (
              <View style={s.urgentBadge}>
                <Text style={s.urgentText}>🔴 URGENT</Text>
              </View>
            )}
            <Text style={s.idText}>#{String(demande.id).padStart(3, "0")}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* ── Contenu ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.body}
      >
        {/* Infos principales */}
        <Card style={s.card}>
          <Text style={s.sectionTitle}>📋 Informations</Text>

          {!!demande.scheduled_date && (
            <View style={s.row}>
              <View style={s.rowIcon}><Text>📅</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.rowLabel}>Date souhaitée</Text>
                <Text style={s.rowValue}>{formatDateShort(demande.scheduled_date)}</Text>
              </View>
            </View>
          )}

          {!!demande.address && (
            <View style={s.row}>
              <View style={s.rowIcon}><Text>📍</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.rowLabel}>Adresse</Text>
                <Text style={s.rowValue}>{demande.address}</Text>
              </View>
            </View>
          )}

          {!!demande.note && (
            <View style={s.row}>
              <View style={s.rowIcon}><Text>📝</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.rowLabel}>Note</Text>
                <Text style={s.rowValue}>{demande.note}</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Statut */}
        <Card style={s.card}>
          <Text style={s.sectionTitle}>⚡ Statut</Text>
          <View style={[s.statusBlock, { backgroundColor: st.bg }]}>
            <Text style={[s.statusBlockText, { color: st.color }]}>{st.label}</Text>
          </View>
        </Card>

        {/* Besoins */}
        {(demande.serviceNeeds?.length ?? 0) > 0 && (
          <Card style={s.card}>
            <Text style={s.sectionTitle}>🩺 Besoins spécifiques</Text>
            <View style={s.needsRow}>
              {demande.serviceNeeds!.map((n) => (
                <View key={String(n.id)} style={s.needTag}>
                  <Text style={s.needTagText}>{n.name}</Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Professionnel */}
        {!!demande.professional?.name && (
          <Card style={s.card}>
            <Text style={s.sectionTitle}>👨‍⚕️ Professionnel assigné</Text>
            <View style={s.proRow}>
              <Avatar name={demande.professional.name} size={46} colors={C.gradNavy} />
              <View style={{ flex: 1 }}>
                <Text style={s.proName}>{demande.professional.name}</Text>
                {demande.professional.rating && (
                  <Text style={s.proRating}>⭐ {demande.professional.rating} / 5</Text>
                )}
              </View>
              <TouchableOpacity style={s.contactBtn}>
                <Text style={s.contactBtnText}>Contacter</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export default DemandeDetailScreen;

// ─── Styles ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  backLink: { marginTop: 16, padding: 8 },

  // Header
  header: { paddingTop: 14, paddingHorizontal: 18, paddingBottom: 22, overflow: "hidden" },
  backBtn: {
    width: 34, height: 34, borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center", justifyContent: "center",
    marginBottom: 14,
  },
  headerContent: {},
  headerSub:   { fontSize: 11, fontFamily: FONT.regular, color: "rgba(255,255,255,0.55)", marginBottom: 4 },
  headerTitle: { fontSize: 20, fontFamily: FONT.black,   color: "#fff", marginBottom: 10 },
  headerRow:   { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  statusBadge: { borderRadius: 18, paddingHorizontal: 12, paddingVertical: 4 },
  statusText:  { fontSize: 11, fontFamily: FONT.bold, color: "#fff" },
  urgentBadge: { backgroundColor: C.errorBg, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 4 },
  urgentText:  { fontSize: 10, fontFamily: FONT.extraBold, color: C.error },
  idText:      { fontSize: 11, fontFamily: FONT.regular, color: "rgba(255,255,255,0.45)", marginLeft: "auto" },

  // Body
  body: { padding: 14, paddingBottom: 30 },
  card: { marginBottom: 12, padding: 16 },
  sectionTitle: { fontSize: 13, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 14 },

  // Rows
  row:       { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 12 },
  rowIcon:   { width: 34, height: 34, borderRadius: 10, backgroundColor: C.bgMuted, alignItems: "center", justifyContent: "center" },
  rowLabel:  { fontSize: 10, fontFamily: FONT.bold, color: C.muted, textTransform: "uppercase", marginBottom: 2 },
  rowValue:  { fontSize: 13, fontFamily: FONT.regular, color: C.text },

  // Status block
  statusBlock:     { borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  statusBlockText: { fontSize: 15, fontFamily: FONT.extraBold },

  // Needs
  needsRow:    { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  needTag:     { backgroundColor: C.primary + "12", borderWidth: 1, borderColor: C.primary + "30", borderRadius: 18, paddingHorizontal: 12, paddingVertical: 5 },
  needTagText: { fontSize: 11, fontFamily: FONT.bold, color: C.primaryDark },

  // Pro
  proRow:         { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.bgMuted, borderRadius: 12, padding: 12 },
  proName:        { fontSize: 13, fontFamily: FONT.extraBold, color: C.text },
  proRating:      { fontSize: 11, fontFamily: FONT.regular,   color: C.primary, marginTop: 2 },
  contactBtn:     { backgroundColor: C.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  contactBtnText: { fontSize: 11, fontFamily: FONT.bold, color: "#fff" },
});
