import React from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { setAuth } from "../auth/authSlice";
import { loginApi } from "../auth/authApi";
import { loginSchema } from "../auth/validators";
import { useAppDispatch } from "../../app/hooks";


type Form = { email: string; password: string };

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: yupResolver(loginSchema) as any,
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: Form) => {
    const { token, user } = await loginApi(values);
    dispatch(setAuth({ token, user }));
    // toast: "Connexion réussie"
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 16 }}>Connexion</Text>

      <Text>Email</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginTop: 6 }}
          />
        )}
      />
      {!!errors.email && <Text style={{ color: "red" }}>{errors.email.message}</Text>}

      <Text style={{ marginTop: 12 }}>Mot de passe</Text>
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput
            secureTextEntry
            value={value}
            onChangeText={onChange}
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginTop: 6 }}
          />
        )}
      />
      {!!errors.password && <Text style={{ color: "red" }}>{errors.password.message}</Text>}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
        style={{
          marginTop: 18,
          backgroundColor: "#111",
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          opacity: isSubmitting ? 0.7 : 1,
        }}
      >
        {isSubmitting ? <ActivityIndicator /> : <Text style={{ color: "#fff", fontWeight: "700" }}>SE CONNECTER</Text>}
      </TouchableOpacity>
    </View>
  );
}
