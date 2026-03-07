import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { C, FONT } from "../../theme/colors";
import DashboardScreen from "../../features/home/screens/DashboardScreen";

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: C.bg },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
}
