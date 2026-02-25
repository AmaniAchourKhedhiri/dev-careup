import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Pressable } from "react-native";

const Stack = createNativeStackNavigator();

function DemandesListScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        Mes demandes
      </Text>

      <Pressable
        onPress={() => navigation.navigate("DemandeDetails")}
        style={{
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          backgroundColor: "#111827",
        }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          Ouvrir détails (test)
        </Text>
      </Pressable>
    </View>
  );
}

function DemandeDetailsScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Détails de la demande</Text>
    </View>
  );
}

// ✅ IMPORTANT: named export (car ton import utilise { DemandesStack })
export function DemandesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="DemandesList"
        component={DemandesListScreen}
        options={{ title: "Demandes" }}
      />
      <Stack.Screen
        name="DemandeDetails"
        component={DemandeDetailsScreen}
        options={{ title: "Détails" }}
      />
    </Stack.Navigator>
  );
}