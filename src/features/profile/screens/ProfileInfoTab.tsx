import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import { useAppSelector } from "../../../app/hooks";
import AppInput from "../../../ui/components/AppInput";
import AppButton from "../../../ui/components/AppButton";
import { spacing } from "../../../theme/spacing";

export function ProfileInfoTab() {
  const user = useAppSelector((s) => s.auth.user);
  const [name,    setName]    = useState(user?.name    ?? "");
  const [email,   setEmail]   = useState(user?.email   ?? "");
  const [phone,   setPhone]   = useState(user?.phone   ?? "");
  const [address, setAddress] = useState("");

  const save = () => {
    // TODO: appel API update profil
    Toast.show({ type: "success", text1: "Profil enregistré" });
  };

  return (
    <View style={{ padding: spacing.base }}>
      <AppInput label="Nom complet"  value={name}    onChangeText={setName} />
      <AppInput label="Email"        value={email}   onChangeText={setEmail}   keyboardType="email-address" />
      <AppInput label="Téléphone"    value={phone}   onChangeText={setPhone}   keyboardType="phone-pad" />
      <AppInput label="Adresse"      value={address} onChangeText={setAddress} multiline />
      <AppButton title="Enregistrer les modifications" onPress={save} />
    </View>
  );
}

export default ProfileInfoTab;
