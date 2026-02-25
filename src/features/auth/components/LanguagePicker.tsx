import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { changeLanguage, AppLanguage } from "../../../i18n/i18n";
import { colors } from "../../../theme/colors";
import { spacing, radius } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

const LANGS: { code: AppLanguage; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "ar", label: "ع" },
  { code: "en", label: "EN" },
];

export default function LanguagePicker() {
  const { i18n } = useTranslation();
  const current = i18n.language as AppLanguage;
  return (
    <View style={styles.row}>
      {LANGS.map(({ code, label }) => {
        const active = current === code;
        return (
          <TouchableOpacity key={code} onPress={() => changeLanguage(code)}
            style={[styles.btn, active && styles.btnActive]}>
            <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row:         { flexDirection: "row", gap: spacing.xs, justifyContent: "center" },
  btn:         { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, borderRadius: radius.full, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.white },
  btnActive:   { backgroundColor: colors.navy, borderColor: colors.navy },
  label:       { ...typography.caption, color: colors.textMuted, fontWeight: "600" },
  labelActive: { color: colors.white },
});