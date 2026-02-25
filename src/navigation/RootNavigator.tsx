import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { bootstrapAuth } from "../features/auth/authSlice";
import { AuthStack } from "./AuthStack";
import { MainTabs } from "./MainTabs";

export default function RootNavigation() {
  const dispatch = useAppDispatch();

  // ✅ ICI: bootstrapped (pas isBootstrapped)
  const { bootstrapped, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  if (!bootstrapped) {
    return (
      <NavigationContainer>
        <AuthStack initialRouteName="Splash" />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      {token ? <MainTabs /> : <AuthStack initialRouteName="Splash" />}
    </NavigationContainer>
  );
}