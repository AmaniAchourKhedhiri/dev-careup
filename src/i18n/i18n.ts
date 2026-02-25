import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { I18nManager } from "react-native";

import fr from "./fr.json";
import en from "./en.json";
import ar from "./ar.json";

import { loadLanguage, saveLanguage } from "../storage/prefsStorage";

export type AppLanguage = "fr" | "ar" | "en";

export const resources = {
  fr: { translation: fr },
  en: { translation: en },
  ar: { translation: ar },
};

export async function setupI18n() {
  const lang = await loadLanguage();
  await i18n.use(initReactI18next).init({
    resources,
    lng: lang,
    fallbackLng: "fr",
    interpolation: { escapeValue: false },
  });
  applyRTL(lang);
  return lang;
}

export function applyRTL(lang: AppLanguage) {
  const isRTL = lang === "ar";
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
  }
}

export async function changeLanguage(lang: AppLanguage) {
  await i18n.changeLanguage(lang);
  await saveLanguage(lang);
  applyRTL(lang);
}

export default i18n;