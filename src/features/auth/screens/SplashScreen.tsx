import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors } from "../../../theme/colors";

/**
 * Écran de splash purement visuel.
 * La logique de redirection (auth vs main) est gérée dans RootNavigator.
 */
export function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CareUp</Text>
      <Text style={styles.tagline}>Vos soins à domicile, simplement.</Text>
      <ActivityIndicator color={colors.cyan} size="large" style={{ marginTop: 40 }} />
    </View>
  );
}

export default SplashScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy, justifyContent: "center", alignItems: "center" },
  logo:      { fontSize: 42, fontWeight: "800", color: colors.white, letterSpacing: 1, marginBottom: 8 },
  tagline:   { fontSize: 15, color: colors.cyan, textAlign: "center" },
});
