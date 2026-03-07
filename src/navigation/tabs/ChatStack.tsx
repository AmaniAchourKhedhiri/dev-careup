import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatsScreen from '../../features/auth/discussion/screens/ChatsScreen';
import { ConversationScreen } from '../../features/auth/discussion/screens/ConversationScreen';

const Stack = createNativeStackNavigator();

export default function ChatStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Chats"        component={ChatsScreen}        options={{ title: 'Discussions' }} />
      <Stack.Screen name="Conversation" component={ConversationScreen} options={{ title: 'Conversation' }} />
    </Stack.Navigator>
  );
}
