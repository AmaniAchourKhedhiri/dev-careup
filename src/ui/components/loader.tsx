import React from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { typography } from "../../theme/typography";

export function Loader({ label }: { label?: string }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.cyan} />
      {!!label && <Text style={styles.label}>{label}</Text>}
    </View>
  );
}

export default Loader;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  label:     { ...typography.body, color: colors.textMuted, marginTop: spacing.sm },
});
