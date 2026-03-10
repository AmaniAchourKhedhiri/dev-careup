import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { FONT } from '../../theme/colors';


interface Props {
  text: string;
  fontSize?: number;
  colors?: string[];
}

/**
 * RainbowTitle — dégradé lettre par lettre, sans MaskedView ni dépendance native.
 * Chaque lettre reçoit une couleur interpolée entre les stops du dégradé.
 */
export default function RainbowTitle({
  text,
  fontSize = 36,
  colors = ['#05C4DC', '#0369a1', '#001551'],
}: Props) {
  const letters = text.split('');
  const total   = letters.length - 1 || 1;

  // Interpolation linéaire entre les couleurs
  const interpolate = (t: number): string => {
    const segments = colors.length - 1;
    const scaled   = t * segments;
    const idx      = Math.min(Math.floor(scaled), segments - 1);
    const local    = scaled - idx;

    const hex = (str: string, pos: number) =>
      parseInt(str.slice(pos, pos + 2), 16);

    const c1 = colors[idx];
    const c2 = colors[idx + 1];

    const r = Math.round(hex(c1, 1) + (hex(c2, 1) - hex(c1, 1)) * local);
    const g = Math.round(hex(c1, 3) + (hex(c2, 3) - hex(c1, 3)) * local);
    const b = Math.round(hex(c1, 5) + (hex(c2, 5) - hex(c1, 5)) * local);

    return `rgb(${r},${g},${b})`;
  };

  return (
    <View style={styles.row}>
      {letters.map((char, i) => (
        <Text
          key={i}
          style={[
            styles.letter,
            { fontSize, color: interpolate(i / total) },
          ]}
        >
          {char === ' ' ? '\u00A0' : char}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  letter: {
    fontFamily: FONT.black,
    letterSpacing: 1,
  },
});
