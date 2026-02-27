import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { colors } from "../../theme/colors";
import { spacing, radius } from "../../theme/spacing";
import { typography } from "../../theme/typography";

type Props = {
  /** Accepte title, label ou children (string) indifféremment */
  title?: string;
  label?: string;
  children?: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "outline";
  fullWidth?: boolean;
  style?: ViewStyle;
};

export function AppButton({
  title,
  label,
  children,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
  fullWidth = true,
  style,
}: Props) {
  const text = title ?? label ?? children ?? "";
  const isOutline = variant === "outline";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading || disabled}
      style={[
        styles.base,
        isOutline ? styles.outline : styles.primary,
        !fullWidth && styles.selfStart,
        (loading || disabled) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? colors.navy : colors.white} />
      ) : (
        <Text style={[styles.text, isOutline && styles.textOutline]}>{text}</Text>
      )}
    </TouchableOpacity>
  );
}

export default AppButton;

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  primary:   { backgroundColor: colors.navy },
  outline:   { backgroundColor: "transparent", borderWidth: 1.5, borderColor: colors.navy },
  selfStart: { alignSelf: "flex-start" },
  disabled:  { opacity: 0.6 },
  text:      { ...typography.button, color: colors.white },
  textOutline: { color: colors.navy },
});
