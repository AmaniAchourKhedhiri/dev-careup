import React, { useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import DocumentPicker from "react-native-document-picker";
import type { AnyObjectSchema } from "yup";
import type { Resolver } from "react-hook-form";

import { registerPatientSchema, registerProSchema } from "../auth/validators";
import { registerPatientApi, registerProApi } from "../auth/authApi";

type Mode = "patient" | "professional";

type RegisterFormData = {
  date_of_birth: string;
  phone: string;
  email: string;
  password: string;
  password_confirmation: string;
  gender: "MALE" | "FEMALE";
  governorate: string;
  delegation: string;
  acceptTerms: boolean;

  // patient
  firstName: string;
  lastName: string;

  // pro
  fullName: string;
  profession: string;
};

type DiplomaFile = { uri: string; name: string; type: string };

type FieldProps = {
  name: keyof RegisterFormData;
  label: string;
  secureTextEntry?: boolean;
};

export default function RegisterScreen() {
  const [mode, setMode] = useState<Mode>("patient");
  const [diplomaFile, setDiplomaFile] = useState<DiplomaFile | null>(null);

  // ✅ Typage safe en TSX (pas de useMemo<...> générique)
  const schema = useMemo((): AnyObjectSchema => {
    return mode === "patient" ? (registerPatientSchema as AnyObjectSchema) : (registerProSchema as AnyObjectSchema);
  }, [mode]);

  // ✅ Resolver typé (évite rouge)
  const resolver = yupResolver(schema) as unknown as Resolver<RegisterFormData>;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver,
    defaultValues: {
      date_of_birth: "",
      phone: "",
      email: "",
      password: "",
      password_confirmation: "",
      gender: "MALE",
      governorate: "",
      delegation: "",
      acceptTerms: false,

      firstName: "",
      lastName: "",

      fullName: "",
      profession: "",
    },
  });

  const switchMode = (m: Mode) => {
    setMode(m);
    setDiplomaFile(null);
    reset(); // selon CDC: changement d’onglet réinitialise le formulaire
  };

  const pickDiploma = async () => {
    try {
      const res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
      });

      setDiplomaFile({
        uri: res.uri,
        name: res.name ?? "diploma",
        type: res.type ?? "application/octet-stream",
      });
    } catch (e: any) {
      if (DocumentPicker.isCancel(e)) return;
      Alert.alert("Erreur", "Impossible de sélectionner le fichier.");
    }
  };

  const onSubmit = async (v: RegisterFormData) => {
    try {
      if (mode === "patient") {
        await registerPatientApi({
          firstName: v.firstName,
          lastName: v.lastName,
          date_of_birth: v.date_of_birth,
          phone: v.phone,
          email: v.email,
          password: v.password,
          password_confirmation: v.password_confirmation,
          gender: v.gender,
          governorate: v.governorate,
          delegation: v.delegation,
        });

        Alert.alert("Succès", "Inscription réussie");
        return;
      }

      // professional
      if (!diplomaFile) {
        Alert.alert("Erreur", "Le diplôme est requis.");
        return;
      }

      await registerProApi({
        fullName: v.fullName,
        profession: v.profession,
        diplomaFile,
        date_of_birth: v.date_of_birth,
        phone: v.phone,
        email: v.email,
        password: v.password,
        password_confirmation: v.password_confirmation,
        gender: v.gender,
        governorate: v.governorate,
        delegation: v.delegation,
      });

      Alert.alert("Succès", "Inscription réussie");
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Erreur lors de l’inscription";
      Alert.alert("Erreur", String(msg));
    }
  };

  const Field = ({ name, label, secureTextEntry }: FieldProps) => (
    <View style={{ marginTop: 10 }}>
      <Text>{label}</Text>

      <Controller
        control={control}
        name={name as any}
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={String(value ?? "")}
            onChangeText={onChange}
            secureTextEntry={secureTextEntry}
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginTop: 6 }}
          />
        )}
      />

      {errors[name]?.message ? (
        <Text style={{ color: "red" }}>{String(errors[name]?.message)}</Text>
      ) : null}
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>Inscription</Text>

      {/* Tabs Patient/Pro */}
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 8 }}>
        <TouchableOpacity
          onPress={() => switchMode("patient")}
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 10,
            backgroundColor: mode === "patient" ? "#111" : "#eee",
          }}
        >
          <Text style={{ textAlign: "center", color: mode === "patient" ? "#fff" : "#111", fontWeight: "700" }}>
            Patient
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => switchMode("professional")}
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 10,
            backgroundColor: mode === "professional" ? "#111" : "#eee",
          }}
        >
          <Text style={{ textAlign: "center", color: mode === "professional" ? "#fff" : "#111", fontWeight: "700" }}>
            Professionnel
          </Text>
        </TouchableOpacity>
      </View>

      {/* Champs spécifiques */}
      {mode === "patient" ? (
        <>
          <Field name="firstName" label="Prénom" />
          <Field name="lastName" label="Nom" />
        </>
      ) : (
        <>
          <Field name="fullName" label="Nom complet" />
          <Field name="profession" label="Profession (ex: Infirmier)" />
        </>
      )}

      {/* Champs communs */}
      <Field name="date_of_birth" label="Date de naissance (YYYY-MM-DD)" />
      <Field name="phone" label="Téléphone" />
      <Field name="email" label="Email" />
      <Field name="password" label="Mot de passe" secureTextEntry />
      <Field name="password_confirmation" label="Confirmer mot de passe" secureTextEntry />
      <Field name="governorate" label="Gouvernorat" />
      <Field name="delegation" label="Délégation" />
      <Field name="gender" label="Genre (MALE / FEMALE)" />

      {/* Diplôme pro */}
      {mode === "professional" && (
        <View style={{ marginTop: 12 }}>
          <TouchableOpacity
            onPress={pickDiploma}
            style={{ backgroundColor: "#eee", padding: 12, borderRadius: 10, alignItems: "center" }}
          >
            <Text style={{ fontWeight: "700" }}>{diplomaFile ? "Changer le diplôme" : "Choisir le diplôme"}</Text>
          </TouchableOpacity>

          {diplomaFile && <Text style={{ marginTop: 6 }}>📎 {diplomaFile.name}</Text>}
        </View>
      )}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
        style={{
          marginTop: 18,
          backgroundColor: "#111",
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          opacity: isSubmitting ? 0.7 : 1,
        }}
      >
        {isSubmitting ? <ActivityIndicator /> : <Text style={{ color: "#fff", fontWeight: "700" }}>S’INSCRIRE</Text>}
      </TouchableOpacity>
    </View>
  );
}
