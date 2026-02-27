import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "./AppButton";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { typography } from "../../theme/typography";

type Props = { message?: string; onRetry?: () => void; retryLabel?: string };

export function ErrorState({
  message = "Une erreur est survenue.",
  onRetry,
  retryLabel = "Réessayer",
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <AppButton
          label={retryLabel}
          onPress={onRetry}
          variant="outline"
          fullWidth={false}
          style={{ marginTop: spacing.md }}
        />
      )}
    </View>
  );
}

export default ErrorState;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: spacing.xl },
  icon:      { fontSize: 40, marginBottom: spacing.md },
  message:   { ...typography.body, color: colors.textMuted, textAlign: "center" },
});
