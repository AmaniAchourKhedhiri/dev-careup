import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, View, Pressable } from "react-native";

import { fetchServiceDetail } from "../servicesSlice";

import Toast from "react-native-toast-message";
import { createDemande } from "../../demandes/demandesSlice";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import ErrorState from "../../../ui/components/ErrorState";
import Loader from "../../../ui/components/loader";
import AppInput from "../../../ui/components/AppInput";
import AppButton from "../../../ui/components/AppButton";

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
  const dispatch = useAppDispatch();
  const { selected, loadingDetail, error } = useAppSelector((s) => s.services);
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

  const isVisible = (field: Field) => {
    if (!field.dependsOn || field.dependsOn.length === 0) return true;
    return field.dependsOn.every((cond) => values[cond.field] === cond.value || (Array.isArray(cond.value) && cond.value.includes(values[cond.field])));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      if (!isVisible(f)) continue;
      if (f.required) {
        const v = values[f.name];
        const empty =
          v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
        if (empty) e[f.name] = `${f.label} est requis`;
      }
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
      Toast.show({ type: "success", text1: "Demande créée avec succès" });
      navigation.navigate("MyDemandes"); // si tu veux rediriger vers demandes
    }
  };

  if (loadingDetail) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={() => dispatch(fetchServiceDetail(serviceId))} />;
  if (!selected) return <ErrorState message="Service introuvable" />;

  const set = (k: string, v: any) => setValues((p) => ({ ...p, [k]: v }));

  const renderField = (f: Field) => {
    if (!isVisible(f)) return null;

    if (f.type === "text" || f.type === "date" || f.type === "time") {
      return (
        <AppInput
          key={f.name}
          label={f.label}
          value={String(values[f.name] ?? "")}
          onChangeText={(t) => set(f.name, t)}
          error={errors[f.name]}
        />
      );
    }

    if (f.type === "textarea") {
      return (
        <AppInput
          key={f.name}
          label={f.label}
          value={String(values[f.name] ?? "")}
          onChangeText={(t) => set(f.name, t)}
          error={errors[f.name]}
          multiline
        />
      );
    }

    if (f.type === "switch") {
      const checked = !!values[f.name];
      return (
        <Pressable key={f.name} onPress={() => set(f.name, !checked)} style={{ paddingVertical: 10 }}>
          <Text style={{ fontWeight: "800" }}>{f.label}</Text>
          <Text>{checked ? "Oui" : "Non"}</Text>
          {!!errors[f.name] && <Text style={{ color: "red" }}>{errors[f.name]}</Text>}
        </Pressable>
      );
    }

    if (f.type === "gender") {
      const v = values[f.name] ?? "FEMALE";
      return (
        <View key={f.name} style={{ marginBottom: 14 }}>
          <Text style={{ fontWeight: "800", marginBottom: 6 }}>{f.label}</Text>
          <View style={{ flexDirection: "row", gap: 14 }}>
            {[
              { value: "MALE", label: "Masculin" },
              { value: "FEMALE", label: "Féminin" },
            ].map((opt) => (
              <Pressable key={opt.value} onPress={() => set(f.name, opt.value)} style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ fontWeight: v === opt.value ? "900" : "500" }}>{opt.label}</Text>
              </Pressable>
            ))}
          </View>
          {!!errors[f.name] && <Text style={{ color: "red" }}>{errors[f.name]}</Text>}
        </View>
      );
    }

    if (f.type === "radio") {
      const v = values[f.name];
      return (
        <View key={f.name} style={{ marginBottom: 14 }}>
          <Text style={{ fontWeight: "800", marginBottom: 6 }}>{f.label}</Text>
          {(f.options ?? []).map((opt) => (
            <Pressable key={String(opt.id)} onPress={() => set(f.name, opt.value)} style={{ paddingVertical: 6 }}>
              <Text style={{ fontWeight: v === opt.value ? "900" : "500" }}>{opt.label}</Text>
            </Pressable>
          ))}
          {!!errors[f.name] && <Text style={{ color: "red" }}>{errors[f.name]}</Text>}
        </View>
      );
    }

    if (f.type === "multiselect") {
      const arr: any[] = Array.isArray(values[f.name]) ? values[f.name] : [];
      const toggle = (id: any) => {
        if (arr.includes(id)) set(f.name, arr.filter((x) => x !== id));
        else set(f.name, [...arr, id]);
      };

      return (
        <View key={f.name} style={{ marginBottom: 14 }}>
          <Text style={{ fontWeight: "800", marginBottom: 6 }}>{f.label}</Text>
          {serviceNeeds.map((n: any) => (
            <Pressable key={String(n.id)} onPress={() => toggle(n.id)} style={{ paddingVertical: 6 }}>
              <Text style={{ fontWeight: arr.includes(n.id) ? "900" : "500" }}>{n.name}</Text>
            </Pressable>
          ))}
          {!!errors[f.name] && <Text style={{ color: "red" }}>{errors[f.name]}</Text>}
        </View>
      );
    }

    return null;
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "900", marginBottom: 6 }}>
        Demande de {selected?.name ?? ""}
      </Text>
      {!!selected?.description && <Text style={{ marginBottom: 14 }}>{selected.description}</Text>}

      {/* Résumé erreurs */}
      {Object.keys(errors).length > 0 ? (
        <View style={{ padding: 12, borderWidth: 1, borderRadius: 12, borderColor: "red", marginBottom: 12 }}>
          <Text style={{ fontWeight: "900", color: "red" }}>Veuillez corriger :</Text>
          {Object.entries(errors).map(([k, v]) => (
            <Text key={k} style={{ color: "red" }}>• {v}</Text>
          ))}
        </View>
      ) : null}

      {fields.map(renderField)}

      <AppButton title="Envoyer la demande" onPress={submit} />
    </ScrollView>
  );
}
