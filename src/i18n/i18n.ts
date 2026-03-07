import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { I18nManager } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import fr from "./fr.json";
import en from "./en.json";
import ar from "./ar.json";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AppLanguage = "fr" | "ar" | "en";

const RTL_LANGUAGES: AppLanguage[] = ["ar"];
const STORAGE_KEY = "careup.lang";

// ─── Init ─────────────────────────────────────────────────────────────────────

export async function setupI18n(): Promise<void> {
  if (i18n.isInitialized) return;

  // Load saved language or default to French
  let savedLang: AppLanguage = "fr";
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "ar" || stored === "en") {
      savedLang = stored;
    }
  } catch {
    // use default
  }

  await i18n.use(initReactI18next).init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: savedLang,
    fallbackLng: "fr",
    interpolation: { escapeValue: false },
  });

  // Apply RTL for Arabic
  applyRTL(savedLang);
}

// ─── Change language ──────────────────────────────────────────────────────────

export async function changeLanguage(lang: AppLanguage): Promise<void> {
  await i18n.changeLanguage(lang);
  applyRTL(lang);
  try {
    await AsyncStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

// ─── RTL helper ───────────────────────────────────────────────────────────────

function applyRTL(lang: AppLanguage): void {
  const isRTL = RTL_LANGUAGES.includes(lang);
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    I18nManager.allowRTL(isRTL);
  }
}

// ─── Utils ────────────────────────────────────────────────────────────────────

export function getCurrentLanguage(): AppLanguage {
  return (i18n.language as AppLanguage) ?? "fr";
}

export function isRTL(): boolean {
  return RTL_LANGUAGES.includes(getCurrentLanguage());
}

export default i18n;
