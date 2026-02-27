import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { bootstrapAuth } from "../features/auth/authSlice";
import { AuthStack } from "./AuthStack";
import { MainTabs } from "./MainTabs";
import { SplashScreen } from "../features/auth/screens/SplashScreen";
import { colors } from "../theme/colors";

export default function RootNavigation() {
  const dispatch = useAppDispatch();
  const { bootstrapped, token } = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  // Pendant le bootstrap, afficher le splash sans NavigationContainer
  // pour éviter les conflits de navigation
  if (!bootstrapped) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {token ? (
        <MainTabs />
      ) : (
        // Après bootstrap sans token → Welcome directement (pas Splash)
        <AuthStack initialRouteName="Welcome" />
      )}
    </NavigationContainer>
  );
}
