import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { DemandesStackParamList } from "../../navigation/types";
import { MyDemandesScreen }  from "./MyDemandesScreen";
import { DemandeDetailScreen } from "./DemandeDetailScreen";

const Stack = createNativeStackNavigator<DemandesStackParamList>();

export function DemandesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen
        name="MyDemandes"
        component={MyDemandesScreen}
        options={{ title: "Mes Demandes" }}
      />
      <Stack.Screen
        name="DemandeDetail"
        component={DemandeDetailScreen}
        options={{ title: "Détail de la demande" }}
      />
    </Stack.Navigator>
  );
}
