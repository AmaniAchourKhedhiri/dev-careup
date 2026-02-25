import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { logout } from "../../auth/authSlice";
import { Card } from "../../../ui/components/Card";
import { ProfileInfoTab } from "./ProfileInfoTab";
import { ProfileRatingsTab } from "./ProfileRatingsTab";
import { ProfileClaimsTab } from "./ProfileClaimsTab";
import { ProfileHistoryTab } from "./ProfileHistoryTab";

type Tab = "info" | "ratings" | "claims" | "history";

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const [tab, setTab] = useState<Tab>("info");

  const TabBtn = ({ id, label }: { id: Tab; label: string }) => (
    <Pressable onPress={() => setTab(id)} style={{ padding: 10, borderWidth: 1, borderRadius: 12 }}>
      <Text style={{ fontWeight: tab === id ? "900" : "500" }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Card>
        <Text style={{ fontSize: 18, fontWeight: "900" }}>{user?.name ?? "Utilisateur"}</Text>
        <Text>{user?.email ?? ""}</Text>
        <Text>{user?.role ?? ""}</Text>
      </Card>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
        <TabBtn id="info" label="Informations" />
        <TabBtn id="ratings" label="Évaluations" />
        <TabBtn id="claims" label="Réclamations" />
        <TabBtn id="history" label="Historique" />
      </View>

      {tab === "info" && <ProfileInfoTab />}
      {tab === "ratings" && <ProfileRatingsTab />}
      {tab === "claims" && <ProfileClaimsTab />}
      {tab === "history" && <ProfileHistoryTab />}

      <View style={{ height: 10 }} />
      <Pressable onPress={() => dispatch(logout())} style={{ padding: 14, borderRadius: 12, borderWidth: 1 }}>
        <Text style={{ fontWeight: "900", textAlign: "center" }}>Déconnexion</Text>
      </Pressable>
    </View>
  );
}