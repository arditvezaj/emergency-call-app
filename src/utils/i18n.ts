import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "@/assets/locales/en.json";
import sq from "@/assets/locales/sq.json";
import sr from "@/assets/locales/sr.json";

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  lng: "sq",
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
