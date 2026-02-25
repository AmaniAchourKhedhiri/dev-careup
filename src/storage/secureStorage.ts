import * as Keychain from "react-native-keychain";

const TOKEN_SERVICE = "careup.token";
const USER_SERVICE = "careup.user";

export async function setToken(token: string) {
  await Keychain.setGenericPassword("token", token, { service: TOKEN_SERVICE });
}
export async function getToken(): Promise<string | null> {
  const res = await Keychain.getGenericPassword({ service: TOKEN_SERVICE });
  return res?.password ?? null;
}
export async function clearToken() {
  await Keychain.resetGenericPassword({ service: TOKEN_SERVICE });
}

export async function setUser(user: any) {
  await Keychain.setGenericPassword("user", JSON.stringify(user ?? {}), { service: USER_SERVICE });
}
export async function getUser(): Promise<any | null> {
  const res = await Keychain.getGenericPassword({ service: USER_SERVICE });
  if (!res?.password) return null;
  try {
    return JSON.parse(res.password);
  } catch {
    return null;
  }
}
export async function clearUser() {
  await Keychain.resetGenericPassword({ service: USER_SERVICE });
}

export async function clearAuth() {
  await Promise.all([clearToken(), clearUser()]);
}