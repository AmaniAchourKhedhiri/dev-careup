import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { MainTabsParamList } from "./types";
import { useTranslation } from "react-i18next";

// Écrans réels
import HomeScreen       from "../features/home/screens/HomeScreen";
import { DemandesStack }    from "../features/demandes/screens/DemandesStack";
import { ServicesStack }    from "../features/services/screens/ServicesStack";
import { DiscussionsStack } from "../features/auth/discussion/screens/DiscussionStack";
import { ProfileStack }     from "../features/profile/screens/ProfileStack";

const Tab = createBottomTabNavigator<MainTabsParamList>();

const ICONS: Record<string, string> = {
  HomeTab:        "🏠",
  DemandesTab:    "📋",
  ServicesTab:    "➕",
  DiscussionsTab: "💬",
  ProfileTab:     "👤",
};

export function MainTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: () => null,          // icône emoji dans le label si besoin
        tabBarLabel: () => null,         // on utilise le title défini sur chaque screen
        tabBarActiveTintColor: "#09A4F4",
        tabBarInactiveTintColor: "#6F7476",
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: t("tabs.home"), tabBarLabel: t("tabs.home") }}
      />
      <Tab.Screen
        name="DemandesTab"
        component={DemandesStack}
        options={{ title: t("tabs.demandes"), tabBarLabel: t("tabs.demandes") }}
      />
      <Tab.Screen
        name="ServicesTab"
        component={ServicesStack}
        options={{ title: t("tabs.new"), tabBarLabel: t("tabs.new") }}
      />
      <Tab.Screen
        name="DiscussionsTab"
        component={DiscussionsStack}
        options={{ title: t("tabs.discussions"), tabBarLabel: t("tabs.discussions") }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{ title: t("tabs.profile"), tabBarLabel: t("tabs.profile") }}
      />
    </Tab.Navigator>
  );
}
