import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { C, FONT } from '../../theme/colors';


// ─── TYPES ───────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

interface AvatarProps {
  name?: string;
  size?: number;
  colors?: string[];
  online?: boolean;
}

type BadgeStatus = 'Approved' | 'Pending' | 'Completed';

interface BadgeProps {
  status: BadgeStatus;
}

// ─── CARD ───────────────────────────────────────────────────────
export const Card: React.FC<CardProps> = ({ children, style }) => (
  <View style={[s.card, style]}>
    {children}
  </View>
);

// ─── AVATAR ─────────────────────────────────────────────────────
export const Avatar: React.FC<AvatarProps> = ({ name = '?', size = 40, colors, online }) => {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  const gradColors = Array.isArray(colors) ? colors : C.gradPrimary;

  return (
    <View style={{ position: 'relative', flexShrink: 0 }}>
      <LinearGradient
        colors={gradColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontFamily: FONT.extraBold, fontSize: size * 0.35 }}>
          {initials}
        </Text>
      </LinearGradient>

      {online !== undefined && (
        <View style={[
          s.onlineDot,
          {
            width:  size * 0.28,
            height: size * 0.28,
            borderRadius: size * 0.14,
            backgroundColor: online ? C.success : '#ccc',
          },
        ]} />
      )}
    </View>
  );
};

// ─── BADGE ──────────────────────────────────────────────────────
const BADGE_MAP: Record<BadgeStatus, { bg: string; color: string; label: string }> = {
  Approved:  { bg: C.successBg, color: C.success,  label: 'Approuvé'  },
  Pending:   { bg: '#fffbeb',   color: C.warning,  label: 'En attente' },
  Completed: { bg: '#f1f5f9',   color: C.muted,    label: 'Terminé'   },
};

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const style = BADGE_MAP[status] || BADGE_MAP.Pending;
  return (
    <View style={{ backgroundColor: style.bg, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ color: style.color, fontSize: 10, fontFamily: FONT.bold }}>
        {style.label}
      </Text>
    </View>
  );
};

// ─── STYLES ─────────────────────────────────────────────────────
const s = StyleSheet.create({
  card: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
    ...C.shadowCard,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    borderWidth: 2,
    borderColor: C.white,
  },
});