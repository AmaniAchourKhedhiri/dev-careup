import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useForm } from "react-hook-form";


import Toast from "react-native-toast-message";
import AppInput from "../../../ui/components/AppInput";
import AppButton from "../../../ui/components/AppButton";

type Form = { phone: string; subject: string; message: string };

export function ContactScreen() {
  const { setValue, watch, handleSubmit } = useForm<Form>({
    defaultValues: { phone: "", subject: "", message: "" },
  });

  const onSubmit = () => {
    Toast.show({ type: "success", text1: "Message envoyé (mock)" });
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <AppInput label="Téléphone" value={watch("phone")} onChangeText={(t) => setValue("phone", t)} keyboardType="phone-pad" />
      <AppInput label="Sujet" value={watch("subject")} onChangeText={(t) => setValue("subject", t)} />
      <AppInput label="Message" value={watch("message")} onChangeText={(t) => setValue("message", t)} multiline />

      <AppButton title="Envoyer" onPress={handleSubmit(onSubmit)} />

      <View style={{ height: 18 }} />
      <Text style={{ fontWeight: "900" }}>Coordonnées</Text>
      <Text>RUE VICTOR HIGO IMM. MAHJOUB 3EME ETAGE APP. C1 SOUSSE.</Text>
    </ScrollView>
  );
}
