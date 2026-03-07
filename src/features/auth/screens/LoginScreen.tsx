import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, StatusBar, ActivityIndicator, Alert,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { C, FONT } from '../../../theme/colors';

import AppInput from '../../../ui/components/AppInput';
import { loginApi } from '../authApi';
import { setSession } from '../authSlice';
import { useAppDispatch } from '../../../app/hooks';

type Props = { navigation: NativeStackNavigationProp<any> };

export default function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [email,   setEmail]   = useState('');
  const [pass,    setPass]    = useState('');
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState<{ email?: string; pass?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim())                  e.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Format d'email invalide";
    if (!pass)                          e.pass  = "Le mot de passe est requis";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await loginApi({ email: email.trim(), password: pass });
      dispatch(setSession({ token: result.token, user: result.user }));
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Email ou mot de passe incorrect';
      Alert.alert('Connexion échouée', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        <LinearGradient colors={C.gradNavy} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={s.header}>
          <View style={s.blobTR} />
          <View style={s.blobBL} />
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backIcon}>‹</Text>
          </TouchableOpacity>
         <View style={{ marginBottom: 14 }}>
  <Image
    source={require("../../../../assets/logo/logo-2.png")}
    style={{ width: 120, height: 38, resizeMode: "contain" }}
  />
</View>
          <Text style={s.title}>Connexion</Text>
          <Text style={s.subtitle}>Connectez-vous à votre espace santé</Text>
        </LinearGradient>

        <View style={s.form}>
          <AppInput
            label="Email" icon="✉️" keyboardType="email-address"
            placeholder="votre@email.com" value={email} onChangeText={setEmail}
            autoCapitalize="none" required
          />
          {errors.email && <Text style={s.errText}>{errors.email}</Text>}

          <AppInput
            label="Mot de passe" icon="🔒" placeholder="••••••••"
            value={pass} onChangeText={setPass} password required
          />
          {errors.pass && <Text style={s.errText}>{errors.pass}</Text>}

          <TouchableOpacity style={s.forgotRow}>
            <Text style={s.forgotText}>Mot de passe oublié ?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogin} disabled={loading} activeOpacity={0.85} style={{ opacity: loading ? 0.8 : 1 }}>
            <LinearGradient colors={loading ? ['#ccc', '#aaa'] : C.gradPrimary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.loginBtn}>
              {loading
                ? <ActivityIndicator size="small" color="#fff" />
                : <Text style={s.loginBtnText}>SE CONNECTER  →</Text>
              }
            </LinearGradient>
          </TouchableOpacity>

          <Text style={s.registerLink}>
            Pas de compte ?{' '}
            <Text style={{ color: C.primary, fontFamily: FONT.extraBold }} onPress={() => navigation.navigate('Register')}>
              S'inscrire
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: { borderBottomLeftRadius: 32, borderBottomRightRadius: 32, paddingTop: 40, paddingHorizontal: 24, paddingBottom: 32, overflow: 'hidden' },
  blobTR: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(5,196,220,0.08)' },
  blobBL: { position: 'absolute', bottom: -40, left: -30, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(5,196,220,0.06)' },
  backBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  backIcon: { fontSize: 22, color: '#fff', lineHeight: 26 },
  title:    { fontSize: 24, fontFamily: FONT.black, color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 13, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },
  form:     { padding: 20 },
  errText:  { fontSize: 11, color: C.error, fontFamily: FONT.regular, marginTop: -10, marginBottom: 8 },
  forgotRow: { alignItems: 'flex-end', marginTop: -4, marginBottom: 18 },
  forgotText: { fontSize: 12, fontFamily: FONT.bold, color: C.primary },
  loginBtn:  { borderRadius: 13, paddingVertical: 15, alignItems: 'center', justifyContent: 'center', shadowColor: '#05C4DC', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 8 },
  loginBtnText: { fontSize: 15, fontFamily: FONT.black, color: '#fff', letterSpacing: 0.5 },
  registerLink: { textAlign: 'center', marginTop: 20, fontSize: 13, fontFamily: FONT.regular, color: C.muted },
});
