import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// ✅ 4 niveaux : screens/ → discussion/ → auth/ → features/ → src/navigation/
import type { DiscussionsStackParamList } from "../../../../navigation/types";
import { DiscussionsScreen }   from "./DiscussionsScreen";
import { ConversationScreen }  from "./ConversationScreen";

const Stack = createNativeStackNavigator<DiscussionsStackParamList>();

export function DiscussionsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen
        name="Discussions"
        component={DiscussionsScreen}
        options={{ title: "Mes Discussions" }}
      />
      <Stack.Screen
        name="Conversation"
        component={ConversationScreen}
        options={({ route }) => ({ title: (route.params as any)?.name ?? "Conversation" })}
      />
    </Stack.Navigator>
  );
}
