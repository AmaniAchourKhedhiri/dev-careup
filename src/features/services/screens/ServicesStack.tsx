import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text } from "react-native";

const Stack = createNativeStackNavigator();

function ServicesHomeScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Services</Text>
    </View>
  );
}

function ServiceDetailsScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Détails Service</Text>
    </View>
  );
}

// ✅ named export (import { ServicesStack } ...)
export function ServicesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ServicesHome"
        component={ServicesHomeScreen}
        options={{ title: "Services" }}
      />
      <Stack.Screen
        name="ServiceDetails"
        component={ServiceDetailsScreen}
        options={{ title: "Détails" }}
      />
    </Stack.Navigator>
  );
}