import React, { useState } from "react";
import { View, Text, TextInput, TextInputProps, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../../theme/colors";
import { spacing, radius } from "../../theme/spacing";
import { typography } from "../../theme/typography";

type Props = TextInputProps & { label: string; error?: string; required?: boolean };

export default function AppInput({ label, error, required, secureTextEntry, ...props }: Props) {
  const [hidden, setHidden] = useState(secureTextEntry ?? false);
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label}{required && <Text style={{ color: "red" }}> *</Text>}
      </Text>
      <View style={[styles.row, error ? styles.inputError : styles.inputNormal]}>
        <TextInput
          {...props}
          secureTextEntry={hidden}
          style={styles.input}
          placeholderTextColor={colors.textMuted}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidden(h => !h)} style={{ padding: spacing.xs }}>
            <Text style={{ color: colors.textMuted }}>{hidden ? "👁" : "🙈"}</Text>
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label:   { ...typography.label, color: colors.navy, marginBottom: spacing.xs },
  row:     { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderRadius: radius.md, backgroundColor: colors.white, paddingHorizontal: spacing.md },
  inputNormal: { borderColor: colors.border },
  inputError:  { borderColor: "#D9534F" },
  input:   { flex: 1, paddingVertical: spacing.md, ...typography.body, color: "#111" },
  error:   { ...typography.caption, color: "#D9534F", marginTop: 4 },
});