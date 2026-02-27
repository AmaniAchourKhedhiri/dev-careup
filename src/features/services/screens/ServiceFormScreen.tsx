import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, View, Pressable, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchServiceDetail } from "../servicesSlice";
import { createDemande } from "../../demandes/demandesSlice";
import ErrorState from "../../../ui/components/ErrorState";
import Loader from "../../../ui/components/loader";
import AppInput from "../../../ui/components/AppInput";
import AppButton from "../../../ui/components/AppButton";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";

type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "date" | "time" | "radio" | "gender" | "multiselect" | "switch";
  required?: boolean;
  options?: { id: string | number; value: string; label: string }[];
  dependsOn?: { field: string; value: any }[];
};

export function ServiceFormScreen({ route, navigation }: any) {
  const { serviceId } = route.params;
  const dispatch      = useAppDispatch();
  const { selected, loadingDetail, error } = useAppSelector((s) => s.services);
  const { creating, createError }          = useAppSelector((s) => s.demandes);

  const [values, setValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    dispatch(fetchServiceDetail(serviceId));
  }, [dispatch, serviceId]);

  const fields: Field[] = useMemo(() => {
    const f = selected?.formFields ?? selected?.data?.formFields ?? [];
    return Array.isArray(f) ? f : [];
  }, [selected]);

  const serviceNeeds = useMemo(() => {
    const n = selected?.serviceNeeds ?? selected?.data?.serviceNeeds ?? [];
    return Array.isArray(n) ? n : [];
  }, [selected]);

  const isVisible = (f: Field) => {
    if (!f.dependsOn?.length) return true;
    return f.dependsOn.every(
      (c) => values[c.field] === c.value || (Array.isArray(c.value) && c.value.includes(values[c.field]))
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      if (!isVisible(f) || !f.required) continue;
      const v = values[f.name];
      const empty = v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
      if (empty) e[f.name] = `${f.label} est requis`;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) {
      Toast.show({ type: "error", text1: "Veuillez corriger les erreurs du formulaire" });
      return;
    }
    const payload = {
      serviceId,
      serviceType: selected?.name ?? selected?.data?.name ?? "",
      ...values,
    };
    const res = await dispatch(createDemande(payload));
    if (createDemande.fulfilled.match(res)) {
      Toast.show({ type: "success", text1: "Demande créée avec succès !" });
      // Remonter au tab Demandes
      navigation.getParent()?.getParent()?.navigate("DemandesTab");
    } else if (createError) {
      Toast.show({ type: "error", text1: "Erreur", text2: createError });
    }
  };

  if (loadingDetail) return <Loader label="Chargement du formulaire..." />;
  if (error)         return <ErrorState message={error} onRetry={() => dispatch(fetchServiceDetail(serviceId))} />;
  if (!selected)     return <ErrorState message="Service introuvable" />;

  const set = (k: string, v: any) => setValues((p) => ({ ...p, [k]: v }));

  const renderField = (f: Field) => {
    if (!isVisible(f)) return null;

    if (["text", "date", "time"].includes(f.type)) {
      return (
        <AppInput key={f.name} label={f.label}
          value={String(values[f.name] ?? "")}
          onChangeText={(t) => set(f.name, t)}
          error={errors[f.name]}
        />
      );
    }
    if (f.type === "textarea") {
      return (
        <AppInput key={f.name} label={f.label} multiline
          value={String(values[f.name] ?? "")}
          onChangeText={(t) => set(f.name, t)}
          error={errors[f.name]}
        />
      );
    }
    if (f.type === "switch") {
      const checked = !!values[f.name];
      return (
        <Pressable key={f.name} onPress={() => set(f.name, !checked)} style={styles.switchRow}>
          <Text style={{ fontWeight: "800", color: colors.navy }}>{f.label}</Text>
          <View style={[styles.switchTrack, checked && styles.switchTrackOn]}>
            <View style={[styles.switchThumb, checked && styles.switchThumbOn]} />
          </View>
          {!!errors[f.name] && <Text style={styles.err}>{errors[f.name]}</Text>}
        </Pressable>
      );
    }
    if (f.type === "gender") {
      const v = values[f.name] ?? "";
      return (
        <View key={f.name} style={{ marginBottom: spacing.md }}>
          <Text style={styles.fieldLabel}>{f.label}</Text>
          <View style={{ flexDirection: "row", gap: 12, marginTop: 6 }}>
            {[{ value: "MALE", label: "Masculin" }, { value: "FEMALE", label: "Féminin" }].map((opt) => (
              <Pressable key={opt.value} onPress={() => set(f.name, opt.value)}
                style={[styles.radioBtn, v === opt.value && styles.radioBtnActive]}>
                <Text style={[styles.radioText, v === opt.value && styles.radioTextActive]}>{opt.label}</Text>
              </Pressable>
            ))}
          </View>
          {!!errors[f.name] && <Text style={styles.err}>{errors[f.name]}</Text>}
        </View>
      );
    }
    if (f.type === "radio") {
      const v = values[f.name];
      return (
        <View key={f.name} style={{ marginBottom: spacing.md }}>
          <Text style={styles.fieldLabel}>{f.label}</Text>
          {(f.options ?? []).map((opt) => (
            <Pressable key={String(opt.id)} onPress={() => set(f.name, opt.value)} style={styles.radioRow}>
              <View style={[styles.radioDot, v === opt.value && styles.radioDotActive]} />
              <Text style={{ fontWeight: v === opt.value ? "700" : "400" }}>{opt.label}</Text>
            </Pressable>
          ))}
          {!!errors[f.name] && <Text style={styles.err}>{errors[f.name]}</Text>}
        </View>
      );
    }
    if (f.type === "multiselect") {
      const arr: any[] = Array.isArray(values[f.name]) ? values[f.name] : [];
      const toggle = (id: any) =>
        set(f.name, arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
      return (
        <View key={f.name} style={{ marginBottom: spacing.md }}>
          <Text style={styles.fieldLabel}>{f.label}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
            {serviceNeeds.map((n: any) => {
              const sel = arr.includes(n.id);
              return (
                <Pressable key={String(n.id)} onPress={() => toggle(n.id)}
                  style={[styles.multiChip, sel && styles.multiChipActive]}>
                  <Text style={[styles.multiChipText, sel && styles.multiChipTextActive]}>{n.name}</Text>
                </Pressable>
              );
            })}
          </View>
          {!!errors[f.name] && <Text style={styles.err}>{errors[f.name]}</Text>}
        </View>
      );
    }
    return null;
  };

  return (
    <ScrollView contentContainerStyle={{ padding: spacing.base }}>
      <Text style={styles.title}>Demande de {selected?.name ?? ""}</Text>
      {!!selected?.description && <Text style={styles.desc}>{selected.description}</Text>}

      {/* Résumé erreurs */}
      {Object.keys(errors).length > 0 && (
        <View style={styles.errSummary}>
          <Text style={{ fontWeight: "900", color: "#D9534F" }}>Veuillez corriger :</Text>
          {Object.entries(errors).map(([k, v]) => (
            <Text key={k} style={{ color: "#D9534F" }}>• {v}</Text>
          ))}
        </View>
      )}

      {fields.map(renderField)}

      <AppButton title="Envoyer la demande" onPress={submit} loading={creating} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title:            { fontSize: 18, fontWeight: "900", color: colors.navy, marginBottom: 6 },
  desc:             { color: colors.textMuted, marginBottom: spacing.md },
  fieldLabel:       { fontWeight: "700", color: colors.navy, marginBottom: 4 },
  err:              { color: "#D9534F", fontSize: 12, marginTop: 4 },
  errSummary:       { padding: 12, borderWidth: 1, borderRadius: 10, borderColor: "#D9534F", marginBottom: 12 },
  switchRow:        { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12 },
  switchTrack:      { width: 48, height: 26, borderRadius: 13, backgroundColor: "#ddd", padding: 2 },
  switchTrackOn:    { backgroundColor: colors.cyan },
  switchThumb:      { width: 22, height: 22, borderRadius: 11, backgroundColor: "#fff" },
  switchThumbOn:    { transform: [{ translateX: 22 }] },
  radioBtn:         { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 999, borderWidth: 1.5, borderColor: colors.border },
  radioBtnActive:   { backgroundColor: colors.navy, borderColor: colors.navy },
  radioText:        { fontWeight: "600", color: "#444" },
  radioTextActive:  { color: "#fff" },
  radioRow:         { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8 },
  radioDot:         { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.border },
  radioDotActive:   { backgroundColor: colors.navy, borderColor: colors.navy },
  multiChip:        { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5, borderColor: colors.border, backgroundColor: "#fff" },
  multiChipActive:  { backgroundColor: colors.navy, borderColor: colors.navy },
  multiChipText:    { fontSize: 13, color: "#444" },
  multiChipTextActive: { color: "#fff" },
});
