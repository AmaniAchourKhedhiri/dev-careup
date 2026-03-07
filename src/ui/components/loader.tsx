import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { C, FONT } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export function Loader({ label }: { label?: string }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={C.primary} />
      {!!label && <Text style={styles.label}>{label}</Text>}
    </View>
  );
}

export default Loader;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  label:     { fontSize: 14, fontFamily: FONT.regular, color: C.muted, marginTop: spacing.sm },
});
