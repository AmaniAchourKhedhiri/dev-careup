import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { C, FONT } from '../../theme/colors';


// ─── Types ─────────────────────────────────────────
interface AppInputProps extends TextInputProps {
  label?: string;
  icon?: string;
  required?: boolean;
  password?: boolean;
  style?: StyleProp<ViewStyle>;
}

// ─── Composant ─────────────────────────────────────
const AppInput: React.FC<AppInputProps> = ({
  label,
  placeholder,
  icon,
  value,
  onChangeText,
  required = false,
  password = false,
  keyboardType,
  multiline = false,
  numberOfLines,
  style,
  ...rest
}) => {
  const [visible, setVisible] = useState(!password);

  return (
    <View style={[s.wrapper, style]}>
      {label && (
        <Text style={s.label}>
          {label}
          {required && <Text style={{ color: C.error }}> *</Text>}
        </Text>
      )}

      <View style={s.row}>
        {icon && <Text style={s.icon}>{icon}</Text>}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={C.muted}
          secureTextEntry={!visible}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          style={[
            s.input,
            icon && { paddingLeft: 42 },
            password && { paddingRight: 44 },
            multiline && {
              height: numberOfLines ? numberOfLines * 40 : 100,
              textAlignVertical: 'top',
            },
          ]}
          {...rest}
        />

        {password && (
          <TouchableOpacity style={s.eye} onPress={() => setVisible(v => !v)}>
            <Text style={{ fontSize: 16 }}>{visible ? '👁️' : '🙈'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default AppInput;

// ─── Styles ───────────────────────────────────────
const s = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: {
    fontSize: 11,
    fontFamily: FONT.bold,
    color: C.textMed,
    marginBottom: 5,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  row: { position: 'relative', justifyContent: 'center' },
  icon: {
    position: 'absolute',
    left: 13,
    zIndex: 1,
    fontSize: 15,
  },
  input: {
    backgroundColor: C.white,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 13,
    fontFamily: FONT.regular,
    color: C.text,
  },
  eye: {
    position: 'absolute',
    right: 13,
    zIndex: 1,
  },
});