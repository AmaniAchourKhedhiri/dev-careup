import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Provider } from "react-redux";
import { store } from "./src/app/store";
import { setupI18n } from "./src/i18n/i18n";
import { C } from "./src/theme/colors";
import RootNavigator from "./src/navigation/RootNavigator";
import Toast from "react-native-toast-message";

export default function App() {
  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    setupI18n().then(() => setI18nReady(true));
  }, []);

  if (!i18nReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: C.secondary }}>
        <ActivityIndicator color={C.primary} size="large" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <RootNavigator />
      <Toast />
    </Provider>
  );
}
