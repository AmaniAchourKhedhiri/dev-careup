import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View, Pressable, TextInput, StyleSheet } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { loadDemandes } from "../demandesSlice";      // ← correction : loadDemandes
import { Loader }      from "../../../ui/components/loader";
import { ErrorState }  from "../../../ui/components/ErrorState";
import { Card }        from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";
import AppButton from "../../../ui/components/AppButton";
import { C as colors, C } from '../../../theme/colors';
import { spacing } from "../../../theme/spacing";

const STATUS_FILTERS = ["ALL", "Pending", "Approved", "Completed"] as const;
type StatusFilter = typeof STATUS_FILTERS[number];

export function MyDemandesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((s) => s.demandes);

  const [query, setQuery]   = useState("");
  const [status, setStatus] = useState<StatusFilter>("ALL");

  useEffect(() => {
    dispatch(loadDemandes());
  }, [dispatch]);

  const filtered = useMemo(() => {
    let arr = list;
    if (status !== "ALL") arr = arr.filter((d) => d.status === status);
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter((d) => {
        const st = typeof d.serviceType === "string" ? d.serviceType : d.serviceType?.name ?? "";
        return (
          st.toLowerCase().includes(q) ||
          String(d.address ?? "").toLowerCase().includes(q) ||
          String(d.note ?? "").toLowerCase().includes(q) ||
          String(d.professional?.name ?? "").toLowerCase().includes(q)
        );
      });
    }
    return arr;
  }, [list, status, query]);

  if (loading) return <Loader label="Chargement des demandes..." />;
  if (error)   return <ErrorState message={error} onRetry={() => dispatch(loadDemandes())} />;

  return (
    <View style={{ flex: 1, padding: spacing.md }}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher..."
        style={styles.search}
      />

      {/* Filtres statut */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
        {STATUS_FILTERS.map((s) => (
          <Pressable
            key={s}
            onPress={() => setStatus(s)}
            style={[styles.filterChip, status === s && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, status === s && styles.filterTextActive]}>
              {s === "ALL" ? "Tous" : s === "Pending" ? "En attente" : s === "Approved" ? "Approuvé" : "Terminé"}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ marginBottom: 8, fontWeight: "800" }}>{filtered.length} demande(s)</Text>

      <FlatList
        data={filtered}
        keyExtractor={(it) => String(it.id)}
        ListEmptyComponent={
          <View style={{ padding: 20, alignItems: "center" }}>
            <Text style={{ color: colors.textMuted, marginBottom: 12 }}>
              {query || status !== "ALL"
                ? "Aucune demande ne correspond à vos critères."
                : "Vous n'avez pas encore de demandes."}
            </Text>
            {(query || status !== "ALL") ? (
              <AppButton
                label="Réinitialiser les filtres"
                onPress={() => { setQuery(""); setStatus("ALL"); }}
                variant="outline"
                fullWidth={false}
              />
            ) : (
              <AppButton
                label="Créer une demande"
                onPress={() => navigation.getParent()?.navigate("ServicesTab")}
                fullWidth={false}
              />
            )}
          </View>
        }
        renderItem={({ item }) => {
          const serviceName =
            typeof item.serviceType === "string"
              ? item.serviceType
              : item.serviceType?.name ?? "Service";

          const statusColor =
            item.status === "Pending"   ? "#F0A500" :
            item.status === "Approved"  ? "#27AE60" : "#888";

          return (
            <Pressable onPress={() => navigation.navigate("DemandeDetail", { id: item.id })}>
              <Card>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <Text style={{ fontWeight: "900", fontSize: 16, flex: 1 }}>{serviceName}</Text>
                  <View style={{ backgroundColor: statusColor, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 }}>
                    <Text style={{ color: "#fff", fontSize: 12, fontWeight: "700" }}>{item.status}</Text>
                  </View>
                </View>
                {item.isUrgent && (
                  <Text style={{ color: "red", fontWeight: "900", marginTop: 4 }}>⚡ URGENT</Text>
                )}
                {!!item.scheduled_date && (
                  <Text style={{ marginTop: 4, color: colors.textMuted }}>
                    📅 {formatDateShort(item.scheduled_date)}
                  </Text>
                )}
                {!!item.address && (
                  <Text style={{ marginTop: 2, color: colors.textMuted }}>📍 {item.address}</Text>
                )}
              </Card>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search:          { borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 10, marginBottom: 10 },
  filterChip:      { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: "#ddd" },
  filterChipActive:{ backgroundColor: colors.navy, borderColor: colors.navy },
  filterText:      { fontSize: 13, color: "#444" },
  filterTextActive:{ color: "#fff", fontWeight: "700" },
});
