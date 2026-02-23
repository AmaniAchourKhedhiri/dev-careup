import * as Keychain from "react-native-keychain";

const TOKEN_SERVICE = "careup_token";
const USER_SERVICE = "careup_user";

export async function setToken(token: string) {
  await Keychain.setGenericPassword("token", token, { service: TOKEN_SERVICE });
}
export async function getToken() {
  const res = await Keychain.getGenericPassword({ service: TOKEN_SERVICE });
  return res ? res.password : null;
}
export async function clearToken() {
  await Keychain.resetGenericPassword({ service: TOKEN_SERVICE });
}

export async function setUser(user: any) {
  await Keychain.setGenericPassword("user", JSON.stringify(user), { service: USER_SERVICE });
}
export async function getUser() {
  const res = await Keychain.getGenericPassword({ service: USER_SERVICE });
  return res ? JSON.parse(res.password) : null;
}
export async function clearUser() {
  await Keychain.resetGenericPassword({ service: USER_SERVICE });
}
