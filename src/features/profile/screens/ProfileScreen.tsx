import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { logout } from "../../auth/authSlice";
import { Card, Badge } from "../../../ui/components/Card";
import { C, FONT } from "../../../theme/colors";

type TabId = "info" | "eval" | "claim" | "history";

const EVALS = [
  { name: "Dr. Sonia Mâali", spec: "Infirmière",      date: "12 Jan", rating: 5, comment: "Très professionnelle, douce et attentionnée. Je recommande vivement !", status: "publié" },
  { name: "Karim Belhadj",   spec: "Kinésithérapeute", date: "05 Jan", rating: 4, comment: "Bon suivi, ponctuel. Séances efficaces.", status: "publié" },
];
const CLAIMS = [
  { title: "Retard du professionnel",  status: "Résolu",     date: "08 Jan", extract: "Le professionnel est arrivé avec 45 min de retard sans prévenir..." },
  { title: "Facturation incorrecte",   status: "En attente", date: "15 Jan", extract: "Le montant facturé ne correspond pas au devis initial..." },
];
const HISTORY = [
  { date: "15 Jan", service: "Kinésithérapie",   pro: "Karim B.",    type: "Domicile" },
  { date: "08 Jan", service: "Soins infirmiers", pro: "Dr. Sonia M.", type: "Domicile" },
  { date: "22 Déc", service: "Aide-soignant",    pro: "Mohamed A.",  type: "Domicile" },
  { date: "14 Déc", service: "Soins infirmiers", pro: "Dr. Sonia M.", type: "Domicile" },
];

