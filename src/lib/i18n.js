import am from "../../locales/am.json";

import nl from "../../locales/nl.json";

console.log("✅ i18n.js loaded translations");

// 🌍 Set Armenian as the default locale
export const defaultLocale = "am";

const messages = { am, nl };

export function useMessages(locale = defaultLocale) {
  return messages[locale] || messages[defaultLocale]; // ✅ Ensure consistent fallback
}
