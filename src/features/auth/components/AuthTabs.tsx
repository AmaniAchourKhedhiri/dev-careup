import React from "react";
import { Pressable, Text, View } from "react-native";

export function AuthTabs({
  value,
  onChange,
}: {
  value: "patient" | "professional";
  onChange: (v: "patient" | "professional") => void;
}) {
  const Tab = ({ v, label }: any) => (
    <Pressable
      onPress={() => onChange(v)}
      style={{
        flex: 1,
        padding: 12,
        borderRadius: 12,
        backgroundColor: value === v ? "#1B76FF" : "#E2E8F0",
        alignItems: "center",
      }}
    >
      <Text style={{ color: value === v ? "white" : "#0F172A", fontWeight: "800" }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
      <Tab v="patient" label="Patient" />
      <Tab v="professional" label="Professionnel" />
    </View>
  );
}
