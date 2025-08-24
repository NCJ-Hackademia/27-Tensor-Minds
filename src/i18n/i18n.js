import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';
import { translateText } from '../services/translationService';

// Supported languages with their display names and flags
const LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧' },
  hi: { name: 'हिंदी', flag: '🇮🇳' },
  bn: { name: 'বাংলা', flag: '🇧🇩' },
  ta: { name: 'தமிழ்', flag: '🇮🇳' },
  te: { name: 'తెలుగు', flag: '🇮🇳' },
  mr: { name: 'मराठी', flag: '🇮🇳' },
  gu: { name: 'ગુજરાતી', flag: '🇮🇳' },
  kn: { name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  ml: { name: 'മലയാളം', flag: '🇮🇳' },
  pa: { name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  or: { name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  as: { name: 'অসমীয়া', flag: '🇮🇳' },
};

// Custom backend to load translations
const backendOptions = {
  loadPath: '/locales/{{lng}}/{{ns}}.json',
  request: async (options, url, payload, callback) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to load translation');
      const data = await response.json();
      callback(null, { status: 200, data });
    } catch (error) {
      console.error('Failed to load translations:', error);
      callback(error, { status: 500 });
    }
  },
};

// Initialize i18next
i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    backend: backendOptions,
    supportedLngs: Object.keys(LANGUAGES),
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

// Add language utilities to i18n
i18n.languages = LANGUAGES;

// Export languages for components to use
export const languages = LANGUAGES;

i18n.translateWithAPI = async (text, targetLanguage) => {
  if (targetLanguage === 'en') return text; // No need to translate to English
  try {
    return await translateText(text, targetLanguage);
  } catch (error) {
    console.error('Translation failed:', error);
    return text;
  }
};

export default i18n;
