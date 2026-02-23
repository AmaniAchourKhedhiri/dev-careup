import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "./types";
import MyDemandesScreen from "../features/auth/demandes/screens/MyDemandesScreen";
import DiscussionsScreen from "../features/auth/discussion/screens/DiscussionsScreen";
import ProfileScreen from "../features/auth/profile/screens/ProfileScreen";
import ServiceTypesScreen from "../features/auth/services/screens/ServiceTypesScreen";



const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator>
      {/* ✅ si tu as HomeScreen, garde HomeScreen, sinon remplace par ServiceTypesScreen */}
      <Tab.Screen name="Home" component={ServiceTypesScreen} options={{ title: "Accueil" }} />

      <Tab.Screen name="MyDemandes" component={MyDemandesScreen} options={{ title: "Demandes" }} />
      <Tab.Screen name="NewDemande" component={MyDemandesScreen} options={{ title: "Nouvelle" }} />
      <Tab.Screen name="Discussions" component={DiscussionsScreen} options={{ title: "Discussions" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Profil" }} />
    </Tab.Navigator>
  );
}
