import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View, Pressable, TextInput } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchDemandes } from "../demandesSlice";
import { Loader } from "../../../ui/components/Loader";
import { ErrorState } from "../../../ui/components/ErrorState";
import { Card } from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";

export function MyDemandesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((s) => s.demandes);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"ALL" | "Pending" | "Approved" | "Completed">("ALL");

  useEffect(() => {
    dispatch(fetchDemandes());
  }, [dispatch]);

  const filtered = useMemo(() => {
    let arr = list;
    if (status !== "ALL") arr = arr.filter((d) => d.status === status);
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter((d) => {
        const st = typeof d.serviceType === "string" ? d.serviceType : d.serviceType?.name ?? "";
        return (
          String(st).toLowerCase().includes(q) ||
          String(d.address ?? "").toLowerCase().includes(q) ||
          String(d.note ?? "").toLowerCase().includes(q) ||
          String(d.professional?.name ?? "").toLowerCase().includes(q)
        );
      });
    }
    return arr;
  }, [list, status, query]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={() => dispatch(fetchDemandes())} />;

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher..."
        style={{ borderWidth: 1, borderRadius: 12, padding: 10, marginBottom: 10 }}
      />

      <View style={{ flexDirection: "row", gap: 8, marginBottom: 10 }}>
        {(["ALL", "Pending", "Approved", "Completed"] as const).map((s) => (
          <Pressable key={s} onPress={() => setStatus(s)} style={{ padding: 8, borderWidth: 1, borderRadius: 10 }}>
            <Text style={{ fontWeight: status === s ? "900" : "500" }}>{s}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ marginBottom: 8, fontWeight: "800" }}>{filtered.length} demande(s)</Text>

      <FlatList
        data={filtered}
        keyExtractor={(it) => String(it.id)}
        ListEmptyComponent={
          <View style={{ padding: 20 }}>
            <Text>Vous n’avez pas encore de demandes.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const serviceName = typeof item.serviceType === "string" ? item.serviceType : item.serviceType?.name ?? "Service";
          return (
            <Pressable onPress={() => navigation.navigate("DemandeDetail", { id: item.id })}>
              <Card>
                <Text style={{ fontWeight: "900", fontSize: 16 }}>{serviceName}</Text>
                <Text>Statut: {item.status}</Text>
                {!!item.isUrgent && <Text style={{ color: "red", fontWeight: "900" }}>URGENT</Text>}
                {!!item.scheduled_date && <Text>Date: {formatDateShort(item.scheduled_date)}</Text>}
                {!!item.address && <Text>Adresse: {item.address}</Text>}
              </Card>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
