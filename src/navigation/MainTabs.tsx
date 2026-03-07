import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C as colors } from "../theme/colors"; // Assure-toi du bon chemin

import HomeStack from "./tabs/HomeStack";
import DemandesStack from "./tabs/DemandesStack";
import NewRequestStack from "./tabs/NewRequestStack";
import ChatStack from "./tabs/ChatStack";
import ProfileStack from "./tabs/ProfileStack";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.white,
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icon = getTabIcon(route.name);
          return <Ionicons name={icon} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: "Accueil" }} />
      <Tab.Screen name="DemandesTab" component={DemandesStack} options={{ title: "Demandes" }} />
      <Tab.Screen name="ServicesTab" component={NewRequestStack} options={{ title: "Nouvelle" }} />
      <Tab.Screen name="ChatTab" component={ChatStack} options={{ title: "Discussions" }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: "Profil" }} />
    </Tab.Navigator>
  );
}

function getTabIcon(routeName: string) {
  switch (routeName) {
    case "HomeTab":
      return "home-outline";
    case "DemandesTab":
      return "list-outline";
    case "ServicesTab":
      return "add-circle-outline";
    case "ChatTab":
      return "chatbubble-ellipses-outline";
    case "ProfileTab":
      return "person-outline";
    default:
      return "ellipse-outline";
  }
}