import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../features/auth/screens/SplashScreen";
import WelcomeScreen from "../features/auth/screens/WelcomeScreen";
import LoginScreen from "../features/auth/screens/LoginScreen";
import RegisterScreen from "../features/auth/screens/RegisterScreen";
import LegalScreen from "../features/auth/screens/LegalScreen";

import AboutScreen from "../features/auth/screens/AboutScreen"; // Changé: import sans accolades
import { ContactScreen } from "../features/auth/screens/ContactScreen";
import CguScreen from "../features/auth/screens/CguScreen";


export type AuthStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  About: undefined;
  Contact: undefined;
  Cgu: undefined;
  Legal: undefined;
};

type AuthStackProps = {
  initialRouteName?: keyof AuthStackParamList;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack({ initialRouteName = "Splash" }: AuthStackProps) {
  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{ 
        headerShown: false,
        animation: 'slide_from_right', // Optionnel: ajoute une animation fluide
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Contact" component={ContactScreen} />
      <Stack.Screen name="Cgu" component={CguScreen} />
      <Stack.Screen name="Legal" component={LegalScreen} />
    </Stack.Navigator>
  );
}