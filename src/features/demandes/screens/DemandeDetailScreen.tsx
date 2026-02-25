import React from "react";
import { Text, View } from "react-native";
import { useAppSelector } from "../../../app/hooks";
import Card from "../../../ui/components/Card";


export function DemandeDetailScreen({ route }: any) {
  const { id } = route.params;
  const demande = useAppSelector((s) => s.demandes.list.find((d) => String(d.id) === String(id)));

  if (!demande) {
    return (
      <View style={{ flex: 1, padding: 20 }}>
        <Text>Demande introuvable.</Text>
      </View>
    );
  }

  const serviceName =
    typeof demande.serviceType === "string" ? demande.serviceType : demande.serviceType?.name ?? "Service";

  function formatDateShort(scheduled_date: string): React.ReactNode {
    throw new Error("Function not implemented.");
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Card>
        <Text style={{ fontSize: 18, fontWeight: "900" }}>{serviceName}</Text>
        <Text>Statut: {demande.status}</Text>
        {!!demande.scheduled_date && <Text>Date: {formatDateShort(demande.scheduled_date)}</Text>}
        {!!demande.address && <Text>Adresse: {demande.address}</Text>}
        {!!demande.note && <Text>Note: {demande.note}</Text>}
        {!!demande.professional?.name && <Text>Professionnel: {demande.professional.name}</Text>}
      </Card>
    </View>
  );
}
