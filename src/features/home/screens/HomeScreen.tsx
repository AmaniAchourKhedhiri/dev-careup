import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      
      {/* Titre */}
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 16 }}>
        Tableau de bord
      </Text>

      {/* Carte statistiques */}
      <View style={{
        backgroundColor: "#f2f2f2",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12
      }}>
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          📊 Statistiques
        </Text>

        <Text>Demandes en cours : 12</Text>
        <Text>Demandes terminées : 45</Text>
      </View>

      {/* Prochains rendez-vous */}
      <View style={{
        backgroundColor: "#f2f2f2",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12
      }}>
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          📅 Prochains rendez-vous
        </Text>

        <Text>14:30 - Consultation kiné</Text>
        <Text>Clinique Saint-Joseph</Text>
      </View>

      {/* Notifications */}
      <View style={{
        backgroundColor: "#f2f2f2",
        padding: 16,
        borderRadius: 12,
        marginBottom: 20
      }}>
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          🔔 Notifications récentes
        </Text>

        <Text>Nouvelle demande reçue</Text>
        <Text>Il y a 5 minutes</Text>
      </View>

      {/* Actions rapides */}
      <TouchableOpacity
        style={{
          backgroundColor: "#111",
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          marginBottom: 10
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          Nouvelle demande
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#eee",
          padding: 14,
          borderRadius: 10,
          alignItems: "center"
        }}
      >
        <Text style={{ fontWeight: "700" }}>
          Voir toutes mes demandes
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
