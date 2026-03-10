import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../../../app/hooks";
import { Card, Avatar } from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";
import { C, FONT } from "../../../theme/colors";

export default function DashboardScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { user } = useAppSelector((s) => s.auth);
  const { list: demandes } = useAppSelector((s) => s.demandes);
  const [notifOpen, setNotifOpen] = useState(false);

  const active    = demandes.filter((d) => d.status === "Approved").length;
  const completed = demandes.filter((d) => d.status === "Completed").length;
  const upcoming  = demandes.filter((d) => d.status === "Pending" || d.status === "Approved");
  const name      = user?.name ?? `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();

  const NOTIFS = [
    { title: "Demande approuvée", time: "Il y a 5 min",  icon: "✅", color: C.success  },
    { title: "Nouveau message",   time: "Il y a 22 min", icon: "💬", color: C.primary  },
    { title: "Rappel RDV demain", time: "Il y a 1h",     icon: "⏰", color: C.warning  },
  ];

  const STATS = [
    { ic: "🔄", n: String(active),           label: t("dashboard.stats.active",     "En cours"),  bg: "rgba(5,196,220,0.3)"     },
    { ic: "✅", n: String(demandes.length),   label: t("dashboard.stats.appointments","Demandes"), bg: "rgba(40,167,69,0.25)"   },
    { ic: "🏁", n: String(completed),         label: t("dashboard.stats.completed",  "Terminées"), bg: "rgba(255,255,255,0.1)"  },
  ];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={() => setNotifOpen(false)}
      >
        {/* ── Header gradient ── */}
        <LinearGradient
          colors={C.gradNavy}
          start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }}
          style={s.header}
        >
          <View style={s.blobTR} />

          {/* Top row */}
          <View style={s.headerTop}>
            <View>
              <Text style={s.hello}>{t("dashboard.hello", "Bonjour")} 👋</Text>
              <Text style={s.userName}>{name || "CareUp"}</Text>
              <View style={s.roleRow}>
                <View style={s.onlineDot} />
                <Text style={s.roleText}>
                  {user?.role === "professional"
                    ? "Professionnel · " + (user?.governorate ?? "")
                    : "Patient · " + (user?.governorate ?? "")}
                </Text>
              </View>
            </View>

            {/* Cloche notifs */}
            <View>
              <TouchableOpacity
                style={s.notifBtn}
                onPress={() => setNotifOpen(!notifOpen)}
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 20 }}>🔔</Text>
              </TouchableOpacity>
              {NOTIFS.length > 0 && (
                <View style={s.notifBadge}>
                  <Text style={s.notifBadgeText}>{NOTIFS.length}</Text>
                </View>
              )}

              {/* Dropdown notifs */}
              {notifOpen && (
                <View style={s.notifDropdown}>
                  <View style={s.notifHeader}>
                    <Text style={s.notifHeaderTitle}>Notifications</Text>
                    <TouchableOpacity>
                      <Text style={s.notifHeaderAction}>Tout lire</Text>
                    </TouchableOpacity>
                  </View>
                  {NOTIFS.map((n, i) => (
                    <View key={i} style={[s.notifItem, i < NOTIFS.length - 1 && s.notifItemBorder]}>
                      <View style={[s.notifIcon, { backgroundColor: n.color + "15" }]}>
                        <Text style={{ fontSize: 16 }}>{n.icon}</Text>
                      </View>
                      <View>
                        <Text style={s.notifTitle}>{n.title}</Text>
                        <Text style={s.notifTime}>{n.time}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>

          {/* Stat cards */}
          <View style={s.statsRow}>
            {STATS.map((st) => (
              <View key={st.label} style={[s.statCard, { backgroundColor: st.bg }]}>
                <Text style={{ fontSize: 18 }}>{st.ic}</Text>
                <Text style={s.statNum}>{st.n}</Text>
                <Text style={s.statLabel}>{st.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* ── Body ── */}
        <View style={s.body} onStartShouldSetResponder={() => { setNotifOpen(false); return false; }}>

          {/* Actions rapides */}
          <View style={s.actionsGrid}>
            <TouchableOpacity
              style={s.actionPrimary}
              onPress={() => navigation.getParent()?.navigate("ServicesTab")}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={C.gradPrimary ?? [C.primary, C.primaryDark]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={s.actionPrimaryGrad}
              >
                <Text style={{ fontSize: 22, marginBottom: 4 }}>＋</Text>
                <Text style={s.actionPrimaryText}>
                  {t("dashboard.actions.newRequest", "Nouvelle demande")}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={s.actionSecondary}
              onPress={() => navigation.getParent()?.navigate("DemandesTab")}
              activeOpacity={0.85}
            >
              <Text style={{ fontSize: 22, marginBottom: 4 }}>📋</Text>
              <Text style={s.actionSecondaryText}>
                {t("dashboard.actions.myRequests", "Mes demandes")}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Prochains RDV */}
          <Card style={s.cardSection}>
            <View style={s.sectionHeader}>
              <View style={s.sectionIconWrap}>
                <Text style={{ fontSize: 16 }}>📅</Text>
              </View>
              <Text style={s.sectionTitle}>
                {t("dashboard.upcomingTitle", "Prochains rendez-vous")}
              </Text>
              <TouchableOpacity>
                <Text style={s.seeAll}>Voir tout</Text>
              </TouchableOpacity>
            </View>

            {upcoming.length === 0 ? (
              <View style={s.emptyBox}>
                <Text style={{ fontSize: 32, marginBottom: 8 }}>📅</Text>
                <Text style={s.emptyText}>
                  {t("dashboard.noAppointments", "Aucun rendez-vous à venir")}
                </Text>
              </View>
            ) : (
              upcoming.slice(0, 3).map((d, i) => {
                const name =
                  typeof d.serviceType === "string"
                    ? d.serviceType
                    : d.serviceType?.name ?? "Service";
                return (
                  <TouchableOpacity
                    key={d.id}
                    style={[s.rdvRow, i > 0 && s.rdvRowBorder]}
                    onPress={() => navigation.getParent()?.navigate("DemandesTab", { screen: "DemandeDetail", params: { id: d.id } })}
                  >
                    <View style={[s.rdvTime, { borderColor: C.primary + "30" }]}>
                      <Text style={[s.rdvTimeText, { color: C.primary }]}>
                        {d.scheduled_date ? formatDateShort(d.scheduled_date) : "—"}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.rdvTitle}>{name}</Text>
                      {!!d.address && (
                        <Text style={s.rdvMeta}>📍 {d.address}</Text>
                      )}
                    </View>
                    <View style={[s.rdvDot, { backgroundColor: d.status === "Approved" ? C.success : C.warning }]} />
                  </TouchableOpacity>
                );
              })
            )}
          </Card>

          {/* Conseil santé */}
          <LinearGradient
            colors={[C.secondary, C.secondaryMid ?? "#002177"]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={s.tipCard}
          >
            <Text style={{ fontSize: 36 }}>💡</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.tipTitle}>Conseil santé du jour</Text>
              <Text style={s.tipText}>
                Pensez à prendre vos médicaments à heure régulière pour une efficacité optimale.
              </Text>
            </View>
          </LinearGradient>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: { padding: 22, paddingTop: 22, paddingBottom: 28, position: "relative", overflow: "hidden" },
  blobTR: { position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: 90, backgroundColor: "rgba(5,196,220,0.08)" },

  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 },
  hello:     { fontFamily: FONT.regular, fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 3 },
  userName:  { fontFamily: FONT.black, fontSize: 21, color: "#fff" },
  roleRow:   { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  onlineDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: C.success },
  roleText:  { fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.5)" },

  notifBtn: { width: 42, height: 42, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.1)", borderWidth: 1, borderColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  notifBadge:     { position: "absolute", top: -3, right: -3, width: 16, height: 16, borderRadius: 8, backgroundColor: C.error, alignItems: "center", justifyContent: "center" },
  notifBadgeText: { fontFamily: FONT.black, fontSize: 10, color: "#fff" },

  notifDropdown: { position: "absolute", top: 48, right: 0, width: 270, backgroundColor: C.white, borderRadius: 16, borderWidth: 1, borderColor: C.border, zIndex: 100, overflow: "hidden", ...C.shadowMd },
  notifHeader:   { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  notifHeaderTitle: { fontFamily: FONT.black, fontSize: 13, color: C.text },
  notifHeaderAction:{ fontFamily: FONT.bold, fontSize: 11, color: C.primary },
  notifItem:   { flexDirection: "row", alignItems: "center", gap: 10, padding: "10px 16px" as any, paddingHorizontal: 16, paddingVertical: 10 },
  notifItemBorder: { borderBottomWidth: 1, borderBottomColor: C.border },
  notifIcon:   { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  notifTitle:  { fontFamily: FONT.bold, fontSize: 12, color: C.text },
  notifTime:   { fontFamily: FONT.regular, fontSize: 10, color: C.muted },

  statsRow:  { flexDirection: "row", gap: 8 },
  statCard:  { flex: 1, borderRadius: 14, padding: 12, alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.12)" },
  statNum:   { fontFamily: FONT.black, fontSize: 22, color: "#fff", marginTop: 4 },
  statLabel: { fontFamily: FONT.regular, fontSize: 10, color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: 2 },

  body: { padding: 16, paddingBottom: 100 },

  actionsGrid:     { flexDirection: "row", gap: 10, marginBottom: 14 },
  actionPrimary:   { flex: 1, borderRadius: 16, overflow: "hidden", ...C.shadowSm },
  actionPrimaryGrad:{ padding: 16, flexDirection: "column", alignItems: "flex-start", gap: 4 },
  actionPrimaryText:{ fontFamily: FONT.black, fontSize: 13, color: "#fff" },
  actionSecondary: { flex: 1, backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 16, padding: 16, alignItems: "flex-start", gap: 4, ...C.shadowSm },
  actionSecondaryText: { fontFamily: FONT.black, fontSize: 13, color: C.text },

  cardSection:  { marginBottom: 14, padding: 18 },
  sectionHeader:{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 14 },
  sectionIconWrap:{ width: 32, height: 32, borderRadius: 10, backgroundColor: C.primary + "15", alignItems: "center", justifyContent: "center" },
  sectionTitle: { flex: 1, fontFamily: FONT.black, fontSize: 15, color: C.text },
  seeAll:       { fontFamily: FONT.bold, fontSize: 12, color: C.primary },

  emptyBox:  { alignItems: "center", paddingVertical: 20 },
  emptyText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted },

  rdvRow:        { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
  rdvRowBorder:  { borderTopWidth: 1, borderTopColor: C.border },
  rdvTime:       { backgroundColor: C.primary + "12", borderWidth: 1, borderRadius: 12, padding: "8px 10px" as any, paddingHorizontal: 10, paddingVertical: 8, minWidth: 52, alignItems: "center" },
  rdvTimeText:   { fontFamily: FONT.black, fontSize: 12 },
  rdvTitle:      { fontFamily: FONT.bold, fontSize: 13, color: C.text },
  rdvMeta:       { fontFamily: FONT.regular, fontSize: 11, color: C.muted, marginTop: 2 },
  rdvDot:        { width: 10, height: 10, borderRadius: 5 },

  tipCard: { borderRadius: 20, padding: 18, flexDirection: "row", gap: 14, alignItems: "center" },
  tipTitle:{ fontFamily: FONT.black, fontSize: 13, color: "#fff", marginBottom: 4 },
  tipText: { fontFamily: FONT.regular, fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 18 },
});
