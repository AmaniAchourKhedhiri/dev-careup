import * as Keychain from "react-native-keychain";

const TOKEN_SERVICE = "careup.token";
const USER_SERVICE = "careup.user";

/* ================= TOKEN ================= */

export async function setToken(token: string): Promise<void> {
  if (!token) return;

  await Keychain.setGenericPassword(
    "careup_token",
    token,
    {
      service: TOKEN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    }
  );
}

export async function getToken(): Promise<string | null> {
  try {
    const res = await Keychain.getGenericPassword({
      service: TOKEN_SERVICE,
    });

    if (!res) return null;

    const password = res.password;

    if (typeof password !== "string" || !password) {
      return null;
    }

    return password;
  } catch {
    return null;
  }
}

export async function clearToken(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({
      service: TOKEN_SERVICE,
    });
  } catch {}
}

/* ================= USER ================= */

export async function setUser(user: any): Promise<void> {
  if (!user) return;

  await Keychain.setGenericPassword(
    "careup_user",
    JSON.stringify(user),
    {
      service: USER_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    }
  );
}

export async function getUser(): Promise<any | null> {
  try {
    const res = await Keychain.getGenericPassword({
      service: USER_SERVICE,
    });

    if (!res) return null;

    const password = res.password;

    if (typeof password !== "string" || !password) {
      return null;
    }

    return JSON.parse(password);
  } catch {
    return null;
  }
}

export async function clearUser(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({
      service: USER_SERVICE,
    });
  } catch {}
}

/* ================= CLEAR ALL ================= */

export async function clearAuth(): Promise<void> {
  await Promise.all([
    clearToken(),
    clearUser(),
  ]);
}