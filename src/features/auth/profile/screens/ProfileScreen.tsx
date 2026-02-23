import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useAppDispatch } from "../../../../app/hooks";
import { logoutSuccess } from "../../authSlice";

export default function ProfileScreen() {
  const dispatch = useAppDispatch();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Mon Profil
      </Text>

      <View style={{ backgroundColor: "#f2f2f2", padding: 14, borderRadius: 12, marginBottom: 12 }}>
        <Text style={{ fontWeight: "700" }}>Rania</Text>
        <Text style={{ color: "#666", marginTop: 4 }}>rania@test.com</Text>
      </View>

      <TouchableOpacity
        onPress={() => dispatch(logoutSuccess())}
        style={{ backgroundColor: "#111", padding: 14, borderRadius: 10, alignItems: "center" }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}
