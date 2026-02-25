import React from "react";
import { Text, View } from "react-native";
import AppButton from "../../../ui/components/AppButton";
import LanguagePicker from "../components/LanguagePicker";


export function WelcomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "900", textAlign: "center" }}>CareUp</Text>
      <Text style={{ textAlign: "center", marginTop: 8, marginBottom: 20 }}>
        Plateforme de soins à domicile
      </Text>

      <AppButton title="Se connecter" onPress={() => navigation.navigate("Login")} />
      <View style={{ height: 12 }} />
      <AppButton title="S'inscrire" onPress={() => navigation.navigate("Register")} />

      <View style={{ height: 24 }} />
      <LanguagePicker />

      <View style={{ height: 20 }} />
      <AppButton title="À propos" onPress={() => navigation.navigate("About")} />
      <View style={{ height: 10 }} />
      <AppButton title="Contact" onPress={() => navigation.navigate("Contact")} />
    </View>
  );
}
