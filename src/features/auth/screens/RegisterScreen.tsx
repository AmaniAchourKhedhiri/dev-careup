import React, { useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, ScrollView, Pressable } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import DocumentPicker from "react-native-document-picker";
import type { AnyObjectSchema } from "yup";
import type { Resolver } from "react-hook-form";

import { registerPatientSchema, registerProSchema } from "../validators";
import { registerPatientApi, registerProApi } from "../authApi";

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

  firstName: string;
  lastName: string;

  fullName: string;
  profession: string;
};

type DiplomaFile = { uri: string; name: string; type: string };

export default function RegisterScreen() {
  const [mode, setMode] = useState<Mode>("patient");
  const [diplomaFile, setDiplomaFile] = useState<DiplomaFile | null>(null);

  const schema = useMemo((): AnyObjectSchema => {
    return mode === "patient" ? (registerPatientSchema as AnyObjectSchema) : (registerProSchema as AnyObjectSchema);
  }, [mode]);

  const resolver = yupResolver(schema) as unknown as Resolver<RegisterFormData>;

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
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
    reset();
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

  const Field = ({
    name,
    label,
    secureTextEntry,
    keyboardType,
  }: {
    name: keyof RegisterFormData;
    label: string;
    secureTextEntry?: boolean;
    keyboardType?: any;
  }) => (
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
            keyboardType={keyboardType}
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginTop: 6 }}
          />
        )}
      />
      {errors[name]?.message ? <Text style={{ color: "red" }}>{String(errors[name]?.message)}</Text> : null}
    </View>
  );

  const gender = watch("gender");
  const acceptTerms = watch("acceptTerms");

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>Inscription</Text>

      {/* Tabs */}
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 8 }}>
        <TouchableOpacity
          onPress={() => switchMode("patient")}
          style={{ flex: 1, padding: 12, borderRadius: 10, backgroundColor: mode === "patient" ? "#111" : "#eee" }}
        >
          <Text style={{ textAlign: "center", color: mode === "patient" ? "#fff" : "#111", fontWeight: "700" }}>
            Patient
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => switchMode("professional")}
          style={{ flex: 1, padding: 12, borderRadius: 10, backgroundColor: mode === "professional" ? "#111" : "#eee" }}
        >
          <Text style={{ textAlign: "center", color: mode === "professional" ? "#fff" : "#111", fontWeight: "700" }}>
            Professionnel
          </Text>
        </TouchableOpacity>
      </View>

      {/* Spécifiques */}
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

      {/* Communs */}
      <Field name="date_of_birth" label="Date de naissance (YYYY-MM-DD)" />
      <Field name="phone" label="Téléphone" keyboardType="phone-pad" />
      <Field name="email" label="Email" keyboardType="email-address" />
      <Field name="password" label="Mot de passe" secureTextEntry />
      <Field name="password_confirmation" label="Confirmer mot de passe" secureTextEntry />
      <Field name="governorate" label="Gouvernorat" />
      <Field name="delegation" label="Délégation" />

      {/* Gender radio */}
      <View style={{ marginTop: 12 }}>
        <Text>Genre</Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 8 }}>
          {(["MALE", "FEMALE"] as const).map((g) => {
            const active = gender === g;
            return (
              <Pressable
                key={g}
                onPress={() => setValue("gender", g, { shouldValidate: true })}
                style={{
                  padding: 10,
                  borderRadius: 10,
                  borderWidth: 1,
                  backgroundColor: active ? "#111" : "white",
                }}
              >
                <Text style={{ color: active ? "white" : "#111", fontWeight: "700" }}>
                  {g === "MALE" ? "Masculin" : "Féminin"}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {!!errors.gender?.message && <Text style={{ color: "red" }}>{String(errors.gender.message)}</Text>}
      </View>

      {/* Diplôme */}
      {mode === "professional" && (
        <View style={{ marginTop: 12 }}>
          <TouchableOpacity onPress={pickDiploma} style={{ backgroundColor: "#eee", padding: 12, borderRadius: 10, alignItems: "center" }}>
            <Text style={{ fontWeight: "700" }}>{diplomaFile ? "Changer le diplôme" : "Choisir le diplôme"}</Text>
          </TouchableOpacity>
          {diplomaFile && <Text style={{ marginTop: 6 }}>📎 {diplomaFile.name}</Text>}
        </View>
      )}

      {/* Accept terms */}
      <Pressable
        onPress={() => setValue("acceptTerms", !acceptTerms, { shouldValidate: true })}
        style={{ flexDirection: "row", alignItems: "center", marginTop: 14, gap: 10 }}
      >
        <View style={{ width: 22, height: 22, borderWidth: 1, borderRadius: 6, alignItems: "center", justifyContent: "center" }}>
          {acceptTerms ? <View style={{ width: 12, height: 12, backgroundColor: "#111", borderRadius: 3 }} /> : null}
        </View>
        <Text>J’accepte les CGU</Text>
      </Pressable>
      {!!errors.acceptTerms?.message && <Text style={{ color: "red" }}>{String(errors.acceptTerms.message)}</Text>}

      {/* Submit */}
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

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}