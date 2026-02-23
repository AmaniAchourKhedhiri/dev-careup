import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function WelcomeScreen() {
  const nav = useNavigation<any>();
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 16 }}>CareUp</Text>
      <TouchableOpacity onPress={() => nav.navigate("Login")} style={{ padding: 12, backgroundColor: "#111", borderRadius: 10 }}>
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "700" }}>Se connecter</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => nav.navigate("Register")} style={{ padding: 12, backgroundColor: "#eee", borderRadius: 10, marginTop: 10 }}>
        <Text style={{ textAlign: "center", fontWeight: "700" }}>S’inscrire</Text>
      </TouchableOpacity>
    </View>
  );
}
