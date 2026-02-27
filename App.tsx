import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./src/app/store";
import RootNavigation from "./src/navigation/RootNavigator";
import { setupI18n } from "./src/i18n/i18n";
import Toast from "react-native-toast-message";
import { View, ActivityIndicator } from "react-native";
import { colors } from "./src/theme/colors";

export default function App() {
  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    setupI18n().then(() => setI18nReady(true));
  }, []);

  if (!i18nReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.navy }}>
        <ActivityIndicator color={colors.cyan} size="large" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <RootNavigation />
      <Toast />
    </Provider>
  );
}
