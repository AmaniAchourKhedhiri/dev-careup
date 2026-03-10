import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, Image,
  StyleSheet, SafeAreaView, StatusBar, TextInput, ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Feather from "react-native-vector-icons/Feather";
import { useTranslation } from "react-i18next";
import { useAppDispatch } from "../../../app/hooks";
import { setSession } from "../authSlice";
import { loginApi } from "../authApi";
import { C, FONT } from "../../../theme/colors";

export default function LoginScreen({ navigation }: any) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError(t("auth.login.errorInvalid", "Veuillez remplir tous les champs."));
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { token, user } = await loginApi({ email, password });
      dispatch(setSession({ token, user }));
    } catch (e: any) {
      setError(
        e?.response?.data?.message ??
        t("auth.login.errorInvalid", "Email ou mot de passe incorrect")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
     <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />

      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.bg}
      >
        <View style={s.blobTR} />
        <View style={s.blobBL} />

        {/* Bouton retour — flèche seule */}
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color="#fff" />
        </TouchableOpacity>

        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Titre centré — CONNE en cyan + XION en blanc */}
          <View style={s.topSection}>
                <Text style={s.screenTitle}>{t("auth.login.title").toUpperCase()}</Text>
        </View>

          {/* ── Carte blanche ── */}
          <View style={s.card}>

            {/* Erreur */}
            {!!error && (
              <View style={s.errorBox}>
                <Text style={s.errorText}>⚠️  {error}</Text>
              </View>
            )}

            {/* Email */}
            <Text style={s.fieldLabel}>{t("auth.login.email", "Email")}</Text>
            <View style={s.inputRow}>
              <Feather name="mail" size={16} color="#aaa" style={s.inputIcon} />
              <TextInput
                style={s.input}
                value={email}
                onChangeText={setEmail}
                placeholder={t("auth.login.emailPlaceholder")}
                placeholderTextColor="#aaa"
                autoCapitalize="none"
                keyboardType="email-address"
                autoCorrect={false}
              />
            </View>

            {/* Mot de passe */}
            <Text style={s.fieldLabel}>{t("auth.login.password", "Mot de passe")}</Text>
            <View style={s.inputRow}>
              <Feather name="lock" size={16} color="#aaa" style={s.inputIcon} />
              <TextInput
                style={[s.input, { flex: 1 }]}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••••"
                placeholderTextColor="#aaa"
                secureTextEntry={!showPass}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)} style={s.eyeBtn}>
                <Feather name={showPass ? "eye" : "eye-off"} size={18} color="#aaa" />
              </TouchableOpacity>
            </View>

            {/* Mot de passe oublié — aligné à droite */}
            <TouchableOpacity style={s.forgotWrap}>
              <Text style={s.forgotText}>
                {t("auth.login.forgotPassword", "Mot de passe oublié ?")}
              </Text>
            </TouchableOpacity>

            {/* Bouton Se connecter */}
            <TouchableOpacity
              style={[s.submitBtn, loading && { opacity: 0.75 }]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={C.gradPrimary ?? [C.primary, C.primaryDark]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={s.submitGrad}
              >
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={s.submitText}>{t("auth.login.submit", "Se connecter")}</Text>}
              </LinearGradient>
            </TouchableOpacity>

            {/* Séparateur */}
            <View style={s.divider}>
              <View style={s.divLine} />
              <Text style={s.divText}>{t("auth.social.dividerOr")}</Text>
              <View style={s.divLine} />
            </View>

            {/* Google */}
            <TouchableOpacity style={s.socialBtnFull} activeOpacity={0.8}>
              <View style={s.socialCircle}>
                <Image
                  source={require("../../../../assets/social/googlee.png")}
                  style={s.socialIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.socialBtnText}>{t("auth.social.continueWithGoogle")}</Text>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity style={[s.socialBtnFull, { marginTop: 10 }]} activeOpacity={0.8}>
              <View style={s.socialCircle}>
                <Image
                  source={require("../../../../assets/social/facebook.png")}
                  style={s.socialIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.socialBtnText}>{t("auth.social.continueWithFacebook")}</Text>
            </TouchableOpacity>

            {/* Lien inscription */}
            <View style={s.bottomRow}>
              <Text style={s.bottomText}>{t("auth.login.noAccount")}  </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={s.link}>{t("auth.login.registerLink", "S'inscrire ici")}</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1 },

  bg: { flex: 1 },
  blobTR: {
    position: "absolute", top: -40, right: -40,
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: "rgba(5,196,220,0.10)",
  },
  blobBL: {
    position: "absolute", bottom: 100, left: -50,
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: "rgba(5,196,220,0.07)",
  },

  // Bouton retour
  backBtn: {
    position: "absolute",
    top: 14, left: 16,
    zIndex: 10,
    padding: 6,
  },

  scroll: { paddingTop: 70, paddingBottom: 40, paddingHorizontal: 22 },

  // Titre — centré
  topSection: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",   // ← centré
    marginBottom: 22,
  },
  titleLight: { fontFamily: FONT.black, fontSize: 36, color: "#05C4DC", letterSpacing: 1 },
  titleDark:  { fontFamily: FONT.black, fontSize: 36, color: "#ffffff",  letterSpacing: 1 },

  // Carte
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 12,
  },

  errorBox: {
    backgroundColor: "#fff0f1",
    borderWidth: 1, borderColor: "#dc354444",
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: { fontFamily: FONT.regular, fontSize: 13, color: "#dc3545" },

  fieldLabel: {
    fontFamily: FONT.bold, fontSize: 12, color: "#444",
    marginBottom: 6, marginTop: 4,
    textTransform: "uppercase", letterSpacing: 0.4,
  },
  inputRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#f6f9fb",
    borderWidth: 1.5, borderColor: "#e0edf2",
    borderRadius: 12, paddingHorizontal: 14,
    marginBottom: 14,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1, fontFamily: FONT.regular, fontSize: 14,
    color: "#222", paddingVertical: 13,
  },
  eyeBtn: { paddingHorizontal: 4 },

  forgotWrap: { alignItems: "flex-end", marginTop: -4, marginBottom: 20 },
  forgotText: { fontFamily: FONT.bold, fontSize: 12, color: C.primary },

  submitBtn:  { borderRadius: 14, overflow: "hidden", marginBottom: 20 },
  submitGrad: { paddingVertical: 15, alignItems: "center", justifyContent: "center" },
  submitText: { fontFamily: FONT.black, fontSize: 16, color: "#fff" },

  divider: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  divLine: { flex: 1, height: 1, backgroundColor: "#e8e8e8" },
  divText: { fontFamily: FONT.regular, fontSize: 12, color: "#aaa" },

  socialBtnFull: {
    flexDirection: "row", alignItems: "center",
    borderWidth: 1.5, borderColor: "#e0e0e0",
    borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16,
    backgroundColor: "#fafafa", gap: 12,
  },
  socialCircle: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: "#f0f0f0",
    alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  },
  socialIcon:    { width: 22, height: 22 },
  socialBtnText: { fontFamily: FONT.bold, fontSize: 14, color: "#333", flex: 1, textAlign: "center" },

  bottomRow:  { flexDirection: "row", justifyContent: "center", marginTop: 18 },
  bottomText: { fontFamily: FONT.regular, fontSize: 13, color: "#888" },
  link:       { fontFamily: FONT.black, fontSize: 13, color: C.primary },
  screenTitle: { fontFamily: FONT.black, fontSize: 36, color: C.white, letterSpacing: 2, textAlign: 'center' },
});