export default function ProfileScreen({ navigation }: any) {
  const { t }      = useTranslation();
  const dispatch   = useAppDispatch();
  const { user }   = useAppSelector((s) => s.auth);
  const [tab, setTab] = useState<TabId>("info");

  const name = user?.name ?? `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();

  const TABS: { id: TabId; label: string }[] = [
    { id: "info",    label: "👤 Infos"  },
    { id: "eval",    label: "⭐ Éval."  },
    { id: "claim",   label: "📩 Récl."  },
    { id: "history", label: "📋 Histo." },
  ];

  const FIELDS = [
    { label: "Nom complet",  value: name,              icon: "👤" },
    { label: "Email",        value: user?.email ?? "", icon: "✉️" },
    { label: "Téléphone",    value: user?.phone ?? "", icon: "📱" },
    { label: "Gouvernorat",  value: user?.governorate ?? "", icon: "🏙️" },
    { label: "Délégation",   value: user?.delegation  ?? "", icon: "📍" },
  ];

  const handleLogout = () => { dispatch(logout()); };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Header navy ── */}
      <LinearGradient colors={C.gradNavy} start={{ x:0, y:0 }} end={{ x:0.6, y:1 }} style={s.header}>
        <View style={s.blobTR} />
        <View style={s.headerRow}>
          {/* Avatar */}
          <View style={s.avatarWrap}>
            <View style={s.avatarCircle}>
              <Text style={s.avatarInitials}>
                {name.split(" ").slice(0,2).map((w: string) => w[0]).join("").toUpperCase() || "?"}
              </Text>
            </View>
            <TouchableOpacity style={s.editAvatarBtn}>
              <Text style={{ fontSize: 11 }}>✏️</Text>
            </TouchableOpacity>
          </View>
          {/* Info */}
          <View style={{ flex: 1 }}>
            <Text style={s.profileName}>{name || "Utilisateur"}</Text>
            <Text style={s.profileRole}>
              {user?.role === "professional" ? "Professionnel" : "Patient"}
              {user?.governorate ? " · " + user.governorate : ""}
            </Text>
            <View style={s.badgesRow}>
              <View style={s.profileBadge}><Text style={s.profileBadgeText}>3 demandes</Text></View>
              <View style={s.profileBadge}><Text style={s.profileBadgeText}>5 éval.</Text></View>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* ── Tabs ── */}
      <View style={s.tabsBar}>
        {TABS.map((tb) => (
          <TouchableOpacity key={tb.id} style={s.tabBtn} onPress={() => setTab(tb.id)}>
            <Text style={[s.tabText, tab === tb.id && s.tabTextActive]}>{tb.label}</Text>
            {tab === tb.id && <View style={s.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Content ── */}
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>

        {/* ── Infos ── */}
        {tab === "info" && (
          <>
            {FIELDS.map(({ label, value, icon }) => (
              <View key={label} style={s.fieldWrap}>
                <Text style={s.fieldLabel}>{label}</Text>
                <View style={s.fieldRow}>
                  <Text style={s.fieldIcon}>{icon}</Text>
                  <TextInput
                    defaultValue={value}
                    style={s.fieldInput}
                    placeholderTextColor={C.muted}
                  />
                </View>
              </View>
            ))}
            <TouchableOpacity style={s.saveBtn} activeOpacity={0.85}>
              <LinearGradient colors={C.gradPrimary ?? [C.primary, C.primaryDark]} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={s.saveBtnGrad}>
                <Text style={s.saveBtnText}>💾  Enregistrer les modifications</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={s.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
              <Text style={s.logoutText}>🚪  {t("profile.logout", "Se déconnecter")}</Text>
            </TouchableOpacity>
          </>
        )}

        {/* ── Evaluations ── */}
        {tab === "eval" && (
          <>
            {EVALS.map((e, i) => (
              <Card key={i} style={s.evalCard}>
                <View style={s.evalTop}>
                  <View>
                    <Text style={s.evalName}>{e.name}</Text>
                    <Text style={s.evalMeta}>{e.spec} · {e.date}</Text>
                  </View>
                  <View style={s.evalStatusBadge}>
                    <Text style={s.evalStatusText}>✓ {e.status}</Text>
                  </View>
                </View>
                <Text style={s.evalStars}>{"⭐".repeat(e.rating)}</Text>
                <View style={s.noteBox}>
                  <Text style={s.noteText}>« {e.comment} »</Text>
                </View>
                <View style={s.evalActions}>
                  <TouchableOpacity style={s.outlineBtn}><Text style={s.outlineBtnText}>✏️ Modifier</Text></TouchableOpacity>
                  <TouchableOpacity style={s.dangerBtn}><Text style={s.dangerBtnText}>🗑 Supprimer</Text></TouchableOpacity>
                </View>
              </Card>
            ))}
            <TouchableOpacity style={s.saveBtn} activeOpacity={0.85}>
              <LinearGradient colors={C.gradPrimary ?? [C.primary, C.primaryDark]} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={s.saveBtnGrad}>
                <Text style={s.saveBtnText}>＋  Nouvelle évaluation</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}

        {/* ── Réclamations ── */}
        {tab === "claim" && (
          <>
            {CLAIMS.map((c, i) => (
              <Card key={i} style={s.evalCard}>
                <View style={s.evalTop}>
                  <Text style={s.evalName}>{c.title}</Text>
                  <Badge status={c.status === "Résolu" ? "Completed" : "Pending"} />
                </View>
                <Text style={s.evalMeta}>📅 {c.date}</Text>
                <View style={s.noteBox}>
                  <Text style={s.noteText}>« {c.extract} »</Text>
                </View>
                <TouchableOpacity style={[s.outlineBtn, { marginTop: 10 }]}>
                  <Text style={s.outlineBtnText}>Voir les détails →</Text>
                </TouchableOpacity>
              </Card>
            ))}
            <TouchableOpacity style={[s.saveBtn, { backgroundColor: C.secondary }]} activeOpacity={0.85}>
              <LinearGradient colors={C.gradNavy} start={{ x:0,y:0 }} end={{ x:1,y:0 }} style={s.saveBtnGrad}>
                <Text style={s.saveBtnText}>📩  Soumettre une réclamation</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}

        {/* ── Historique ── */}
        {tab === "history" && (
          <>
            {HISTORY.map((h, i) => (
              <View key={i} style={s.historyRow}>
                <View style={s.historyDate}>
                  <Text style={s.historyDateText}>{h.date}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.historyService}>{h.service}</Text>
                  <Text style={s.historyMeta}>👤 {h.pro} · 🏠 {h.type}</Text>
                </View>
                <Badge status="Completed" />
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 22, overflow: "hidden" },
  blobTR: { position: "absolute", top: -30, right: -30, width: 150, height: 150, borderRadius: 75, backgroundColor: "rgba(5,196,220,0.07)" },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 16 },

  avatarWrap:     { position: "relative" },
  avatarCircle:   { width: 68, height: 68, borderRadius: 22, backgroundColor: "rgba(5,196,220,0.2)", borderWidth: 2.5, borderColor: "rgba(5,196,220,0.5)", alignItems: "center", justifyContent: "center" },
  avatarInitials: { fontFamily: FONT.black, fontSize: 26, color: "#fff" },
  editAvatarBtn:  { position: "absolute", bottom: -2, right: -2, width: 24, height: 24, borderRadius: 8, backgroundColor: C.primary, borderWidth: 2, borderColor: "#fff", alignItems: "center", justifyContent: "center" },

  profileName:  { fontFamily: FONT.black, fontSize: 19, color: "#fff" },
  profileRole:  { fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 2 },
  badgesRow:    { flexDirection: "row", gap: 6, marginTop: 8 },
  profileBadge: { backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  profileBadgeText: { fontFamily: FONT.bold, fontSize: 11, color: "rgba(255,255,255,0.8)" },

  tabsBar: { flexDirection: "row", backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border },
  tabBtn:  { flex: 1, paddingVertical: 12, paddingBottom: 10, alignItems: "center", position: "relative" },
  tabText: { fontFamily: FONT.bold, fontSize: 11, color: C.muted },
 tabTextActive:  { fontFamily: FONT.black, color: C.primary },
  tabIndicator:   { position: "absolute", bottom: 0, left: "15%", right: "15%", height: 3, backgroundColor: C.primary, borderRadius: 2 },

  body: { padding: 16, paddingBottom: 100 },

  fieldWrap:  { marginBottom: 14 },
  fieldLabel: { fontFamily: FONT.bold, fontSize: 12, color: C.textMed, marginBottom: 5, textTransform: "uppercase" },
  fieldRow:   { flexDirection: "row", alignItems: "center", backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14 },
  fieldIcon:  { fontSize: 15, marginRight: 10 },
  fieldInput: { flex: 1, fontFamily: FONT.regular, fontSize: 14, color: C.text, paddingVertical: 13 },

  saveBtn:    { borderRadius: 14, overflow: "hidden", marginBottom: 12 },
  saveBtnGrad:{ paddingVertical: 16, alignItems: "center" },
  saveBtnText:{ fontFamily: FONT.black, fontSize: 15, color: "#fff" },
  logoutBtn:  { backgroundColor: C.errorBg, borderWidth: 1.5, borderColor: C.error + "55", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  logoutText: { fontFamily: FONT.black, fontSize: 15, color: C.error },

  evalCard:    { marginBottom: 12, padding: 16 },
  evalTop:     { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  evalName:    { fontFamily: FONT.black, fontSize: 14, color: C.text },
  evalMeta:    { fontFamily: FONT.regular, fontSize: 11, color: C.muted },
  evalStatusBadge: { backgroundColor: C.successBg, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  evalStatusText:  { fontFamily: FONT.bold, fontSize: 11, color: C.success },
  evalStars:   { fontSize: 18, marginBottom: 8 },
  evalActions: { flexDirection: "row", gap: 8, marginTop: 10 },
  outlineBtn:  { borderWidth: 1.5, borderColor: C.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  outlineBtnText: { fontFamily: FONT.bold, fontSize: 12, color: C.primary },
  dangerBtn:   { backgroundColor: C.errorBg, borderWidth: 1, borderColor: C.error + "55", borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  dangerBtnText:  { fontFamily: FONT.bold, fontSize: 12, color: C.error },

  noteBox:  { backgroundColor: C.bg, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginVertical: 6 },
  noteText: { fontFamily: FONT.regular, fontSize: 12, color: C.textMed, fontStyle: "italic" },

  historyRow: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.white, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: C.border, shadowColor: "#001551", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  historyDate: { backgroundColor: C.bgMuted, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, minWidth: 52, alignItems: "center", flexShrink: 0 },
  historyDateText: { fontFamily: FONT.black, fontSize: 11, color: C.primary },
  historyService:  { fontFamily: FONT.black, fontSize: 13, color: C.text },
  historyMeta:     { fontFamily: FONT.regular, fontSize: 11, color: C.muted },
});
