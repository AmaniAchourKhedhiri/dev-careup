import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ServiceTypesScreen } from "./ServiceTypesScreen";
import { ServiceFormScreen }  from "./ServiceFormScreen";
import { ServicesStackParamList } from "../../../navigation/types";

const Stack = createNativeStackNavigator<ServicesStackParamList>();

export function ServicesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen
        name="ServiceTypes"
        component={ServiceTypesScreen}
        options={{ title: "Nouvelle Demande" }}
      />
      <Stack.Screen
        name="ServiceForm"
        component={ServiceFormScreen}
        options={{ title: "Formulaire" }}
      />
    </Stack.Navigator>
  );
}
