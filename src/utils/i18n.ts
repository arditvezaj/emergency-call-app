import * as SecureStore from "expo-secure-store";
import i18n from "i18next";
import { Platform } from "react-native";
import { initReactI18next } from "react-i18next";

import en from "@/assets/locales/en.json";
import sq from "@/assets/locales/sq.json";
import sr from "@/assets/locales/sr.json";

const LANGUAGE_KEY = "language";

const savedLanguage = () => {
  if (Platform.OS === "web") return null;
  try {
    return SecureStore.getItem(LANGUAGE_KEY);
  } catch {
    return null;
  }
};

/** Changes the language now and for the next time the app starts. */
export const saveLanguage = async (code: string) => {
  // eslint-disable-next-line import/no-named-as-default-member
  await i18n.changeLanguage(code);
  await SecureStore.setItemAsync(LANGUAGE_KEY, code).catch(() => undefined);
};

// eslint-disable-next-line import/no-named-as-default-member
i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  lng: savedLanguage() ?? "sq",
  fallbackLng: "sq",
  resources: {
    en: { translation: en },
    sq: { translation: sq },
    sr: { translation: sr },
  },
  // Whole sentences are used as keys, so "." and ":" are plain text
  keySeparator: false,
  nsSeparator: false,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
