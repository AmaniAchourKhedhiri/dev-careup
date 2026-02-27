import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "./types";

import { SplashScreen }  from "../features/auth/screens/SplashScreen";
import { WelcomeScreen } from "../features/auth/screens/WelcomeScreen";
import { LoginScreen }   from "../features/auth/screens/LoginScreen";
import { RegisterScreen } from "../features/auth/screens/RegisterScreen";
import { AboutScreen }   from "../features/auth/screens/AboutScreen";
import { ContactScreen } from "../features/auth/screens/ContactScreen";
import { CguScreen }     from "../features/auth/screens/CguScreen";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack({
  initialRouteName = "Welcome",
}: {
  initialRouteName?: keyof AuthStackParamList;
}) {
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{ headerTitleAlign: "center" }}
    >
      <Stack.Screen name="Splash"    component={SplashScreen}   options={{ headerShown: false }} />
      <Stack.Screen name="Welcome"   component={WelcomeScreen}  options={{ headerShown: false }} />
      <Stack.Screen name="Login"     component={LoginScreen}    options={{ title: "Connexion" }} />
      <Stack.Screen name="Register"  component={RegisterScreen} options={{ title: "Inscription" }} />
      <Stack.Screen name="About"     component={AboutScreen}    options={{ title: "À propos" }} />
      <Stack.Screen name="Contact"   component={ContactScreen}  options={{ title: "Contact" }} />
      <Stack.Screen name="Cgu"       component={CguScreen}      options={{ title: "CGU / Confidentialité" }} />
    </Stack.Navigator>
  );
}
