import React, { ReactNode } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { C, FONT } from '../../theme/colors';


type BtnVariant = 'primary' | 'outline' | 'danger' | 'ghost';
type BtnSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: BtnVariant;
  size?: BtnSize;
  full?: boolean;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export default function AppButton({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  full = false,
  icon,
  loading = false,
  disabled,
  style,
}: AppButtonProps) {
  const pad: [number, number] = { sm: [7, 14], md: [12, 20], lg: [15, 24] }[size] as [number, number];
  const fs: number = { sm: 11, md: 13, lg: 15 }[size];
  const isDisabled = disabled || loading;

  const inner = (
    <View style={s.row}>
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? '#fff' : C.primary} />
      ) : (
        <>
          {icon && <Text style={[s.icon, { fontSize: fs }]}>{icon}</Text>}
          <Text style={[s.txt, { fontSize: fs }, styles[variant].txt]}>{children}</Text>
        </>
      )}
    </View>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={{ width: full ? '100%' : undefined, opacity: isDisabled ? 0.6 : 1 }}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={C.gradPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[s.base, { paddingVertical: pad[0], paddingHorizontal: pad[1] }, C.shadowSm, style]}
        >
          {inner}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[s.base, { paddingVertical: pad[0], paddingHorizontal: pad[1] }, styles[variant].container, full && { width: '100%' }, isDisabled && { opacity: 0.6 }, style]}
    >
      {inner}
    </TouchableOpacity>
  );
}

const styles: Record<BtnVariant, { container?: ViewStyle; txt: TextStyle }> = {
  outline: {
    container: { backgroundColor: 'transparent', borderWidth: 2, borderColor: C.primary },
    txt: { color: C.primary },
  },
  danger: {
    container: { backgroundColor: C.errorBg, borderWidth: 1.5, borderColor: C.error + '55' },
    txt: { color: C.error },
  },
  ghost: {
    container: { backgroundColor: C.bgMuted },
    txt: { color: C.textMed },
  },
  primary: {
    container: {}, // déjà géré avec LinearGradient
    txt: { color: '#fff' },
  },
};

const s = StyleSheet.create({
  base: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  txt: {
    fontFamily: FONT.bold,
    fontWeight: '700',
  },
  icon: {
    lineHeight: 22,
  },
});