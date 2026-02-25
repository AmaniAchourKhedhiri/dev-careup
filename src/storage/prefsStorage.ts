import AsyncStorage from "@react-native-async-storage/async-storage";

export type AppLanguage = "fr" | "ar" | "en";

const KEY_LANG = "careup.lang";

export async function loadLanguage(): Promise<AppLanguage> {
  const v = await AsyncStorage.getItem(KEY_LANG);
  if (v === "fr" || v === "ar" || v === "en") return v;
  return "fr";
}

export async function saveLanguage(lang: AppLanguage) {
  await AsyncStorage.setItem(KEY_LANG, lang);
}