import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { C } from "../../theme/colors";
import NewRequestScreen from "../../features/services/screens/NewRequestScreen";


const Stack = createNativeStackNavigator();

export default function NewRequestStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: C.bg },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="NewRequest" component={NewRequestScreen} />
    </Stack.Navigator>
  );
}
