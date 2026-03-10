import React from "react";
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../../app/hooks";
import type { ServiceNeedRef } from "../demandesApi";
import { Badge, Avatar } from "../../../ui/components/Card";
import { formatDate } from "../../../utils/format";
import { C, FONT } from "../../../theme/colors";

const InfoRow = ({ icon, label, value }: any) => (
  <View style={s.infoRow}>
    <View style={s.infoIconWrap}><Text style={{ fontSize: 16 }}>{icon}</Text></View>
    <View style={{ flex: 1 }}>
      <Text style={s.infoLabel}>{label}</Text>
      <Text style={s.infoValue}>{value}</Text>
    </View>
  </View>
);

const SectionTitle = ({ label }: any) => (
  <Text style={s.sectionTitle}>{label}</Text>
);

export default function DemandeDetailScreen({ route, navigation }: any) {
  const { t } = useTranslation();
  const { id } = route.params;
  const demande = useAppSelector((s) => s.demandes.list.find((d) => String(d.id) === String(id)));

  if (!demande) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.errorBox}>
          <Text style={{ fontSize: 36, marginBottom: 12 }}>🔍</Text>
          <Text style={s.errorText}>Demande introuvable</Text>
          <TouchableOpacity style={s.backBtnPlain} onPress={() => navigation.goBack()}>
            <Text style={s.backBtnPlainText}>← Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const serviceName =
    typeof demande.serviceType === "string"
      ? demande.serviceType
      : demande.serviceType?.name ?? "Service";

  const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string; emoji: string }> = {
    Pending:   { color: C.warning,  bg: C.warning  ?? "#fffbeb", label: "En attente",  emoji: "⏳" },
    Approved:  { color: C.success,  bg: C.success  ?? "#f0fff4", label: "Approuvé",    emoji: "✅" },
    Completed: { color: C.muted,    bg: C.muted,                    label: "Terminé",     emoji: "🏁" },
  };
  const statusCfg = STATUS_CONFIG[demande.status] ?? STATUS_CONFIG.Pending;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Header navy ── */}
      <LinearGradient colors={C.gradNavy} start={{ x:0,y:0 }} end={{ x:0.6,y:1 }} style={s.header}>
        <View style={s.blobTR} />
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backIcon}>‹</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={s.headerLabel}>Demande #{String(demande.id).padStart(3, "0")}</Text>
            <Text style={s.headerTitle} numberOfLines={1}>{serviceName}</Text>
          </View>
          {demande.isUrgent && (
            <View style={s.urgentBadge}>
              <Text style={s.urgentText}>🔴 URGENT</Text>
            </View>
          )}
        </View>

        {/* Status card */}
        <View style={[s.statusCard, { backgroundColor: statusCfg.bg }]}>
          <Text style={{ fontSize: 22 }}>{statusCfg.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.statusCardLabel}>Statut actuel</Text>
            <Text style={[s.statusCardValue, { color: statusCfg.color }]}>{statusCfg.label}</Text>
          </View>
          <Badge status={demande.status} />
        </View>
      </LinearGradient>

      {/* ── Détails ── */}
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>

        {/* Informations générales */}
        <SectionTitle label="📋  Informations" />
        <View style={s.card}>
          {demande.scheduled_date && (
            <InfoRow icon="📅" label={t("demandes.fields.date","Date")} value={formatDate(demande.scheduled_date)} />
          )}
          {demande.address && (
            <InfoRow icon="📍" label={t("demandes.fields.address","Adresse")} value={demande.address} />
          )}
          {demande.note && (
            <>
              <View style={s.separator} />
              <View style={s.noteBox}>
                <Text style={s.noteLabel}>Notes</Text>
                <Text style={s.noteText}>« {demande.note} »</Text>
              </View>
            </>
          )}
        </View>

        {/* Besoins spécifiques */}
        {Array.isArray(demande.serviceNeeds) && demande.serviceNeeds.length > 0 && (
          <>
            <SectionTitle label="🏷️  Besoins spécifiques" />
            <View style={s.needsWrap}>
              {demande.serviceNeeds.map((n: ServiceNeedRef) => (
                <View key={n.id} style={s.needTag}>
                  <Text style={s.needTagText}>{n.name}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Professionnel assigné */}
        {demande.professional?.name ? (
          <>
            <SectionTitle label="👤  Professionnel assigné" />
            <View style={s.proCard}>
              <Avatar name={demande.professional.name} size={52} colors={C.gradNavy} />
              <View style={{ flex: 1 }}>
                <Text style={s.proName}>{demande.professional.name}</Text>
                {demande.professional.rating && (
                  <Text style={s.proRating}>⭐ {demande.professional.rating} / 5.0</Text>
                )}
              </View>
              <TouchableOpacity
                style={s.contactBtn}
                onPress={() => navigation.getParent()?.navigate("ChatTab")}
              >
                <LinearGradient colors={C.gradPrimary ?? [C.primary, C.primaryDark]} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={s.contactBtnGrad}>
                  <Text style={s.contactBtnText}>💬 Contacter</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={s.noPro}>
            <Text style={{ fontSize: 28, marginBottom: 8 }}>⏳</Text>
            <Text style={s.noProText}>En attente d'un professionnel...</Text>
          </View>
        )}

        {/* Actions */}
        {demande.status === "Pending" && (
          <TouchableOpacity style={s.cancelBtn} activeOpacity={0.8}>
            <Text style={s.cancelBtnText}>Annuler la demande</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  errorBox: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  errorText: { fontFamily: FONT.black, fontSize: 16, color: C.text, marginBottom: 20 },
  backBtnPlain: { backgroundColor: C.bgMuted, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 9 },
  backBtnPlainText: { fontFamily: FONT.bold, fontSize: 14, color: C.primary },

  header: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 20, overflow: "hidden" },
  blobTR: { position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: "rgba(5,196,220,0.08)" },
  headerTop: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 16 },
  backBtn:   { width: 36, height: 36, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.12)", borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", alignItems: "center", justifyContent: "center" },
  backIcon:  { fontSize: 20, color: "#fff", lineHeight: 24 },
  headerLabel: { fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.6)" },
  headerTitle: { fontFamily: FONT.black, fontSize: 18, color: "#fff" },
  urgentBadge: { backgroundColor: C.error + "25", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: C.error + "55" },
  urgentText:  { fontFamily: FONT.black, fontSize: 10, color: C.error },

  statusCard: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, padding: 14 },
  statusCardLabel:{ fontFamily: FONT.regular, fontSize: 11, color: C.textMed },
  statusCardValue:{ fontFamily: FONT.black, fontSize: 15 },

  body: { padding: 16, paddingBottom: 40 },

  sectionTitle: { fontFamily: FONT.black, fontSize: 13, color: C.secondary, marginBottom: 10, marginTop: 4 },

  card: { backgroundColor: C.white, borderRadius: 16, padding: 4, marginBottom: 16, borderWidth: 1, borderColor: C.border, shadowColor: "#001551", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  infoRow:     { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  infoIconWrap:{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.bgMuted, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  infoLabel:   { fontFamily: FONT.bold, fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5 },
  infoValue:   { fontFamily: FONT.bold, fontSize: 13, color: C.text, marginTop: 2 },
  separator:   { height: 1, backgroundColor: C.border, marginHorizontal: 12 },

  noteBox:   { padding: 12 },
  noteLabel: { fontFamily: FONT.bold, fontSize: 11, color: C.muted, textTransform: "uppercase", marginBottom: 6 },
  noteText:  { fontFamily: FONT.regular, fontSize: 13, color: C.text, fontStyle: "italic", lineHeight: 20, backgroundColor: C.bg, borderRadius: 10, padding: 10 },

  needsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  needTag:   { backgroundColor: C.primary + "12", borderWidth: 1, borderColor: C.primary + "30", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7 },
  needTagText: { fontFamily: FONT.bold, fontSize: 12, color: C.primary },

  proCard:   { backgroundColor: C.white, borderRadius: 16, padding: 16, flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  proName:   { fontFamily: FONT.black, fontSize: 14, color: C.text },
  proRating: { fontFamily: FONT.regular, fontSize: 12, color: C.primary, marginTop: 3 },
  contactBtn:    { borderRadius: 10, overflow: "hidden", flexShrink: 0 },
  contactBtnGrad:{ paddingHorizontal: 14, paddingVertical: 9 },
  contactBtnText:{ fontFamily: FONT.bold, fontSize: 12, color: "#fff" },

  noPro:   { backgroundColor: C.bgMuted, borderRadius: 16, padding: 20, alignItems: "center", marginBottom: 16 },
  noProText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted },

  cancelBtn: { backgroundColor: C.errorBg, borderWidth: 1.5, borderColor: C.error + "55", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  cancelBtnText: { fontFamily: FONT.black, fontSize: 14, color: C.error },
});
