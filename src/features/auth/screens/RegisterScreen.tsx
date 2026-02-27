import React, { useMemo, useState } from "react";
import {
  View, Text, TouchableOpacity, ActivityIndicator,
  Alert, ScrollView, Pressable, StyleSheet,
} from "react-native";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
// ✅ Import correct : @react-native-documents/picker (v12) — package installé dans package.json
import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
} from "@react-native-documents/picker";
import Toast from "react-native-toast-message";
import type { AnyObjectSchema } from "yup";
import type { Resolver } from "react-hook-form";

import { registerPatientSchema, registerProSchema } from "../validators";
import { registerPatientApi, registerProApi } from "../authApi";
import AppInput from "../../../ui/components/AppInput";
import { GOVERNORATES, getDelegationsByGovernorate } from "../../../data/tunisiaGeo";
import { colors } from "../../../theme/colors";
import { spacing, radius } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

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

export function RegisterScreen({ navigation }: any) {
  const [mode, setMode] = useState<Mode>("patient");
  const [diplomaFile, setDiplomaFile] = useState<DiplomaFile | null>(null);

  const schema = useMemo(
    (): AnyObjectSchema =>
      mode === "patient"
        ? (registerPatientSchema as AnyObjectSchema)
        : (registerProSchema as AnyObjectSchema),
    [mode]
  );

  const resolver = yupResolver(schema) as unknown as Resolver<RegisterFormData>;

  const {
    control, handleSubmit, reset, setValue, watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver,
    defaultValues: {
      date_of_birth: "", phone: "", email: "",
      password: "", password_confirmation: "",
      gender: "MALE", governorate: "", delegation: "",
      acceptTerms: false, firstName: "", lastName: "",
      fullName: "", profession: "",
    },
  });

  const switchMode = (m: Mode) => { setMode(m); setDiplomaFile(null); reset(); };

  // ✅ API corrigée pour @react-native-documents/picker v12
  const pickDiploma = async () => {
    try {
      const results = await pick({
        type: [types.pdf, types.images],
        allowMultiSelection: false,
      });
      const file = results[0];
      if (file) {
        setDiplomaFile({
          uri:  file.uri,
          name: file.name ?? "diploma",
          type: file.type ?? "application/octet-stream",
        });
      }
    } catch (e: any) {
      // Annulation par l'utilisateur → on ignore silencieusement
      if (isErrorWithCode(e) && e.code === errorCodes.OPERATION_CANCELED) return;
      Alert.alert("Erreur", "Impossible de sélectionner le fichier.");
    }
  };

  const onSubmit = async (v: RegisterFormData) => {
    try {
      if (mode === "patient") {
        await registerPatientApi({
          firstName: v.firstName, lastName: v.lastName,
          date_of_birth: v.date_of_birth, phone: v.phone,
          email: v.email, password: v.password,
          password_confirmation: v.password_confirmation,
          gender: v.gender, governorate: v.governorate, delegation: v.delegation,
        });
        Toast.show({ type: "success", text1: "Inscription réussie !" });
        navigation.navigate("Login");
        return;
      }
      if (!diplomaFile) { Alert.alert("Erreur", "Le diplôme est requis."); return; }
      await registerProApi({
        fullName: v.fullName, profession: v.profession, diplomaFile,
        date_of_birth: v.date_of_birth, phone: v.phone,
        email: v.email, password: v.password,
        password_confirmation: v.password_confirmation,
        gender: v.gender, governorate: v.governorate, delegation: v.delegation,
      });
      Toast.show({ type: "success", text1: "Inscription réussie !" });
      navigation.navigate("Login");
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Erreur lors de l'inscription";
      Alert.alert("Erreur", String(msg));
    }
  };

  const gender      = watch("gender");
  const acceptTerms = watch("acceptTerms");
  const governorate = watch("governorate");
  const delegations = getDelegationsByGovernorate(governorate);

  const Field = ({ name, label, secureTextEntry, keyboardType }: {
    name: keyof RegisterFormData; label: string; secureTextEntry?: boolean; keyboardType?: any;
  }) => (
    <Controller
      control={control}
      name={name as any}
      render={({ field: { onChange, value } }) => (
        <AppInput
          label={label}
          value={String(value ?? "")}
          onChangeText={onChange}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          error={String(errors[name]?.message ?? "")}
        />
      )}
    />
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Inscription</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(["patient", "professional"] as Mode[]).map((m) => (
          <TouchableOpacity key={m} onPress={() => switchMode(m)}
            style={[styles.tab, mode === m && styles.tabActive]}>
            <Text style={[styles.tabText, mode === m && styles.tabTextActive]}>
              {m === "patient" ? "Patient" : "Professionnel"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {mode === "patient" ? (
        <>
          <Field name="firstName" label="Prénom" />
          <Field name="lastName"  label="Nom" />
        </>
      ) : (
        <>
          <Field name="fullName"  label="Nom complet" />
          <Field name="profession" label="Profession (ex: Infirmier)" />
        </>
      )}

      <Field name="date_of_birth" label="Date de naissance (YYYY-MM-DD)" />
      <Field name="phone"         label="Téléphone" keyboardType="phone-pad" />
      <Field name="email"         label="Email" keyboardType="email-address" />
      <Field name="password"      label="Mot de passe" secureTextEntry />
      <Field name="password_confirmation" label="Confirmer mot de passe" secureTextEntry />

      {/* Gouvernorat */}
      <View style={{ marginBottom: spacing.md }}>
        <Text style={styles.fieldLabel}>Gouvernorat</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
          {GOVERNORATES.map((g) => (
            <Pressable key={g.id} onPress={() => { setValue("governorate", g.id, { shouldValidate: true }); setValue("delegation", ""); }}
              style={[styles.chip, governorate === g.id && styles.chipActive]}>
              <Text style={[styles.chipText, governorate === g.id && styles.chipTextActive]}>{g.name}</Text>
            </Pressable>
          ))}
        </ScrollView>
        {!!errors.governorate?.message && <Text style={styles.err}>{String(errors.governorate.message)}</Text>}
      </View>

      {/* Délégation */}
      {governorate ? (
        <View style={{ marginBottom: spacing.md }}>
          <Text style={styles.fieldLabel}>Délégation</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            {delegations.map((d) => {
              const sel = watch("delegation") === d.id;
              return (
                <Pressable key={d.id} onPress={() => setValue("delegation", d.id, { shouldValidate: true })}
                  style={[styles.chip, sel && styles.chipActive]}>
                  <Text style={[styles.chipText, sel && styles.chipTextActive]}>{d.name}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          {!!errors.delegation?.message && <Text style={styles.err}>{String(errors.delegation.message)}</Text>}
        </View>
      ) : null}

      {/* Genre */}
      <View style={{ marginBottom: spacing.md }}>
        <Text style={styles.fieldLabel}>Genre</Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 8 }}>
          {(["MALE", "FEMALE"] as const).map((g) => (
            <Pressable key={g} onPress={() => setValue("gender", g, { shouldValidate: true })}
              style={[styles.genderBtn, gender === g && styles.genderBtnActive]}>
              <Text style={[styles.genderText, gender === g && styles.genderTextActive]}>
                {g === "MALE" ? "Masculin" : "Féminin"}
              </Text>
            </Pressable>
          ))}
        </View>
        {!!errors.gender?.message && <Text style={styles.err}>{String(errors.gender.message)}</Text>}
      </View>

      {/* Diplôme */}
      {mode === "professional" && (
        <View style={{ marginBottom: spacing.md }}>
          <TouchableOpacity onPress={pickDiploma} style={styles.uploadBtn}>
            <Text style={{ fontWeight: "700" }}>{diplomaFile ? "Changer le diplôme" : "📎 Choisir le diplôme"}</Text>
          </TouchableOpacity>
          {diplomaFile && <Text style={{ marginTop: 6 }}>✅ {diplomaFile.name}</Text>}
        </View>
      )}

      {/* CGU */}
      <Pressable onPress={() => setValue("acceptTerms", !acceptTerms, { shouldValidate: true })}
        style={{ flexDirection: "row", alignItems: "center", marginBottom: spacing.md, gap: 10 }}>
        <View style={[styles.checkbox, acceptTerms && styles.checkboxChecked]}>
          {acceptTerms && <View style={styles.checkMark} />}
        </View>
        <Text>J'accepte les{" "}
          <Text style={{ color: colors.blue, textDecorationLine: "underline" }}
            onPress={() => navigation.navigate("Cgu")}>CGU</Text>
        </Text>
      </Pressable>
      {!!errors.acceptTerms?.message && <Text style={styles.err}>{String(errors.acceptTerms.message)}</Text>}

      {/* Soumettre */}
      <TouchableOpacity onPress={handleSubmit(onSubmit)} disabled={isSubmitting}
        style={[styles.submitBtn, isSubmitting && { opacity: 0.7 }]}>
        {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>S'INSCRIRE</Text>}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

export default RegisterScreen;

const styles = StyleSheet.create({
  container:      { flexGrow: 1, padding: spacing.lg },
  title:          { ...typography.h1, color: colors.navy, marginBottom: spacing.xl, textAlign: "center" },
  tabs:           { flexDirection: "row", gap: 10, marginBottom: spacing.lg },
  tab:            { flex: 1, padding: 12, borderRadius: radius.lg, backgroundColor: "#eee", alignItems: "center" },
  tabActive:      { backgroundColor: colors.navy },
  tabText:        { fontWeight: "700", color: "#111" },
  tabTextActive:  { color: "#fff" },
  fieldLabel:     { ...typography.label, color: colors.navy },
  chip:           { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, marginRight: 8, backgroundColor: colors.white },
  chipActive:     { backgroundColor: colors.navy, borderColor: colors.navy },
  chipText:       { fontSize: 13, color: "#444" },
  chipTextActive: { color: "#fff" },
  genderBtn:      { paddingVertical: 10, paddingHorizontal: 20, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  genderBtnActive:{ backgroundColor: colors.navy, borderColor: colors.navy },
  genderText:     { fontWeight: "700", color: "#111" },
  genderTextActive: { color: "#fff" },
  uploadBtn:      { backgroundColor: "#eee", padding: 14, borderRadius: radius.md, alignItems: "center" },
  checkbox:       { width: 22, height: 22, borderWidth: 1.5, borderRadius: 5, borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  checkboxChecked:{ backgroundColor: colors.navy, borderColor: colors.navy },
  checkMark:      { width: 12, height: 12, backgroundColor: "#fff", borderRadius: 2 },
  err:            { ...typography.caption, color: "#D9534F", marginTop: 4 },
  submitBtn:      { backgroundColor: colors.navy, padding: 15, borderRadius: radius.lg, alignItems: "center", marginTop: spacing.md },
  submitText:     { ...typography.button, color: "#fff" },
});
