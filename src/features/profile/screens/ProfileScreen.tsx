import React, { useState } from "react";
import { Pressable, Text, View, ScrollView, StyleSheet } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { logout } from "../../auth/authSlice";
import { Card } from "../../../ui/components/Card";
import ProfileInfoTab    from "./ProfileInfoTab";
import ProfileRatingsTab from "./ProfileRatingsTab";
import ProfileClaimsTab  from "./ProfileClaimsTab";
import ProfileHistoryTab from "./ProfileHistoryTab";
import { colors } from "../../../theme/colors";
import { spacing, radius } from "../../../theme/spacing";

type Tab = "info" | "ratings" | "claims" | "history";

const TABS: { id: Tab; label: string }[] = [
  { id: "info",    label: "Informations" },
  { id: "ratings", label: "Évaluations" },
  { id: "claims",  label: "Réclamations" },
  { id: "history", label: "Historique" },
];

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const [tab, setTab] = useState<Tab>("info");

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* En-tête profil */}
      <Card style={{ margin: spacing.base, marginBottom: 0 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(user?.name ?? "U").charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={{ fontSize: 16, fontWeight: "900", color: colors.navy }}>
              {user?.name ?? "Utilisateur"}
            </Text>
            <Text style={{ color: colors.textMuted }}>{user?.email ?? ""}</Text>
            <Text style={{ color: colors.cyan, fontWeight: "600", textTransform: "capitalize" }}>
              {user?.role ?? ""}
            </Text>
          </View>
        </View>
      </Card>

      {/* Onglets */}
      <View style={styles.tabsRow}>
        {TABS.map(({ id, label }) => (
          <Pressable
            key={id}
            onPress={() => setTab(id)}
            style={[styles.tabBtn, tab === id && styles.tabBtnActive]}
          >
            <Text style={[styles.tabLabel, tab === id && styles.tabLabelActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Contenu */}
      <ScrollView style={{ flex: 1 }}>
        {tab === "info"    && <ProfileInfoTab />}
        {tab === "ratings" && <ProfileRatingsTab />}
        {tab === "claims"  && <ProfileClaimsTab />}
        {tab === "history" && <ProfileHistoryTab />}

        {/* Déconnexion */}
        <Pressable onPress={() => dispatch(logout())} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Déconnexion</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

export default ProfileScreen;

const styles = StyleSheet.create({
  avatar:          { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.cyan, alignItems: "center", justifyContent: "center" },
  avatarText:      { color: "#fff", fontSize: 22, fontWeight: "900" },
  tabsRow:         { flexDirection: "row", flexWrap: "wrap", gap: 8, padding: spacing.base },
  tabBtn:          { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.white },
  tabBtnActive:    { backgroundColor: colors.navy, borderColor: colors.navy },
  tabLabel:        { fontSize: 13, fontWeight: "600", color: colors.textMuted },
  tabLabelActive:  { color: "#fff" },
  logoutBtn:       { margin: spacing.base, padding: 14, borderRadius: radius.lg, borderWidth: 1.5, borderColor: "#D9534F", alignItems: "center" },
  logoutText:      { fontWeight: "900", color: "#D9534F" },
});
