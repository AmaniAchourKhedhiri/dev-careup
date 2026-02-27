import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { colors } from "../../theme/colors";
import { spacing, radius } from "../../theme/spacing";

type Props = { children: React.ReactNode; style?: ViewStyle; padded?: boolean };

export function Card({ children, style, padded = true }: Props) {
  return (
    <View style={[styles.card, padded && styles.padded, style]}>
      {children}
    </View>
  );
}

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: spacing.md,
  },
  padded: { padding: spacing.base },
});
