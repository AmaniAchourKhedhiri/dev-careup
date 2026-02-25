import { api } from "../../api/client";
import { ENDPOINTS } from "../../api/endpoints";
import { setToken, setUser } from "../../storage/secureStorage";

export async function loginApi(payload: { email: string; password: string }) {
  const res = await api.post(ENDPOINTS.login, payload);

  const token = res.data?.data?.access_token ?? res.data?.access_token;
  const user = res.data?.data?.user ?? res.data?.user;

  if (!token || !user) throw new Error("Réponse login invalide");

  await setToken(token);
  await setUser(user);

  return { token, user };
}

export type RegisterCommon = {
  date_of_birth: string;
  phone: string;
  email: string;
  password: string;
  password_confirmation: string;
  gender: "MALE" | "FEMALE";
  governorate: string;
  delegation: string;
};

export async function registerPatientApi(payload: RegisterCommon & { firstName: string; lastName: string }) {
  const form = new FormData();
  form.append("name", `${payload.firstName} ${payload.lastName}`.trim());
  form.append("date_of_birth", payload.date_of_birth);
  form.append("phone", payload.phone);
  form.append("email", payload.email);
  form.append("password", payload.password);
  form.append("password_confirmation", payload.password_confirmation);
  form.append("gender", payload.gender);
  form.append("governorate", payload.governorate);
  form.append("delegation", payload.delegation);
  form.append("role", "patient");

  const res = await api.post(ENDPOINTS.register, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function registerProApi(
  payload: RegisterCommon & {
    fullName: string;
    profession: string;
    diplomaFile: { uri: string; name: string; type: string };
  }
) {
  const form = new FormData();
  form.append("name", payload.fullName);
  form.append("date_of_birth", payload.date_of_birth);
  form.append("phone", payload.phone);
  form.append("email", payload.email);
  form.append("password", payload.password);
  form.append("password_confirmation", payload.password_confirmation);
  form.append("gender", payload.gender);
  form.append("governorate", payload.governorate);
  form.append("delegation", payload.delegation);
  form.append("role", "professional");
  form.append("profession", payload.profession);

  form.append(
    "diploma_file",
    {
      uri: payload.diplomaFile.uri,
      name: payload.diplomaFile.name,
      type: payload.diplomaFile.type,
    } as any
  );

  const res = await api.post(ENDPOINTS.register, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}