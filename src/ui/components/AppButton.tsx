import React from 'react';
import {
  TouchableOpacity, Text, View, StyleSheet,
  ActivityIndicator, ViewStyle, TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { C, FONT } from '../../theme/colors';

type Variant = 'primary' | 'outline' | 'danger' | 'ghost';

interface Props {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export default function AppButton({
  label, onPress, variant = 'primary', fullWidth = true,
  loading = false, disabled, style,
}: Props) {
  const isDisabled = disabled || loading;

  const inner = (
    <View style={s.row}>
      {loading
        ? <ActivityIndicator size="small" color={variant === 'primary' ? '#fff' : C.primary} />
        : <Text style={[s.txt, variantStyles[variant].txt]}>{label}</Text>
      }
    </View>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress} disabled={isDisabled}
        style={{ width: fullWidth ? '100%' : undefined, opacity: isDisabled ? 0.6 : 1 }}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={C.gradPrimary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={[s.base, style]}
        >
          {inner}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress} disabled={isDisabled} activeOpacity={0.8}
      style={[s.base, variantStyles[variant].container,
        fullWidth && { width: '100%' }, isDisabled && { opacity: 0.6 }, style]}
    >
      {inner}
    </TouchableOpacity>
  );
}

const variantStyles: Record<Variant, { container?: ViewStyle; txt: TextStyle }> = {
  outline: { container: { borderWidth: 2, borderColor: C.primary }, txt: { color: C.primary } },
  danger:  { container: { backgroundColor: C.errorBg, borderWidth: 1.5, borderColor: C.error + '55' }, txt: { color: C.error } },
  ghost:   { container: { backgroundColor: C.bgMuted }, txt: { color: C.textMed } },
  primary: { container: {}, txt: { color: '#fff' } },
};

const s = StyleSheet.create({
  base: { borderRadius: 12, paddingVertical: 13, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  row:  { flexDirection: 'row', alignItems: 'center', gap: 7 },
  txt:  { fontSize: 14, fontFamily: FONT.bold, fontWeight: '700' },
});
