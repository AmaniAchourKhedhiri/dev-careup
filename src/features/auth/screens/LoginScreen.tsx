import React, { useEffect } from "react";
import {
  View, Text, TouchableOpacity, ActivityIndicator,
  ScrollView, StyleSheet,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { loginThunk } from "../authSlice";
import { loginSchema } from "../validators";
import AppInput from "../../../ui/components/AppInput";
import LanguagePicker from "../components/LanguagePicker";
import { colors } from "../../../theme/colors";
import { spacing, radius } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";

type Form = { email: string; password: string };

export function LoginScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.auth);

  const { control, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: yupResolver(loginSchema) as any,
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (error) Toast.show({ type: "error", text1: "Erreur", text2: error });
  }, [error]);

  const onSubmit = async (values: Form) => {
    const res = await dispatch(loginThunk(values));
    if (loginThunk.fulfilled.match(res)) {
      Toast.show({ type: "success", text1: "Connexion réussie" });
      // La navigation est gérée par RootNavigator (changement de token)
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Connexion</Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Email"
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Mot de passe"
            value={value}
            onChangeText={onChange}
            secureTextEntry
            error={errors.password?.message}
          />
        )}
      />

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
        style={[styles.btn, loading && { opacity: 0.7 }]}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.btnText}>SE CONNECTER</Text>}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={{ marginTop: spacing.base }}
      >
        <Text style={{ textAlign: "center", color: colors.blue }}>
          Vous n'avez pas de compte ? S'inscrire
        </Text>
      </TouchableOpacity>

      <View style={{ marginTop: spacing.xl }}>
        <LanguagePicker />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", gap: spacing.base, marginTop: spacing.lg }}>
        <TouchableOpacity onPress={() => navigation.navigate("About")}>
          <Text style={{ color: colors.textMuted }}>À propos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Contact")}>
          <Text style={{ color: colors.textMuted }}>Contact</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: spacing.lg, justifyContent: "center" },
  title:     { ...typography.h1, color: colors.navy, marginBottom: spacing.xl, textAlign: "center" },
  btn: {
    backgroundColor: colors.navy,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    alignItems: "center",
    marginTop: spacing.md,
  },
  btnText:   { ...typography.button, color: "#fff" },
});
