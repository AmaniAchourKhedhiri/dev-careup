import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "./types";
import WelcomeScreen from "../features/screens/WelcomeScreen";
import LoginScreen from "../features/screens/LoginScreen";
import RegisterScreen from "../features/screens/RegisterScreen";
import AboutScreen from "../features/screens/AboutScreen";
import ContactScreen from "../features/screens/ContactScreen";
import CguScreen from "../features/screens/CguScreen";


// placeholders (tu peux créer des écrans vides pour enlever le rouge)

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: "CareUp" }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Connexion" }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Inscription" }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ title: "À propos" }} />
      <Stack.Screen name="Contact" component={ContactScreen} options={{ title: "Contact" }} />
      <Stack.Screen name="CGU" component={CguScreen} options={{ title: "CGU" }} />
    </Stack.Navigator>
  );
}
