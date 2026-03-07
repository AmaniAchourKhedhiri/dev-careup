import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { C } from "../../theme/colors";
import type { ProfileStackParamList } from "../types";
import ProfileScreen from "../../features/profile/screens/ProfileScreen";

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: C.bg },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
