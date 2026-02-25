import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { MainTabsParamList } from "./types";
import { useTranslation } from "react-i18next";
import { HomeScreen } from "../features/services/screens/ServiceTypesScreen"; // tu peux remplacer par Home screen dédiée
import { ServicesStack } from "../features/services/screens/ServicesStack";
import { ProfileStack } from "../features/profile/screens/ProfileStack";
import { DemandesStack } from "../features/demandes/screens/DemandesStack";
import { DiscussionsStack } from "../features/auth/discussion/screens/DiscussionStack";

const Tab = createBottomTabNavigator<MainTabsParamList>();

export function MainTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: t("tabs.home") }} />
      <Tab.Screen name="DemandesTab" component={DemandesStack} options={{ title: t("tabs.demandes") }} />
      <Tab.Screen name="ServicesTab" component={ServicesStack} options={{ title: t("tabs.new") }} />
      <Tab.Screen name="DiscussionsTab" component={DiscussionsStack} options={{ title: t("tabs.discussions") }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: t("tabs.profile") }} />
    </Tab.Navigator>
  );
}
