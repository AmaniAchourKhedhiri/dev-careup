import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ProfileScreen } from "./ProfileScreen";
import { ProfileStackParamList } from "../../../navigation/types";

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Mon Profil" }}
      />
    </Stack.Navigator>
  );
}
