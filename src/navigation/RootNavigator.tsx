import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { bootstrapAuth } from "../features/auth/authSlice";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";

export default function RootNavigator() {
  const dispatch = useAppDispatch();
  const { token, bootstrapped } = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  if (!bootstrapped) return null;

  return <NavigationContainer>{token ? <MainTabs /> : <AuthStack />}</NavigationContainer>;
}
