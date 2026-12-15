import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import zh from './locales/zh.json';
import zhtw from './locales/zh-TW.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' }
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]['code'];

const resources = {
  en: { translation: en },
  zh: { translation: zh },
  'zh-TW': { translation: zhtw }
} as const;

console.log("EN", en.nav.changeLevel);
console.log("ZH", zh.nav.changeLevel);
console.log("zh-TW", zhtw.nav.changeLevel);
const isBrowser = typeof window !== 'undefined';

if (!i18n.isInitialized) {
  if (isBrowser) {
    i18n.use(LanguageDetector);
  }

  i18n
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      // Use English during SSR prerendering to avoid hydration/browser-API issues
      lng: isBrowser ? undefined : 'en',
      supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
      interpolation: {
        escapeValue: false, // React already escapes values
      },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage'],
        lookupLocalStorage: 'i18nextLng',
      },
    });

  if (isBrowser) {
    i18n.on('languageChanged', (lng) => {
      document.documentElement.lang = lng;
    });
  }
}

export default i18n;
export { useTranslation } from 'react-i18next';
