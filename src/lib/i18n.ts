import enCommon from "../../locales/en/common.json";
import enNavigation from "../../locales/en/navigation.json";
import enHomepage from "../../locales/en/homepage.json";
import enCategories from "../../locales/en/categories.json";
import enTools from "../../locales/en/tools.json";
import enSettings from "../../locales/en/settings.json";
import enErrors from "../../locales/en/errors.json";
import enDownload from "../../locales/en/download.json";

export interface LocaleOption {
  code: string;
  label: string;
  nativeName: string;
  englishName: string;
  rtl?: boolean;
}

export const LOCALES: LocaleOption[] = [
  { code: "en", label: "EN", nativeName: "English", englishName: "English" },
  { code: "hi", label: "HI", nativeName: "हिन्दी", englishName: "Hindi" },
  { code: "es", label: "ES", nativeName: "Español", englishName: "Spanish" },
  { code: "fr", label: "FR", nativeName: "Français", englishName: "French" },
  { code: "de", label: "DE", nativeName: "Deutsch", englishName: "German" },
  { code: "pt", label: "PT", nativeName: "Português", englishName: "Portuguese" },
  { code: "it", label: "IT", nativeName: "Italiano", englishName: "Italian" },
  { code: "nl", label: "NL", nativeName: "Nederlands", englishName: "Dutch" },
  { code: "ru", label: "RU", nativeName: "Русский", englishName: "Russian" },
  { code: "uk", label: "UK", nativeName: "Українська", englishName: "Ukrainian" },
  { code: "pl", label: "PL", nativeName: "Polski", englishName: "Polish" },
  { code: "tr", label: "TR", nativeName: "Türkçe", englishName: "Turkish" },
  { code: "ar", label: "AR", nativeName: "العربية", englishName: "Arabic", rtl: true },
  { code: "he", label: "HE", nativeName: "עברית", englishName: "Hebrew", rtl: true },
  { code: "fa", label: "FA", nativeName: "فارسی", englishName: "Persian", rtl: true },
  { code: "bn", label: "BN", nativeName: "বাংলা", englishName: "Bengali" },
  { code: "ur", label: "UR", nativeName: "اردو", englishName: "Urdu", rtl: true },
  { code: "pa", label: "PA", nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi" },
  { code: "gu", label: "GU", nativeName: "ગુજરાતી", englishName: "Gujarati" },
  { code: "mr", label: "MR", nativeName: "मराठी", englishName: "Marathi" },
  { code: "ta", label: "TA", nativeName: "தமிழ்", englishName: "Tamil" },
  { code: "te", label: "TE", nativeName: "తెలుగు", englishName: "Telugu" },
  { code: "kn", label: "KN", nativeName: "ಕನ್ನಡ", englishName: "Kannada" },
  { code: "ml", label: "ML", nativeName: "മലയാളം", englishName: "Malayalam" },
  { code: "ne", label: "NE", nativeName: "नेपाली", englishName: "Nepali" },
  { code: "th", label: "TH", nativeName: "ไทย", englishName: "Thai" },
  { code: "vi", label: "VI", nativeName: "Tiếng Việt", englishName: "Vietnamese" },
  { code: "id", label: "ID", nativeName: "Bahasa Indonesia", englishName: "Indonesian" },
  { code: "ms", label: "MS", nativeName: "Bahasa Melayu", englishName: "Malay" },
  { code: "fil", label: "FIL", nativeName: "Filipino", englishName: "Filipino" },
  { code: "zh-CN", label: "ZH-CN", nativeName: "简体中文", englishName: "Chinese Simplified" },
  { code: "zh-TW", label: "ZH-TW", nativeName: "繁體中文", englishName: "Chinese Traditional" },
  { code: "ja", label: "JA", nativeName: "日本語", englishName: "Japanese" },
  { code: "ko", label: "KO", nativeName: "한국어", englishName: "Korean" },
  { code: "sv", label: "SV", nativeName: "Svenska", englishName: "Swedish" },
  { code: "no", label: "NO", nativeName: "Norsk", englishName: "Norwegian" },
  { code: "da", label: "DA", nativeName: "Dansk", englishName: "Danish" },
  { code: "fi", label: "FI", nativeName: "Suomi", englishName: "Finnish" },
  { code: "el", label: "EL", nativeName: "Ελληνικά", englishName: "Greek" },
  { code: "cs", label: "CS", nativeName: "Čeština", englishName: "Czech" },
  { code: "sk", label: "SK", nativeName: "Slovenčina", englishName: "Slovak" },
  { code: "hu", label: "HU", nativeName: "Magyar", englishName: "Hungarian" },
  { code: "ro", label: "RO", nativeName: "Română", englishName: "Romanian" },
  { code: "bg", label: "BG", nativeName: "Български", englishName: "Bulgarian" },
  { code: "hr", label: "HR", nativeName: "Hrvatski", englishName: "Croatian" },
  { code: "sr", label: "SR", nativeName: "Српски", englishName: "Serbian" },
  { code: "sw", label: "SW", nativeName: "Kiswahili", englishName: "Swahili" },
  { code: "am", label: "AM", nativeName: "አማርኛ", englishName: "Amharic" },
  { code: "ha", label: "HA", nativeName: "Hausa", englishName: "Hausa" },
  { code: "yo", label: "YO", nativeName: "Yorùbá", englishName: "Yoruba" },
];

export const NON_EN_LOCALES = LOCALES.filter((l) => l.code !== "en").map(
  (l) => l.code
);

export interface TranslationBundle {
  common: typeof enCommon;
  navigation: typeof enNavigation;
  homepage: typeof enHomepage;
  categories: typeof enCategories;
  tools: typeof enTools;
  settings: typeof enSettings;
  errors: typeof enErrors;
  download: typeof enDownload;
}

export const EN_BUNDLE: TranslationBundle = {
  common: enCommon,
  navigation: enNavigation,
  homepage: enHomepage,
  categories: enCategories,
  tools: enTools,
  settings: enSettings,
  errors: enErrors,
  download: enDownload,
};

const BUNDLE_CACHE = new Map<string, TranslationBundle>([["en", EN_BUNDLE]]);

export function isValidLocale(code: string): boolean {
  return LOCALES.some((l) => l.code === code);
}

export function isNonEnLocale(code: string): boolean {
  return NON_EN_LOCALES.includes(code);
}

export function getLocaleOption(code: string): LocaleOption {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export async function loadLocaleBundle(code: string): Promise<TranslationBundle> {
  if (!isValidLocale(code) || code === "en") return EN_BUNDLE;
  const cached = BUNDLE_CACHE.get(code);
  if (cached) return cached;

  try {
    const [common, navigation, homepage, categories, tools, settings, errors, download] =
      await Promise.all([
        import(`../../locales/${code}/common.json`).then((m) => m.default),
        import(`../../locales/${code}/navigation.json`).then((m) => m.default),
        import(`../../locales/${code}/homepage.json`).then((m) => m.default),
        import(`../../locales/${code}/categories.json`).then((m) => m.default),
        import(`../../locales/${code}/tools.json`).then((m) => m.default),
        import(`../../locales/${code}/settings.json`).then((m) => m.default),
        import(`../../locales/${code}/errors.json`).then((m) => m.default),
        import(`../../locales/${code}/download.json`)
          .then((m) => m.default)
          .catch(() => enDownload),
      ]);

    const bundle: TranslationBundle = {
      common: { ...EN_BUNDLE.common, ...common },
      navigation: { ...EN_BUNDLE.navigation, ...navigation },
      homepage: { ...EN_BUNDLE.homepage, ...homepage },
      categories: { ...EN_BUNDLE.categories, ...categories },
      tools: { ...EN_BUNDLE.tools, ...tools },
      settings: { ...EN_BUNDLE.settings, ...settings },
      errors: { ...EN_BUNDLE.errors, ...errors },
      download: { ...EN_BUNDLE.download, ...download },
    };
    BUNDLE_CACHE.set(code, bundle);
    return bundle;
  } catch {
    return EN_BUNDLE;
  }
}

export function extractLocaleFromPath(pathname: string): {
  locale: string;
  basePath: string;
} {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 0 && isNonEnLocale(parts[0])) {
    const rest = parts.slice(1).join("/");
    return {
      locale: parts[0],
      basePath: rest ? `/${rest}/` : "/",
    };
  }
  return {
    locale: "en",
    basePath: pathname === "/" ? "/" : pathname.endsWith("/") ? pathname : `${pathname}/`,
  };
}

export function localizePath(pathname: string, targetLocale: string): string {
  const { basePath } = extractLocaleFromPath(pathname);
  if (targetLocale === "en" || !isValidLocale(targetLocale)) {
    return basePath;
  }
  if (basePath === "/") return `/${targetLocale}/`;
  return `/${targetLocale}${basePath}`;
}

export function detectBrowserLocale(): string {
  if (typeof navigator === "undefined") return "en";
  const langs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "en"];

  for (const raw of langs) {
    const norm = raw.trim();
    if (!norm) continue;
    const lower = norm.toLowerCase();
    if (lower === "zh-cn" || lower === "zh-hans" || lower === "zh-sg") return "zh-CN";
    if (lower === "zh-tw" || lower === "zh-hant" || lower === "zh-hk" || lower === "zh-mo") return "zh-TW";
    if (lower.startsWith("tl")) return "fil";
    if (lower.startsWith("nb") || lower.startsWith("nn")) return "no";
    if (lower.startsWith("iw")) return "he";

    const exact = LOCALES.find((l) => l.code.toLowerCase() === lower);
    if (exact) return exact.code;

    const base = lower.split("-")[0];
    const baseMatch = LOCALES.find((l) => l.code.toLowerCase() === base);
    if (baseMatch) return baseMatch.code;
  }
  return "en";
}

export function formatNumberLocale(n: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale).format(n);
  } catch {
    return String(n);
  }
}

export function formatTemplate(
  tpl: string,
  vars: Record<string, string | number>
): string {
  return tpl.replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] !== undefined ? String(vars[k]) : `{${k}}`
  );
}
