import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../../../app/hooks";
import { colors } from "../../../theme/colors";

export default function SplashScreen() {
  const nav = useNavigation<any>();
  const { token, bootstrapped } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!bootstrapped) return;
    const t = setTimeout(() => {
      nav.reset({
        index: 0,
        routes: [{ name: token ? "MainTabs" : "AuthStack" }],
      });
    }, 500);
    return () => clearTimeout(t);
  }, [bootstrapped, token, nav]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CareUp</Text>
      <Text style={styles.tagline}>Vos soins à domicile, simplement.</Text>
      <ActivityIndicator color={colors.cyan} size="large" style={{ marginTop: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy, justifyContent: "center", alignItems: "center" },
  logo: { fontSize: 42, fontWeight: "800", color: colors.white, letterSpacing: 1, marginBottom: 8 },
  tagline: { fontSize: 15, color: colors.cyan, textAlign: "center" },
});