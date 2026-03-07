import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { C, FONT } from "../../theme/colors";
import type { DemandesStackParamList } from "../types";
import { MyDemandesScreen } from "../../features/demandes/screens/MyDemandesScreen";
import { DemandeDetailScreen } from "../../features/demandes/screens/DemandeDetailScreen";

const Stack = createNativeStackNavigator<DemandesStackParamList>();

export default function DemandesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: C.bg },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="MyDemandes" component={MyDemandesScreen} />
      <Stack.Screen name="DemandeDetail" component={DemandeDetailScreen} />
    </Stack.Navigator>
  );
}
